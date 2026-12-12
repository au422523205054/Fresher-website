# Google Sheets + Google Apps Script Integration Guide

This project saves Freshers Day 2026 registrations directly from the React website into Google Sheets via a deployed Google Apps Script Web App.

## 1. Create the Google Sheet
1. Open [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet (for example: `Amizhtha Sanjeevigal - Freshers Day 2026 Registrations`).
2. You do **not** need to add headers manually — `Code.gs` automatically creates a `Registrations` tab and populates the header row on the first submission.

## 2. Add the Apps Script Code
1. In your Google Sheet, click **Extensions → Apps Script**.
2. Delete any default `myFunction` code inside `Code.gs`.
3. Copy the entire contents of `google-apps-script/Code.gs` from this repository and paste it into the Apps Script editor.
4. Click **Save** (or press `Ctrl + S`).

## 3. Deploy as a Web App
1. Click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Configure:
   - **Description**: `Freshers Day 2026 Registration API`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Click **Deploy** and authorize the script permissions when prompted.
5. Copy the generated **Web App URL** (it ends with `/exec`).

## 4. Connect the React Website
1. Create a `.env` file in the project root (`d:\charu\.env`) based on `.env.example`:
   ```env
   VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
2. Restart the dev server (`npm run dev`) or rebuild (`npm run build`) so Vite picks up the environment variable.

## 5. Batch Name Validation
Registration accepts strictly these two **Batch Name** options on both the React frontend (`src/config/registrationConfig.ts`) and the Google Apps Script backend (`google-apps-script/Code.gs`):
- `AMIZTHA SANJEEVIGAL`
- `TAMIL UYIR SIMIZHGAL`

## 6. Test the End-to-End Integration
1. Open the website and submit a test registration with 1 or 2 events and a valid **Batch Name**.
2. Verify a new row appears inside the `Registrations` sheet tab with a generated `AS26-XXXXXX` Registration ID and the selected `Batch Name`.
3. Try submitting the same mobile number or email again — the backend will reject it with `DUPLICATE_REGISTRATION`.
4. Any request with more than 2 events or an invalid Batch Name is rejected on both the frontend and Apps Script backend.
