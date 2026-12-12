/**
 * AMIZHTHA SANJEEVIGAL – FRESHERS DAY 2026
 * Google Apps Script Backend for Registration → Google Sheets
 *
 * Enforces:
 * - Required field validation (Student Name, Batch Name, Mobile Number, Email Address, Events, Food Preference)
 * - Allowed Batch Name values only: AMIZTHA SANJEEVIGAL | TAMIL UYIR SIMIZHGAL
 * - Valid event names: Dance, Singing, Games, Other Activities
 * - Strict 1 to 2 events maximum per student (never > 2)
 * - Valid Food Preference: Veg | Non-Veg
 * - Duplicate prevention by normalized Email or Mobile Number
 * - Thread-safe writes via LockService
 */

const SHEET_NAME = 'Registrations';
const ALLOWED_BATCH_NAMES = ['AMIZTHA SANJEEVIGAL', 'TAMIL UYIR SIMIZHGAL'];
const ALLOWED_EVENTS = ['Dance', 'Singing', 'Games', 'Other Activities'];
const ALLOWED_FOOD = ['Veg', 'Non-Veg'];
const MAX_EVENTS = 2;

const HEADERS = [
  'Timestamp',
  'Registration ID',
  'Student Name',
  'Batch Name',
  'Mobile Number',
  'Email Address',
  'Selected Events',
  'Event Count',
  'Food Preference',
];

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: 'Amizhtha Sanjeevigal Freshers Day 2026 Registration API',
    allowedBatchNames: ALLOWED_BATCH_NAMES,
    maxEventsAllowed: MAX_EVENTS,
    allowedEvents: ALLOWED_EVENTS,
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Missing request payload.' });
    }

    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload.' });
    }

    const studentName = String(data.studentName || '').trim();
    const batch = String(data.batch || '').trim();
    const mobile = String(data.mobile || '').replace(/\D/g, '');
    const email = String(data.email || '').trim().toLowerCase();
    const foodPreference = String(data.foodPreference || '').trim();
    const rawEvents = Array.isArray(data.events) ? data.events : [];

    // Deduplicate & normalize selected events
    const uniqueEvents = [];
    rawEvents.forEach(function (item) {
      const ev = String(item || '').trim();
      if (ALLOWED_EVENTS.indexOf(ev) !== -1 && uniqueEvents.indexOf(ev) === -1) {
        uniqueEvents.push(ev);
      }
    });

    // Server-side validation
    if (studentName.length < 2) {
      return jsonResponse({ ok: false, error: 'Please enter a valid Student Name.' });
    }
    if (ALLOWED_BATCH_NAMES.indexOf(batch) === -1) {
      return jsonResponse({
        ok: false,
        error: 'Please select a valid Batch Name.',
      });
    }
    if (!/^\d{10}$/.test(mobile)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid 10-digit Mobile Number.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid Email Address.' });
    }
    if (uniqueEvents.length < 1) {
      return jsonResponse({ ok: false, error: 'Please select at least 1 event.' });
    }
    if (uniqueEvents.length > MAX_EVENTS) {
      return jsonResponse({
        ok: false,
        error: 'A student can participate in a maximum of 2 events only.',
      });
    }
    if (uniqueEvents.length !== rawEvents.length) {
      return jsonResponse({
        ok: false,
        error: 'Invalid or duplicate event selections are not permitted.',
      });
    }
    if (ALLOWED_FOOD.indexOf(foodPreference) === -1) {
      return jsonResponse({ ok: false, error: 'Food Preference must be Veg or Non-Veg.' });
    }

    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();

    // Server-side duplicate registration check (Mobile is col 5, Email is col 6)
    if (lastRow > 1) {
      const existingRows = sheet.getRange(2, 5, lastRow - 1, 2).getValues();
      for (var i = 0; i < existingRows.length; i++) {
        var existingMobile = String(existingRows[i][0] || '').replace(/\D/g, '');
        var existingEmail = String(existingRows[i][1] || '').trim().toLowerCase();
        if (existingMobile === mobile || existingEmail === email) {
          return jsonResponse({
            ok: false,
            code: 'DUPLICATE_REGISTRATION',
            error: 'A registration with this mobile number or email address already exists.',
          });
        }
      }
    }

    const timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    const registrationId = 'AS26-' + Utilities.getUuid().slice(0, 6).toUpperCase();

    sheet.appendRow([
      timestamp,
      registrationId,
      studentName,
      batch,
      mobile,
      email,
      uniqueEvents.join(', '),
      uniqueEvents.length,
      foodPreference,
    ]);

    return jsonResponse({
      ok: true,
      registrationId: registrationId,
      timestamp: timestamp,
      batch: batch,
      events: uniqueEvents,
      message: 'Registration saved successfully to Google Sheets.',
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: 'Server error while saving registration: ' + err.message,
    });
  } finally {
    lock.releaseLock();
  }
}
