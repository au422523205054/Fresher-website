/**
 * AMIZHTHA SANJEEVIGAL – FRESHERS DAY 2026
 * Google Apps Script Backend for Registration → Google Sheets
 *
 * Enforces:
 * - Required field validation (Student Name, Batch Name, Events, Food Preference)
 * - Allowed Batch Name values only: AMIZTHA SANJEEVIGAL | TAMIL UYIR SIMIZHGAL
 * - Valid event names: Dance, Singing, Games, Other Activities
 * - Strict 1 to 2 events maximum per student (never > 2)
 * - Valid Food Preference: Veg | Non-Veg
 * - New 7-column structure (A:G):
 *   Timestamp | Registration ID | Student Name | Batch Name | Selected Events | Event Count | Food Preference
 * - Safe, idempotent migration if historical columns (e.g. Mobile Number, Email Address) exist:
 *   preserves all existing rows and historical values in columns H+ without deletion or misalignment.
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
  'Selected Events',
  'Event Count',
  'Food Preference',
];

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizeHeader(value) {
  return String(value || '').trim().toLowerCase();
}

function headersAlreadyAligned(existingHeaders) {
  if (existingHeaders.length < HEADERS.length) return false;
  for (var i = 0; i < HEADERS.length; i++) {
    if (normalizeHeader(existingHeaders[i]) !== normalizeHeader(HEADERS[i])) {
      return false;
    }
  }
  return true;
}

function getOrCreateAlignedSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  const lastRow = sheet.getLastRow();
  if (lastRow === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    return sheet;
  }

  const lastCol = Math.max(sheet.getLastColumn(), HEADERS.length);
  const existingHeaders = sheet.getRange(1, 1, 1, lastCol).getValues()[0];

  if (headersAlreadyAligned(existingHeaders)) {
    return sheet;
  }

  // Safely align legacy headers & rows without deleting records or losing historical values
  const allValues = sheet.getRange(1, 1, lastRow, lastCol).getValues();
  const headerIndexMap = {};
  const legacyColumns = [];

  for (var c = 0; c < existingHeaders.length; c++) {
    var rawHeader = String(existingHeaders[c] || '').trim();
    var norm = normalizeHeader(rawHeader);
    if (!norm) continue;

    if (norm === 'batch') {
      headerIndexMap['batch name'] = c;
    } else if (!(norm in headerIndexMap)) {
      headerIndexMap[norm] = c;
    }

    var isCoreTarget = HEADERS.some(function (h) {
      return normalizeHeader(h) === norm || (norm === 'batch' && normalizeHeader(h) === 'batch name');
    });

    if (!isCoreTarget) {
      legacyColumns.push({ header: rawHeader, index: c });
    }
  }

  const finalHeaders = HEADERS.concat(
    legacyColumns.map(function (col) {
      return col.header;
    })
  );

  const migratedRows = [finalHeaders];
  for (var r = 1; r < allValues.length; r++) {
    var row = allValues[r];
    var alignedRow = HEADERS.map(function (h) {
      var idx = headerIndexMap[normalizeHeader(h)];
      return idx !== undefined ? row[idx] : '';
    });
    for (var l = 0; l < legacyColumns.length; l++) {
      alignedRow.push(row[legacyColumns[l].index]);
    }
    migratedRows.push(alignedRow);
  }

  sheet.getRange(1, 1, migratedRows.length, finalHeaders.length).setValues(migratedRows);
  sheet.getRange(1, 1, 1, finalHeaders.length).setFontWeight('bold');
  sheet.setFrozenRows(1);

  return sheet;
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: 'Amizhtha Sanjeevigal Freshers Day 2026 Registration API',
    allowedBatchNames: ALLOWED_BATCH_NAMES,
    maxEventsAllowed: MAX_EVENTS,
    allowedEvents: ALLOWED_EVENTS,
    columns: HEADERS,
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

    const sheet = getOrCreateAlignedSheet();
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    const registrationId = 'AS26-' + Utilities.getUuid().slice(0, 6).toUpperCase();

    sheet.appendRow([
      timestamp,
      registrationId,
      studentName,
      batch,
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
      foodPreference: foodPreference,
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
