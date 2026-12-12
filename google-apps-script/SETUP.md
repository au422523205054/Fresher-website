# Google Sheets + Google Apps Script Integration Guide

This project saves Freshers Day 2026 registrations directly from the React website into Google Sheets via a deployed Google Apps Script Web App.

## 1. Create or Open the Google Sheet
1. Open [Google Sheets](https://sheets.google.com) (using your existing Freshers Day 2026 spreadsheet or a new spreadsheet).
2. `Code.gs` writes new registrations into the `Registrations` tab using this 7-column structure (`A:G`):
   - `A`: `Timestamp`
   - `B`: `Registration ID`
   - `C`: `Student Name`
   - `D`: `Batch Name`
   - `E`: `Selected Events`
   - `F`: `Event Count`
   - `G`: `Food Preference`
3. If your existing `Registrations` tab already has historical rows with `Mobile Number` and `Email Address`, `Code.gs` automatically aligns columns `A:G` for new registrations while preserving all historical rows and their `Mobile Number` / `Email Address` values in trailing columns `H:I` without deleting or overwriting any historical data.

## 2. Update the Apps Script Code
1. In your Google Sheet, click **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with `google-apps-script/Code.gs` from this repository.
3. Click **Save** (`Ctrl + S`).

## 3. Deploy as a Web App
1. Click **Deploy → New deployment** (or **Manage deployments → Edit → New version**).
2. Choose **Web app** (`Execute as: Me`, `Who has access: Anyone`).
3. Click **Deploy** and authorize permissions if prompted.
4. Copy the `/exec` **Web App URL** into `.env.local` (or `.env`) as `VITE_GOOGLE_APPS_SCRIPT_URL=...`.

## 4. Validation Rules Enforced (Frontend + Backend)
- **Student Name**: Required, minimum 2 characters
- **Batch Name**: Required, strictly `AMIZTHA SANJEEVIGAL` or `TAMIL UYIR SIMIZHGAL`
- **Selected Events**: 1 or 2 events from `Dance`, `Singing`, `Games`, `Other Activities`
- **Food Preference**: Required, `Veg` or `Non-Veg`
