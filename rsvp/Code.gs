// Bind this script to a private spreadsheet owned by the couple.
const SHEET = 'Risposte'
const HEADERS = ['ID', 'Data', 'Nome e cognome', 'Presenza', 'Adulti', 'Bambini', 'Esigenze alimentari', 'Messaggio']

function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet()
  const sheet = book.getSheetByName(SHEET) || book.insertSheet(SHEET)
  if (!sheet.getLastRow()) {
    sheet.appendRow(HEADERS)
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, HEADERS.length).setBackground('#505236').setFontColor('#ede8e5')
    sheet.setColumnWidths(1, HEADERS.length, 160)
    sheet.setColumnWidths(7, 2, 320)
  }
  PropertiesService.getScriptProperties().setProperty('BOOK_ID', book.getId())
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON)
}

function cell(value) {
  // Keep user text literal in Sheets and spreadsheet exports.
  return /^[=+@-]/.test(value) ? "'" + value : value
}

function doPost(event) {
  const input = event.parameter
  const requestId = input.requestId || ''
  const guest = (input.guest || '').trim()
  const message = (input.message || '').trim()
  const present = input.attending === 'yes'
  const adults = present ? Number(input.adults) : 0
  const children = present ? Number(input.children) : 0
  const dietary = present && input.diet === 'yes' ? (input['diet-details'] || '').trim() : ''
  if (event.contentLength > 65536 || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(requestId)
      || !guest || guest.length > 150 || message.length > 2000 || dietary.length > 2000
      || !['yes', 'no'].includes(input.attending)
      || (present && (!Number.isSafeInteger(adults) || adults < 1 || adults > 9
        || !input.children || !Number.isSafeInteger(children) || children < 0 || children > 9
        || !['yes', 'no'].includes(input.diet) || (input.diet === 'yes' && !dietary)))) {
    return reply({ saved: false })
  }

  const lock = LockService.getScriptLock()
  if (!lock.tryLock(10000)) return reply({ saved: false })
  try {
    const id = PropertiesService.getScriptProperties().getProperty('BOOK_ID')
    const sheet = SpreadsheetApp.openById(id).getSheetByName(SHEET)
    const last = sheet.getLastRow()
    if (!last || sheet.getRange('A1').getValue() !== 'ID') return reply({ saved: false })
    const existing = last > 1 && sheet.getRange(2, 1, last - 1, 1)
      .createTextFinder(requestId).matchEntireCell(true).findNext()
    if (!existing) {
      sheet.appendRow([requestId, new Date(), cell(guest), present ? 'Sì' : 'No',
        adults, children, cell(dietary), cell(message)])
      SpreadsheetApp.flush()
    }
    return reply({ saved: true, requestId })
  } finally {
    lock.releaseLock()
  }
}
