/**
 * Helper class para manejar archivos de propiedades
 * Permite cargar configuraciones según el entorno
 */
class PropertiesHelper {
  constructor() {
    this.properties = null
  }

  /**
   * Carga las propiedades del entorno especificado
   * @param {string} env - Entorno (dev, staging, prod)
   * @returns {Promise<Object>} Propiedades cargadas
   */
  async loadProperties(env = 'dev') {
    return cy.task('readProperties', { env }).then((props) => {
      this.properties = props
      return props
    })
  }

  /**
   * Obtiene una propiedad específica
   * @param {string} path - Ruta de la propiedad (ej: "users.standard.username")
   * @returns {*} Valor de la propiedad
   */
  getProperty(path) {
    if (!this.properties) {
      throw new Error('Properties not loaded. Call loadProperties() first.')
    }

    return path.split('.').reduce((obj, key) => obj && obj[key], this.properties)
  }

  /**
   * Obtiene las credenciales de un usuario
   * @param {string} userType - Tipo de usuario (standard, locked, etc.)
   * @returns {Object} Credenciales del usuario
   */
  getUserCredentials(userType) {
    return {
      username: this.getProperty(`users.${userType}.username`),
      password: this.getProperty(`users.${userType}.password`)
    }
  }

  /**
   * Obtiene la URL base
   * @returns {string} URL base
   */
  getBaseUrl() {
    return this.getProperty('baseUrl') || Cypress.config('baseUrl')
  }

  /**
   * Obtiene el timeout configurado
   * @param {string} type - Tipo de timeout (default, element, pageLoad, api)
   * @returns {number} Timeout en milisegundos
   */
  getTimeout(type = 'default') {
    return this.getProperty(`timeout.${type}`) || 10000
  }
}

export default new PropertiesHelper()

