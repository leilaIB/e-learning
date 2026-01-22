<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  
  <xsl:template match="/course">
    <html>
      <head>
        <title><xsl:value-of select="title"/></title>
        <style>
          body { font-family: Arial; margin: 20px; }
          .course-card { border: 1px solid #ddd; padding: 20px; border-radius: 8px; }
          .course-title { color: #2563eb; font-size: 24px; margin-bottom: 10px; }
          .course-meta { color: #666; margin: 10px 0; }
          .course-content { margin-top: 20px; line-height: 1.6; }
        </style>
      </head>
      <body>
        
        <div class="course-card">
          
          <h1 class="course-title"><xsl:value-of select="title"/></h1>
          
          <div class="course-meta">
            <p><strong>Catégorie:</strong> <xsl:value-of select="category"/></p>
            <p><strong>Professeur:</strong> <xsl:value-of select="author"/></p>
            <p><strong>Durée:</strong> <xsl:value-of select="duration"/></p>
          </div>
          
          <div class="course-content">
            <h3>Description</h3>
            <p><xsl:value-of select="description"/></p>
            
            <h3>Contenu du cours</h3>
            <p><xsl:value-of select="content"/></p>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
  
</xsl:stylesheet>




