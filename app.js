// Google Sheets + Apps Script version
// Replace this with your deployed Apps Script web app URL
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxfnG4qEX1rU4qXViB6yqQsu4m1VS5brPUsXty7sS3O22gm3n-o0pZdXxSjljc5gb7lhA/exec";

async function apiGet(action) {
  const res = await fetch(`${APPS_SCRIPT_URL}?action=${action}`);
  return res.json();
}

async function apiPost(data) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain" }, // Apps Script requires this
    body: JSON.stringify(data)
  });
  return res.json();
}

// Public page
if (document.getElementById("slots-container")) {
  async function renderPublicSlots() {
    const container = document.getElementById("slots-container");
    container.innerHTML = "<p class='loading'>Loading available times...</p>";
    
    try {
      const available = await apiGet("getSlots");
      if (!available || available.length === 0) {
        container.innerHTML = "<p>No available times right now. Please check back later or call/text to inquire.</p>";
        return;
      }
      
      container.innerHTML = "";
      available.forEach(slot => {
        const btn = document.createElement("button");
        btn.className = "slot-btn";
        btn.textContent = `${formatDate(slot.date)} at ${slot.time}`;
        btn.onclick = () => selectSlot(slot);
        container.appendChild(btn);
      });
    } catch (err) {
      container.innerHTML = "<p>Unable to load times. Please try again later.</p>";
      console.error(err);
    }
  }

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  }

  function selectSlot(slot) {
    document.getElementById("selected-slot").value = JSON.stringify(slot);
    document.getElementById("booking-form").classList.remove("hidden");
    document.getElementById("slots-container").classList.add("hidden");
  }

  document.getElementById("cancel-book").onclick = () => {
    document.getElementById("booking-form").classList.add("hidden");
    document.getElementById("slots-container").classList.remove("hidden");
  };

  document.getElementById("book-form").onsubmit = async (e) => {
    e.preventDefault();
    const slot = JSON.parse(document.getElementById("selected-slot").value);
    const booking = {
      action: "addBooking",
      slotId: slot.id,
      date: slot.date,
      time: slot.time,
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      notes: document.getElementById("notes").value
    };
    
    try {
      await apiPost(booking);
      document.getElementById("booking-form").classList.add("hidden");
      document.getElementById("confirmation").classList.remove("hidden");
    } catch (err) {
      alert("Booking failed. Please try again.");
      console.error(err);
    }
  };

  renderPublicSlots();
}
