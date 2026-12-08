/*
 * Study Nest teacher registration receiver
 *
 * Setup:
 * 1. Create a new Google Sheet for Study Nest applications.
 * 2. Open Extensions > Apps Script.
 * 3. Paste this code and save.
 * 4. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone (required for a public form; keep the response Sheet private).
 * 5. Copy the Web App URL ending in /exec into SUBMISSION_ENDPOINT in index.html.
 *
 * Test with a sample application before sharing the website.
 */

const SHEET_NAME = 'Teacher Applications';

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet.openById('1xLl6wdHPrui3U5ai1oERfS0c9kxGdaWOuDEnAQ1l7fQ');
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Submitted At', 'Full Name', 'Phone', 'Gender', 'Location',
        'Qualification', 'College / University', 'Subjects', 'Classes',
        'Experience', 'Preferred Time', 'Languages', 'Additional Information'
      ]);
    }

    const p = (e && e.parameter) ? e.parameter : {};
    sheet.appendRow([
      new Date(),
      p.full_name || '',
      p.phone || '',
      p.gender || '',
      p.location || '',
      p.qualification || '',
      p.college || '',
      p.subjects || '',
      p.classes || '',
      p.experience || '',
      p.timing || '',
      p.languages || '',
      p.additional || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
