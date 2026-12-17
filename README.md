# Kendall Booking Site — Google Sheets + Apps Script Version

This version stores all slots and bookings in a Google Sheet so it works across all devices immediately.

## One-Time Setup (about 10 minutes)

### 1. Create the Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet.
2. Name it something like “Kendall Bookings”.
3. Copy the Sheet ID from the URL:  
   `https://docs.google.com/spreadsheets/d/THIS_IS_THE_SHEET_ID/edit`
4. Open `Code.gs` and replace `PASTE_YOUR_SHEET_ID_HERE` with that ID.

### 2. Create the Apps Script
1. In the Google Sheet, go to **Extensions → Apps Script**.
2. Delete any default code and paste the entire contents of `Code.gs`.
3. Save the project (name it “Kendall Booking API”).
4. Run the function `setupSheets` once (click the function name dropdown → Run).  
   Authorize the permissions when asked. This creates the two sheets with headers.

### 3. Deploy as Web App
1. Click **Deploy → New deployment**.
2. Type: **Web app**.
3. Description: “Kendall Booking”.
4. Execute as: **Me**.
5. Who has access: **Anyone**.
6. Click **Deploy**.
7. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/AKfycb.../exec`).

### 4. Connect the Website
1. Open `app.js`.
2. Replace the `APPS_SCRIPT_URL` value with the Web app URL you just copied.
3. Save the file.

### 5. Publish the Website
Upload the whole folder to GitHub Pages or Netlify (same as before).  
The site will now read/write live data from your Google Sheet.

## How Kendall Uses It
- Go to `admin.html` and log in with password `kendall2026` (change it in admin.html if you want).
- Add available dates and times.
- View and remove bookings anytime.
- Everything updates instantly for anyone visiting the public site.

## Security Notes
- The Apps Script is deployed as “Anyone”, which is required for public bookings.
- The admin page still has a simple password.
- For stronger protection later you can add a secret token in the script.

## Files in This Package
- `index.html` — public booking page
- `admin.html` — Kendall’s dashboard
- `app.js` — talks to the Apps Script
- `styles.css` — design
- `Code.gs` — paste this into Apps Script
- Photos + this README

Once the Sheet ID and Web App URL are set, bookings work across all devices immediately.
