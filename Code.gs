/**
 * Kendall Booking System - Google Apps Script
 * Deploy as Web App: Execute as "Me", Access "Anyone"
 */

const SHEET_ID = "https://docs.google.com/spreadsheets/d/17LB_C_YEdA4Ue96d30Hp9AiwfpeikDpAp0UMWtvMQl4/edit?gid=0#gid=0"; // From the Google Sheet URL
const SLOTS_SHEET = "Slots";
const BOOKINGS_SHEET = "Bookings";

function doGet(e) {
  const action = e.parameter.action;
  const ss = SpreadsheetApp.openById(SHEET_ID);
  
  if (action === "getSlots") {
    return jsonResponse(getAvailableSlots(ss));
  }
  if (action === "getBookings") {
    return jsonResponse(getAllBookings(ss));
  }
  return jsonResponse({ error: "Unknown action" });
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;
  const ss = SpreadsheetApp.openById(SHEET_ID);
  
  if (action === "addSlot") {
    return jsonResponse(addSlot(ss, data.date, data.time));
  }
  if (action === "removeSlot") {
    return jsonResponse(removeSlot(ss, data.id));
  }
  if (action === "addBooking") {
    return jsonResponse(addBooking(ss, data));
  }
  if (action === "removeBooking") {
    return jsonResponse(removeBooking(ss, data.id));
  }
  return jsonResponse({ error: "Unknown action" });
}

function getAvailableSlots(ss) {
  const slotsSheet = ss.getSheetByName(SLOTS_SHEET);
  const bookingsSheet = ss.getSheetByName(BOOKINGS_SHEET);
  
  const slots = slotsSheet.getDataRange().getValues().slice(1).map(row => ({
    id: row[0],
    date: row[1],
    time: row[2]
  })).filter(s => s.id);
  
  const bookedIds = new Set(
    bookingsSheet.getDataRange().getValues().slice(1).map(row => row[1]).filter(id => id)
  );
  
  return slots.filter(s => !bookedIds.has(s.id));
}

function getAllBookings(ss) {
  const sheet = ss.getSheetByName(BOOKINGS_SHEET);
  return sheet.getDataRange().getValues().slice(1).map(row => ({
    id: row[0],
    slotId: row[1],
    date: row[2],
    time: row[3],
    name: row[4],
    email: row[5],
    phone: row[6],
    notes: row[7],
    created: row[8]
  })).filter(b => b.id);
}

function addSlot(ss, date, time) {
  const sheet = ss.getSheetByName(SLOTS_SHEET);
  const id = Utilities.getUuid();
  sheet.appendRow([id, date, time]);
  return { success: true, id };
}

function removeSlot(ss, id) {
  const sheet = ss.getSheetByName(SLOTS_SHEET);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.deleteRow(i + 1);
      return { success: true };
    }
  }
  return { success: false, error: "Slot not found" };
}

function addBooking(ss, data) {
  const sheet = ss.getSheetByName(BOOKINGS_SHEET);
  const id = Utilities.getUuid();
  sheet.appendRow([
    id,
    data.slotId,
    data.date,
    data.time,
    data.name,
    data.email,
    data.phone,
    data.notes || "",
    new Date().toISOString()
  ]);
  return { success: true, id };
}

function removeBooking(ss, id) {
  const sheet = ss.getSheetByName(BOOKINGS_SHEET);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.deleteRow(i + 1);
      return { success: true };
    }
  }
  return { success: false, error: "Booking not found" };
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// One-time setup helper (run once from the Apps Script editor)
function setupSheets() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  
  let slots = ss.getSheetByName(SLOTS_SHEET);
  if (!slots) {
    slots = ss.insertSheet(SLOTS_SHEET);
    slots.appendRow(["id", "date", "time"]);
  }
  
  let bookings = ss.getSheetByName(BOOKINGS_SHEET);
  if (!bookings) {
    bookings = ss.insertSheet(BOOKINGS_SHEET);
    bookings.appendRow(["id", "slotId", "date", "time", "name", "email", "phone", "notes", "created"]);
  }
}
