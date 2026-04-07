/**
 * Google Apps Script for K-Learning Integration
 * 
 * Instructions:
 * 1. Open Google Sheets (sheets.new)
 * 2. Go to Extensions -> Apps Script
 * 3. Paste this code and Save
 * 4. Deploy -> New Deployment -> Web App
 * 5. Execute as: Me
 * 6. Who has access: Anyone
 * 7. Copy the Web App URL and paste it into src/pages/Schedule.tsx
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 1. Append to Sheet
    // If sheet is empty, add headers
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Email", "Schedule", "Date"]);
      sheet.getRange(1, 1, 1, 3).setFontWeight("bold").setBackground("#f3f4f6");
    }
    
    sheet.appendRow([data.email, data.schedule, data.date]);
    
    // 2. Send Gmail to the User
    var subject = "K-Learning: Таны хичээлийн хуваарь баталгаажлаа";
    var body = "Сайн байна уу?\n\n" +
               "Таны сонгосон хичээлийн хуваарь:\n" +
               data.schedule + "\n\n" +
               "Бүртгүүлсэн огноо: " + data.date + "\n\n" +
               "Төлбөрөө төлж баталгаажуулна уу.\n\n" +
               "Баярлалаа,\nK-Learning Төв";
               
    GmailApp.sendEmail(data.email, subject, body);
    
    // 3. Send Excel Attachment to the User
    sendExcelToUser(data.email);

    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendExcelToUser(userEmail) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var url = "https://docs.google.com/spreadsheets/d/" + ss.getId() + "/export?format=xlsx";
  var token = ScriptApp.getOAuthToken();
  var response = UrlFetchApp.fetch(url, {
    headers: {
      'Authorization': 'Bearer ' + token
    }
  });
  
  var file = response.getBlob().setName("K-Learning-Schedules.xlsx");
  
  GmailApp.sendEmail(userEmail, "K-Learning: Таны хуваарийн мэдээлэл (Excel)", "Таны сонгосон хуваарийн мэдээллийг хавсралтаар Excel файл болгон илгээв.", {
    attachments: [file]
  });
}
