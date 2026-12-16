const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// SERVE STATIC FILES
app.use(express.static(__dirname));

app.post("/export-xml", (req, res) => {

  const orders = req.body.orders || [];

  function escapeXML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<?xml-stylesheet type="text/xsl" href="/style.xsl"?>\n`;
  xml += `<orders>\n`;

  orders.forEach(o => {

    xml += `
  <order>
    <id>${escapeXML(o.id)}</id>
    <customerName>${escapeXML(o.customerName)}</customerName>
    <service>${escapeXML(o.service)}</service>
    <weight>${o.weight}</weight>
    <total>${o.total}</total>
    <status>${escapeXML(o.status)}</status>
  </order>`;

  });

  xml += `\n</orders>`;

  fs.writeFileSync(
    path.join(__dirname, "orders.xml"),
    xml,
    "utf8"
  );

  console.log("✅ XML GENERATED");

  res.json({ success: true });
});


// SERVE XML FILE
app.get("/orders.xml", (req, res) => {

  res.type("application/xml");

  res.sendFile(
    path.join(__dirname, "orders.xml")
  );

});


// SERVE XSL FILE
app.get("/style.xsl", (req, res) => {

  // 🔥 CRITICAL FIX
  res.type("text/xsl");

  res.sendFile(
    path.join(__dirname, "style.xsl")
  );

});

//START SERVER
app.listen(3001, () => {

  console.log("🚀 EXPRESS SERVER RUNNING");
  console.log("http://localhost:3001");

});