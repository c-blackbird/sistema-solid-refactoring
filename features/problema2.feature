Feature: Procesador de Documentos - ISP y LSP
  Como desarrollador
  Quiero verificar que los documentos cumplen con ISP y LSP
  Para asegurar que no hay métodos que lancen errores inesperados

  Escenario: Abrir documento PDF (solo lectura)
    Cuando abro un documento PDF
    Entonces debe abrirse sin errores
    Y no debe tener método de edición

  Escenario: Abrir documento Word (editable)
    Cuando abro un documento Word
    Entonces debe abrirse sin errores
    Y debe poder editarse
    Y debe poder guardarse

  Escenario: PDF no tiene métodos que no necesita
    Dado un documento PDF
    Entonces no debe tener método edit
    Y no debe tener método save