/**
 * Utilidad para logging estructurado en las pruebas
 */
class Logger {
  /**
   * Log de información
   * @param {string} message - Mensaje a loguear
   * @param {*} data - Datos adicionales (opcional)
   */
  info(message, data = null) {
    const timestamp = new Date().toISOString()
    cy.log(`[INFO] [${timestamp}] ${message}`, data || '')
  }

  /**
   * Log de advertencia
   * @param {string} message - Mensaje a loguear
   * @param {*} data - Datos adicionales (opcional)
   */
  warn(message, data = null) {
    const timestamp = new Date().toISOString()
    cy.log(`[WARN] [${timestamp}] ${message}`, data || '')
  }

  /**
   * Log de error
   * @param {string} message - Mensaje a loguear
   * @param {*} data - Datos adicionales (opcional)
   */
  error(message, data = null) {
    const timestamp = new Date().toISOString()
    cy.log(`[ERROR] [${timestamp}] ${message}`, data || '')
  }

  /**
   * Log de paso de prueba
   * @param {string} step - Descripción del paso
   */
  step(step) {
    const timestamp = new Date().toISOString()
    cy.log(`[STEP] [${timestamp}] ${step}`)
  }
}

export default new Logger()

