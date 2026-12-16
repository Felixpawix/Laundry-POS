<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0"
xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

<xsl:template match="/">

<html>
<body style="font-family: Arial; background:#f4f4f4; padding:20px;">

<h2 style="color:#0077b6;">
Laundry POS XML Report
</h2>

<table border="1" cellpadding="10" cellspacing="0"
style="border-collapse:collapse; background:white; width:100%;">

<tr bgcolor="#0077b6" style="color:white;">
  <th>ID</th>
  <th>Customer</th>
  <th>Service</th>
  <th>Weight</th>
  <th>Total</th>
  <th>Status</th>
</tr>

<xsl:for-each select="orders/order">

<tr>
  <td><xsl:value-of select="id"/></td>
  <td><xsl:value-of select="customerName"/></td>
  <td><xsl:value-of select="service"/></td>
  <td><xsl:value-of select="weight"/></td>
  <td><xsl:value-of select="total"/></td>
  <td><xsl:value-of select="status"/></td>
</tr>

</xsl:for-each>

</table>

</body>
</html>

</xsl:template>

</xsl:stylesheet>