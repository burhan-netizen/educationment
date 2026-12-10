/**
 * EducationMent lead capture: Google Apps Script web app.
 *
 * What it does
 *   1. Saves every website lead as a row in the "Leads" tab of the Google Sheet it is attached to.
 *   2. Emails students the free kit download links they asked for.
 *   3. Emails students their result from the free tools ("Email me my plan / reference list").
 *   Emails are sent from the Google account that deploys the script, so use the account you want to capture leads with.
 *
 * Set up (about 5 minutes, once)
 *   1. Signed in to the Google account you want leads in, create a new Google Sheet, e.g. "EducationMent leads".
 *   2. In the sheet: Extensions > Apps Script. Delete the sample code, paste this whole file, click Save.
 *   3. Click Deploy > New deployment > type "Web app".
 *        Execute as: Me.   Who has access: Anyone.   Click Deploy and allow the permissions it asks for.
 *   4. Copy the Web app URL (ends in /exec).
 *   5. In assets/site.js, put that URL in CONTACT.sheet, e.g. sheet:'https://script.google.com/macros/s/AKfy.../exec'
 *      then rebuild and push. The "Email me my results" boxes on the tools appear automatically.
 *   If you change this script later: Deploy > Manage deployments > edit > Version: New version.
 *
 * Limits: Gmail lets a free account send about 100 emails a day from scripts. The script caps tool and
 * kit emails at 3 per address per hour and 80 per day, and only sends plain text from fixed templates.
 */

const SITE = 'https://educationment.com';
const KITS = {
  dissertation: ['Dissertation Starter Kit', SITE + '/assets/downloads/dissertation-starter-kit.pdf'],
  project: ['Final-Year Project Kit and 100 Viva Questions', SITE + '/assets/downloads/final-year-project-kit.pdf'],
  abroad: ['Study Abroad SOP and CV Pack', SITE + '/assets/downloads/study-abroad-sop-cv-pack.pdf'],
};
const COLS = ['Received', 'Type', 'Name', 'Email', 'WhatsApp', 'Country', 'Level', 'University', 'Course or subject',
  'Interests', 'Deadline', 'Wants tips', 'Topic for', 'Tool or kit', 'Page', 'Other details'];

function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out('bad request'); }
  if (d.botcheck === true || d.botcheck === 'true') return out('ok');
  const clip = (v, n) => String(v == null ? '' : v).slice(0, n || 300);

  const sheet = leadsSheet();
  const known = ['type', 'name', 'email', 'whatsapp', 'contact', 'country', 'level', 'university', 'course', 'interests',
    'deadline', 'tips', 'project_type', 'page', 'send_kits', 'email_result', 'message', 'botcheck'];
  const other = Object.keys(d).filter(k => known.indexOf(k) < 0).map(k => k + ': ' + clip(d[k], 200));
  if (d.message) other.unshift(clip(d.message, 2000));
  const contact = clip(d.contact);
  sheet.appendRow([new Date(), clip(d.type, 60), clip(d.name, 120),
    clip(d.email || (/@/.test(contact) ? contact : ''), 160), clip(d.whatsapp || (/@/.test(contact) ? '' : contact), 40),
    clip(d.country, 60), clip(d.level, 60), clip(d.university, 160), clip(d.course, 160), clip(d.interests, 1000),
    clip(d.deadline, 40), clip(d.tips, 5), clip(d.project_type, 60),
    d.email_result ? clip(d.email_result.tool, 80) : clip(d.send_kits, 80), clip(d.page, 200), other.join('\n')]);

  const email = String(d.email || '').trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && allowed(email)) {
    const first = clip(d.name, 60).split(' ')[0] || 'there';
    if (d.send_kits) {
      const list = String(d.send_kits).split(',').map(k => KITS[k.trim()]).filter(Boolean);
      if (list.length) send(email, 'Your free EducationMent kits',
        'Hi ' + first + ',\n\nThanks for downloading our free resources. Here are your links:\n\n' +
        list.map(k => '- ' + k[0] + ': ' + k[1]).join('\n') +
        '\n\nIf you would like a mentor to look at your plan or your draft, just reply to this email or message us on WhatsApp: https://wa.me/918849724179\n\nEducationMent\n' + SITE);
    }
    if (d.email_result && d.email_result.text) {
      const tool = clip(d.email_result.tool, 80);
      send(email, 'Your ' + tool + ' result from EducationMent',
        'Hi ' + first + ',\n\nHere is the result you saved from our free ' + tool + ':\n\n' +
        clip(d.email_result.text, 6000) +
        '\n\nAlways check results against your own university\'s rules.\nUse the tool again: ' + SITE + '/student-tools\n' +
        'Want help from a mentor? Reply to this email or message us on WhatsApp: https://wa.me/918849724179\n\nEducationMent\n' + SITE);
    }
  }
  return out('ok');
}

function doGet() { return out('EducationMent lead capture is running.'); }

function leadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Leads');
  if (!sh) { sh = ss.insertSheet('Leads'); sh.appendRow(COLS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, COLS.length).setFontWeight('bold'); }
  return sh;
}

// at most 3 emails per address per hour and 80 a day in total
function allowed(email) {
  const cache = CacheService.getScriptCache();
  const k = 'm:' + email.toLowerCase(), n = +(cache.get(k) || 0);
  const dayKey = 'day:' + Utilities.formatDate(new Date(), 'GMT', 'yyyyMMdd'), day = +(cache.get(dayKey) || 0);
  if (n >= 3 || day >= 80) return false;
  cache.put(k, String(n + 1), 3600); cache.put(dayKey, String(day + 1), 21600);
  return true;
}

function send(to, subject, body) {
  try { MailApp.sendEmail({ to: to, subject: subject, body: body, name: 'EducationMent' }); } catch (err) { console.error(err); }
}

function out(msg) { return ContentService.createTextOutput(msg); }
