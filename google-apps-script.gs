/**
 * Google Apps Script Web App for The Growth Monks Website
 * Connected Google Sheet ID: 1SZNfAJNEfkyT3YtvJDa7DsHX1BR0nPvlBS04NvXvz9o
 *
 * Setup:
 * 1. Open https://docs.google.com/spreadsheets/d/1SZNfAJNEfkyT3YtvJDa7DsHX1BR0nPvlBS04NvXvz9o/edit
 * 2. Go to Extensions -> Apps Script
 * 3. Paste this entire file and save
 * 4. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (ends with /exec) and paste it into public/send-lead.php ($webhook_url)
 */

const SPREADSHEET_ID = '1SZNfAJNEfkyT3YtvJDa7DsHX1BR0nPvlBS04NvXvz9o';
const SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Submitted At',
        'Name',
        'Phone / WhatsApp',
        'Email',
        'Business / Brand',
        'Budget',
        'Capabilities',
        'Source',
        'Message / Goal',
        'Project',
      ]);
      sheet.getRange(1, 1, 1, 10).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    sheet.appendRow([
      data.submitted_at || new Date().toISOString(),
      data.name || '',
      data.phone || '',
      data.email || '',
      data.brand || '',
      data.budget || '',
      data.services || '',
      data.source || '',
      data.message || '',
      data.project || 'The Growth Monks Website',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
