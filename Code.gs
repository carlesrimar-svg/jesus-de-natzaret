/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — COL·LECCIÓ «JESÚS DE NATZARET» (FULL CENTRALITZAT)
 * Autor: Carles Maria Rivas (carlespd@outlook.com) · Llicència CC BY-SA 4.0
 *
 * Aquest script rep automàticament les respostes de qualsevol de les aplicacions
 * interactives de la col·lecció (Portal i revistes Núm. 1..4+) mitjançant
 * peticions HTTP POST (Content-Type: text/plain;charset=utf-8 per evitar CORS)
 * i les desa a la pestanya "Resultats" amb Email Alumne com a dada clau.
 *
 * També ofereix l'endpoint ?action=whoami (en mode iframe o popup) per obtenir
 * automàticament el correu dels comptes dins el mateix domini Google Workspace.
 * ============================================================================
 */

const SHEET_NAME = 'Resultats';
const HEADERS = [
  'Data i Hora',
  'Tema',
  'Email Alumne',
  'Alumne',
  'Grup',
  'Nota',
  'Encerts',
  'Detall de Respostes'
];

function getWorkspaceUserEmail_() {
  try {
    return String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  } catch (_) {
    return '';
  }
}

/**
 * Punt d'entrada GET:
 * - ?action=whoami : retorna una pàgina HTML lleugera que comunica el correu
 *   detectat per Google Workspace al pare (iframe) o a l'opener (popup).
 * - Sense action     : comprova que la URL /exec respon correctament en JSON.
 */
function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  if (String(params.action || '').trim() === 'whoami') {
    const userEmail = getWorkspaceUserEmail_();
    const mode = String(params.mode || 'iframe').trim().toLowerCase();
    const safeEmailJson = JSON.stringify(userEmail);

    let bodyHtml;
    if (userEmail) {
      bodyHtml = '<div style="font-family:system-ui,sans-serif;padding:24px;text-align:center;color:#0F263A;">'
        + '<h2 style="margin:0 0 8px;font-size:18px;">Compte identificat</h2>'
        + '<p style="margin:0 0 14px;font-size:14px;">S\'ha detectat automàticament el correu:<br><b>' + userEmail.replace(/</g, '&lt;') + '</b></p>'
        + '<p style="font-size:12px;color:#475569;">Aquesta finestra es tancarà tota sola...</p>'
        + '<button onclick="window.close()" style="margin-top:8px;padding:8px 16px;background:#0F263A;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Tancar</button>'
        + '</div>';
    } else {
      bodyHtml = '<div style="font-family:system-ui,sans-serif;padding:22px;text-align:center;color:#0F263A;">'
        + '<h2 style="margin:0 0 8px;font-size:17px;">Identificació automàtica no disponible</h2>'
        + '<p style="margin:0 0 12px;font-size:13px;line-height:1.45;color:#334155;">'
        + 'Google Workspace només comparteix el correu automàticament quan docent i alumne pertanyen al <b>mateix domini educatiu del centre</b>.<br>'
        + 'Tanca aquesta finestra i escriu el teu correu directament al camp superior.'
        + '</p>'
        + '<button onclick="window.close()" style="padding:8px 16px;background:#0F263A;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Tancar i escriure manualment</button>'
        + '</div>';
    }

    const html = '<!DOCTYPE html><html lang="ca"><head><meta charset="UTF-8"><title>Identificació Google</title></head>'
      + '<body style="margin:0;background:#FAF6EE;">'
      + bodyHtml
      + '<script>'
      + '(function(){'
      + '  var email = ' + safeEmailJson + ';'
      + '  var msg = { type: "JDN_WORKSPACE_IDENTITY", email: email };'
      + '  try { if (window.parent && window.parent !== window) window.parent.postMessage(msg, "*"); } catch(err){}'
      + '  try { if (window.opener) window.opener.postMessage(msg, "*"); } catch(err){}'
      + '  if (' + JSON.stringify(mode === 'popup') + ' && email) {'
      + '    setTimeout(function(){ try { window.close(); } catch(err){} }, 450);'
      + '  }'
      + '})();'
      + '</script></body></html>';

    return HtmlService
      .createHtmlOutput(html)
      .setTitle('Identificació Google Workspace')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }

  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'active',
      service: 'Col·lecció Jesús de Natzaret — Receptor de Resultats EdTech',
      sheet: SHEET_NAME,
      columns: HEADERS
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Rep el JSON enviat per l'aplicació web via POST i afegeix una fila nova.
 * Fa servir LockService per evitar conflictes quan diversos alumnes envien alhora.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('Cos de la petició buit.');
    }

    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Crear capçaleres automàticament si el full és nou o buit
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRange
        .setBackground('#0F263A')
        .setFontColor('#FFFFFF')
        .setFontWeight('bold')
        .setHorizontalAlignment('left')
        .setVerticalAlignment('middle');
      sheet.setRowHeight(1, 28);
      sheet.setFrozenRows(1);

      sheet.setColumnWidth(1, 150); // Data i Hora
      sheet.setColumnWidth(2, 245); // Tema
      sheet.setColumnWidth(3, 210); // Email Alumne
      sheet.setColumnWidth(4, 180); // Alumne
      sheet.setColumnWidth(5, 100); // Grup
      sheet.setColumnWidth(6, 75);  // Nota
      sheet.setColumnWidth(7, 85);  // Encerts
      sheet.setColumnWidth(8, 430); // Detall de Respostes
    } else {
      // Migració automàtica si el full provenia de la versió anterior amb 7 columnes
      const col3Header = String(sheet.getRange(1, 3).getValue() || '').trim();
      if (col3Header !== 'Email Alumne') {
        sheet.insertColumnBefore(3);
        const c3 = sheet.getRange(1, 3);
        c3.setValue('Email Alumne')
          .setBackground('#0F263A')
          .setFontColor('#FFFFFF')
          .setFontWeight('bold')
          .setHorizontalAlignment('left')
          .setVerticalAlignment('middle');
        sheet.setColumnWidth(3, 210);
      }
    }

    const tz = Session.getScriptTimeZone() || 'Europe/Madrid';
    const dataHora = Utilities.formatDate(new Date(), tz, 'dd/MM/yyyy HH:mm:ss');

    const tema = String(data.tema || '').trim();
    const email = String(data.email || '').trim().toLowerCase() || getWorkspaceUserEmail_();
    const alumne = String(data.alumne || '').trim();
    const grup = String(data.grup || '').trim();
    const nota = (data.nota !== undefined && data.nota !== null && data.nota !== '')
      ? Number(data.nota)
      : '';
    const encerts = String(data.encerts || '').trim();
    const detall = String(data.detall || '').trim();

    sheet.appendRow([
      dataHora,
      tema,
      email,
      alumne,
      grup,
      nota,
      encerts,
      detall
    ]);

    const lastRow = sheet.getLastRow();
    if (typeof nota === 'number' && !isNaN(nota)) {
      sheet.getRange(lastRow, 6).setNumberFormat('0.00');
    }
    sheet.getRange(lastRow, 8).setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'ok',
        timestamp: dataHora,
        email: email,
        row: lastRow
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: err && err.message ? err.message : String(err)
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
