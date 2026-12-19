const SPREADSHEET_ID = '1CuPti_42QXVcT0iX0H9O6-WXumwB2ZkBjxdPS6Kshyc';
const SHEET_NAME = 'Respuestas';

function doPost(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    const nombre = String(params.nombre || '').trim();
    const asistencia = String(params.asistencia || '').trim();
    const prediccion = String(params.prediccion || '').trim();
    const acompanantes = Number(params.acompanantes || 0);
    const fechaEnvio = String(params.fecha_envio || new Date().toISOString());

    if (!nombre || !asistencia || !prediccion) {
      throw new Error('Faltan campos obligatorios.');
    }

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Fecha de envío', 'Nombre', 'Asistencia', 'Predicción', 'Número de acompañantes']);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([fechaEnvio, nombre, asistencia, prediccion, acompanantes]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
