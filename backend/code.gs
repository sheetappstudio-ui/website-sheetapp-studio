/**
 * SheetApp Studio - Serverless Lead & Order Backend (Google Apps Script)
 * Spreadsheet Target : "Database - SheetAPP Studio"
 * Tab Sheet Target   : "Leads_SheetAPP"
 *
 * Deployment:
 * 1. Deploy as Web App -> Execute as: Me -> Who has access: Anyone.
 * 2. Set VITE_GAS_WEBAPP_URL in frontend .env to the deployed Web App URL.
 */

var SPREADSHEET_NAME = 'Database - SheetAPP Studio';
var SHEET_NAME = 'Leads_SheetAPP';
var TIMEZONE = 'Asia/Jakarta';
var HEADERS = [
  'Ticket ID',
  'Waktu Masuk',
  'Nama Klien',
  'WhatsApp',
  'Paket Layanan',
  'Gaya UI',
  'Kebutuhan Sistem',
  'Status',
];

function doGet(e) {
  try {
    var sheet = getOrCreateLeadsSheet_();
    var totalLeads = Math.max(0, sheet.getLastRow() - 1);
    var result = {
      status: 'ok',
      service: 'SheetApp Studio Leads API',
      spreadsheet: SPREADSHEET_NAME,
      sheet: SHEET_NAME,
      totalLeads: totalLeads,
      timestamp: Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss'),
    };

    // Optional JSONP support if callback query param is supplied
    var callback = e && e.parameter && e.parameter.callback;
    if (callback && /^[a-zA-Z_$][a-zA-Z0-9_$.]*$/.test(callback)) {
      return ContentService.createTextOutput(callback + '(' + JSON.stringify(result) + ')').setMimeType(
        ContentService.MimeType.JAVASCRIPT
      );
    }

    return jsonResponse_(result);
  } catch (err) {
    return jsonResponse_({
      status: 'error',
      message: err && err.message ? err.message : String(err),
    });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var payload = parsePayload_(e);

    var namaKlien = cleanCell_(payload.namaKlien || payload.name);
    var whatsapp = cleanCell_(payload.whatsapp || payload.phone);
    var paketLayanan = cleanCell_(payload.paketLayanan || payload.package);
    var gayaUi = cleanCell_(payload.gayaUi || payload.uiStyle);
    var kebutuhanSistem = cleanCell_(payload.kebutuhanSistem || payload.needs);

    if (!namaKlien || !whatsapp || !paketLayanan || !gayaUi || !kebutuhanSistem) {
      return jsonResponse_({
        status: 'error',
        message: 'Field wajib belum lengkap (namaKlien, whatsapp, paketLayanan, gayaUi, kebutuhanSistem).',
      });
    }

    var sheet = getOrCreateLeadsSheet_();
    var now = new Date();
    var ticketId = generateTicketId_(sheet, now);
    var waktuMasuk = Utilities.formatDate(now, TIMEZONE, 'yyyy-MM-dd HH:mm:ss');

    sheet.appendRow([
      ticketId,
      waktuMasuk,
      namaKlien,
      whatsapp,
      paketLayanan,
      gayaUi,
      kebutuhanSistem,
      'Baru',
    ]);

    return jsonResponse_({
      status: 'success',
      ticketId: ticketId,
      waktuMasuk: waktuMasuk,
      message: 'Pesanan berhasil dicatat ke ' + SHEET_NAME,
    });
  } catch (err) {
    return jsonResponse_({
      status: 'error',
      message: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Handles CORS preflight if invoked in environments that route OPTIONS to script.
 * Note: Frontend uses Content-Type: text/plain;charset=utf-8 to avoid OPTIONS preflight on GAS.
 */
function doOptions() {
  return ContentService.createTextOutput('').setMimeType(ContentService.MimeType.TEXT);
}

function parsePayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_jsonErr) {
      // Fallback to form-encoded parameters if not JSON
    }
  }
  return (e && e.parameter) || {};
}

function getOrCreateLeadsSheet_() {
  var ss = resolveTargetSpreadsheet_();
  var sheet = ss.getSheetByName(SHEET_NAME);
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

function resolveTargetSpreadsheet_() {
  var props = PropertiesService.getScriptProperties();
  var savedId = props.getProperty('SPREADSHEET_ID');
  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (_err) {
      // Fall through if stored ID is no longer accessible
    }
  }

  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active && active.getName() === SPREADSHEET_NAME) {
    props.setProperty('SPREADSHEET_ID', active.getId());
    return active;
  }

  var files = DriveApp.getFilesByName(SPREADSHEET_NAME);
  if (files.hasNext()) {
    var existing = SpreadsheetApp.open(files.next());
    props.setProperty('SPREADSHEET_ID', existing.getId());
    return existing;
  }

  var created = SpreadsheetApp.create(SPREADSHEET_NAME);
  props.setProperty('SPREADSHEET_ID', created.getId());
  return created;
}

function generateTicketId_(sheet, now) {
  var datePart = Utilities.formatDate(now, TIMEZONE, 'yyMMdd');
  var prefix = 'SA-' + datePart + '-';
  var lastRow = sheet.getLastRow();
  var nextSeq = 1;

  if (lastRow > 1) {
    var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      var id = String(ids[i][0] || '');
      if (id.indexOf(prefix) === 0) {
        var seqNum = parseInt(id.slice(prefix.length), 10);
        if (!isNaN(seqNum) && seqNum >= nextSeq) {
          nextSeq = seqNum + 1;
        }
      }
    }
  }

  var padded = ('000' + nextSeq).slice(-3);
  return prefix + padded;
}

// Prefix formula triggers to prevent spreadsheet formula injection from user input
function cleanCell_(value) {
  var text = String(value || '').trim();
  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }
  return text;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
