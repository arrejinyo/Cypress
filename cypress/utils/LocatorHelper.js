/**
 * Helper para seleccionar locators siguiendo mejores prácticas
 * Jerarquía de mejores selectores:
 * 1. ID - El más estable y único
 * 2. data-testid o data-test - Atributos específicos para testing
 * 3. Name - Atributos name en formularios
 * 4. Class - Clases específicas y estables
 * 5. CSS selectors - Selectores CSS específicos
 * 6. XPath - Último recurso
 */
import Logger from './Logger'

class LocatorHelper {
  /**
   * Obtiene un locator usando la mejor práctica disponible
   * Prioriza: ID > data-testid/data-test > name > class > CSS selector
   * @param {Object} options - Opciones de locator
   * @param {string} options.id - ID del elemento (prioridad 1)
   * @param {string} options.dataTestId - Atributo data-testid (prioridad 2)
   * @param {string} options.dataTest - Atributo data-test (prioridad 2)
   * @param {string} options.name - Atributo name (prioridad 3)
   * @param {string} options.class - Clase CSS (prioridad 4)
   * @param {string} options.css - Selector CSS personalizado (prioridad 5)
   * @param {string} options.xpath - XPath (prioridad 6, último recurso)
   * @param {string} options.description - Descripción del elemento para logging
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  getLocator({ id, dataTestId, dataTest, name, class: className, css, xpath, description = 'elemento' }) {
    Logger.step(`Obteniendo locator para: ${description}`)

    // Prioridad 1: ID
    if (id) {
      Logger.info(`Usando ID: #${id} (mejor práctica)`)
      return cy.get(`#${id}`)
    }

    // Prioridad 2: data-testid o data-test
    if (dataTestId) {
      Logger.info(`Usando data-testid: [data-testid="${dataTestId}"] (muy bueno para testing)`)
      return cy.get(`[data-testid="${dataTestId}"]`)
    }

    if (dataTest) {
      Logger.info(`Usando data-test: [data-test="${dataTest}"] (muy bueno para testing)`)
      return cy.get(`[data-test="${dataTest}"]`)
    }

    // Prioridad 3: Name
    if (name) {
      Logger.info(`Usando name: [name="${name}"] (bueno para formularios)`)
      return cy.get(`[name="${name}"]`)
    }

    // Prioridad 4: Class
    if (className) {
      Logger.info(`Usando class: .${className} (clase específica)`)
      return cy.get(`.${className}`)
    }

    // Prioridad 5: CSS selector personalizado
    if (css) {
      Logger.info(`Usando CSS selector: ${css} (selector personalizado)`)
      return cy.get(css)
    }

    // Prioridad 6: XPath (último recurso)
    if (xpath) {
      Logger.warn(`Usando XPath: ${xpath} (último recurso, menos recomendado)`)
      return cy.xpath(xpath)
    }

    throw new Error(`No se proporcionó ningún locator válido para: ${description}`)
  }

  /**
   * Obtiene un locator por ID
   * @param {string} id - ID del elemento
   * @param {string} description - Descripción del elemento
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  byId(id, description = null) {
    return this.getLocator({ 
      id, 
      description: description || `elemento con ID: ${id}` 
    })
  }

  /**
   * Obtiene un locator por data-testid
   * @param {string} dataTestId - Valor del atributo data-testid
   * @param {string} description - Descripción del elemento
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  byDataTestId(dataTestId, description = null) {
    return this.getLocator({ 
      dataTestId, 
      description: description || `elemento con data-testid: ${dataTestId}` 
    })
  }

  /**
   * Obtiene un locator por data-test
   * @param {string} dataTest - Valor del atributo data-test
   * @param {string} description - Descripción del elemento
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  byDataTest(dataTest, description = null) {
    return this.getLocator({ 
      dataTest, 
      description: description || `elemento con data-test: ${dataTest}` 
    })
  }

  /**
   * Obtiene un locator por name
   * @param {string} name - Valor del atributo name
   * @param {string} description - Descripción del elemento
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  byName(name, description = null) {
    return this.getLocator({ 
      name, 
      description: description || `elemento con name: ${name}` 
    })
  }

  /**
   * Obtiene un locator por clase
   * @param {string} className - Nombre de la clase CSS
   * @param {string} description - Descripción del elemento
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  byClass(className, description = null) {
    return this.getLocator({ 
      class: className, 
      description: description || `elemento con clase: ${className}` 
    })
  }

  /**
   * Obtiene un locator por selector CSS personalizado
   * @param {string} css - Selector CSS
   * @param {string} description - Descripción del elemento
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  byCss(css, description = null) {
    return this.getLocator({ 
      css, 
      description: description || `elemento con CSS: ${css}` 
    })
  }

  /**
   * Busca un elemento que contenga texto específico dentro de un contenedor
   * Útil para encontrar elementos por su texto visible
   * @param {string} text - Texto a buscar
   * @param {Object} containerOptions - Opciones del contenedor
   * @returns {Cypress.Chainable} Elemento Cypress
   */
  containsText(text, containerOptions = {}) {
    if (containerOptions.css) {
      return cy.contains(containerOptions.css, text)
    }
    return cy.contains(text)
  }
}

export default new LocatorHelper()







