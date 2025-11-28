/**
 * Configuración adicional para capturas de pantalla
 * Este archivo contiene utilidades para mejorar las capturas de pantalla
 * cuando las pruebas fallan
 */

// Hook para capturar screenshot antes de cada fallo
beforeEach(() => {
  // Limpiar screenshots antiguos si es necesario (opcional)
})

afterEach(function () {
  // Si la prueba falla, tomar screenshot adicional con contexto
  if (this.currentTest.state === 'failed') {
    const testTitle = this.currentTest.title.replace(/\s+/g, '-')
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const screenshotName = `FAILED_${testTitle}_${timestamp}`
    
    cy.screenshot(screenshotName, {
      capture: 'viewport',
      overwrite: true
    })
    
    cy.log(`Screenshot capturado para prueba fallida: ${screenshotName}`)
  }
})
