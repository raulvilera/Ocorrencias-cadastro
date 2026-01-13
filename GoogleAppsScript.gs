/**
 * Script para gerenciar o BANCODEALUNOS no Google Sheets
 * Colunas:
 * A: NOME
 * B: SÉRIE
 * C: PROFESSOR
 * D: RA
 * E: DISCIPLINA
 * F: DATA DO REGISTRO/HORA
 * G: DESCRIÇÃO
 * H: URL DO DOCUMENTO
 * I: DATA DE RETORNO
 */

const SHEET_NAME = "BANCODEALUNOS";

function doGet(e) {
  const action = e.parameter.action;
  
  if (action === 'getOccurrences') {
    return getOccurrences();
  }
  
  return ContentService.createTextOutput(JSON.stringify({success: false, message: "Ação inválida"}))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const action = e.parameter.action;
  const data = e.parameter;
  
  if (action === 'createOccurrence') {
    return createOccurrence(data);
  } else if (action === 'updateOccurrence') {
    return updateOccurrence(data);
  } else if (action === 'deleteOccurrence') {
    return deleteOccurrence(data.id);
  }
  
  return ContentService.createTextOutput(JSON.stringify({success: false, message: "Ação inválida"}))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOccurrences() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["NOME", "SÉRIE", "PROFESSOR", "RA", "DISCIPLINA", "DATA DO REGISTRO/HORA", "DESCRIÇÃO", "URL DO DOCUMENTO", "DATA DE RETORNO"]);
  }
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);
  
  const occurrences = rows.map((row, index) => {
    return {
      id: index + 2, // Linha na planilha
      nome: row[0],
      serie: row[1],
      professor: row[2],
      ra: row[3],
      disciplina: row[4],
      data_registro: row[5],
      descricao: row[6],
      url_documento: row[7],
      data_retorno: row[8]
    };
  });
  
  return ContentService.createTextOutput(JSON.stringify({success: true, occurrences: occurrences}))
    .setMimeType(ContentService.MimeType.JSON);
}

function createOccurrence(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  
  sheet.appendRow([
    data.nome,
    data.serie,
    data.professor,
    data.ra,
    data.disciplina,
    data.data_registro,
    data.descricao,
    data.url_documento,
    data.data_retorno
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({success: true}))
    .setMimeType(ContentService.MimeType.JSON);
}

function updateOccurrence(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const row = parseInt(data.id);
  
  sheet.getRange(row, 1, 1, 9).setValues([[
    data.nome,
    data.serie,
    data.professor,
    data.ra,
    data.disciplina,
    data.data_registro,
    data.descricao,
    data.url_documento,
    data.data_retorno
  ]]);
  
  return ContentService.createTextOutput(JSON.stringify({success: true}))
    .setMimeType(ContentService.MimeType.JSON);
}

function deleteOccurrence(id) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const row = parseInt(id);
  
  sheet.deleteRow(row);
  
  return ContentService.createTextOutput(JSON.stringify({success: true}))
    .setMimeType(ContentService.MimeType.JSON);
}
