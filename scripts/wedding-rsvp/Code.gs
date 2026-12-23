/**
 * Réka és Martin – visszajelzések Google Sheetbe.
 * Telepítés: lásd README.md, "Visszajelzések Google Sheetbe".
 */
const SHEET_NAME = 'Visszajelzések';
const HEADERS = ['Időpont', 'Név', 'E-mail', 'Jön?', 'Vendégek', 'Ételérzékenység', 'Üzenet'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return ok_(); // honeypot: bot
    if (!clean_(d.name) || !clean_(d.email)) return ok_();
    sheet_().appendRow([
      new Date(),
      clean_(d.name),
      clean_(d.email),
      d.attending === 'no' ? 'Nem' : 'Igen',
      clean_(d.guests),
      (Array.isArray(d.diet) ? d.diet : []).map((x) => clean_(x)).join(', '),
      clean_(d.message, 1000),
    ]);
    return ok_();
  } finally {
    lock.releaseLock();
  }
}

/** Plain text only, length-capped, and never read as a formula by Sheets. */
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function ok_() {
  return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
}
