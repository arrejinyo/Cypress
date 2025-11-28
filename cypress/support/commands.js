// ***********************************************
// Custom Commands - Comandos personalizados para Cypress
// ***********************************************

/**
 * Comando personalizado para login rápido
 * @param {string} userType - Tipo de usuario (standard, locked, etc.)
 * @example cy.login('standard')
 */
Cypress.Commands.add('login', (userType = 'standard') => {
  return cy.task('readProperties', { env: Cypress.env('environment') || 'dev' }).then((props) => {
    const credentials = props.users[userType]
    if (!credentials) {
      throw new Error(`Usuario ${userType} no encontrado en properties`)
    }
    
    cy.visit('/')
    cy.get('#user-name').clear().type(credentials.username)
    cy.get('#password').clear().type(credentials.password)
    cy.get('#login-button').click()
    
    // Si no es usuario bloqueado, verificar que se logueó correctamente
    if (userType !== 'locked') {
      cy.url().should('include', '/inventory.html')
    }
  })
})

/**
 * Comando personalizado para hacer login con credenciales específicas
 * @param {string} username - Nombre de usuario
 * @param {string} password - Contraseña
 * @example cy.loginWithCredentials('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('loginWithCredentials', (username, password) => {
  cy.visit('/')
  cy.get('#user-name').clear().type(username)
  cy.get('#password').clear().type(password)
  cy.get('#login-button').click()
})

/**
 * Comando para esperar que un elemento esté completamente cargado
 * @param {string} selector - Selector del elemento
 */
Cypress.Commands.add('waitForElement', (selector) => {
  cy.get(selector).should('be.visible').and('not.be.disabled')
})

/**
 * Comando para hacer scroll a un elemento
 * @param {string} selector - Selector del elemento
 */
Cypress.Commands.add('scrollToElement', { prevSubject: 'optional' }, (subject, selector) => {
  if (subject) {
    cy.wrap(subject).scrollIntoView()
  } else {
    cy.get(selector).scrollIntoView()
  }
})

/**
 * Comando para esperar y verificar que una petición API se complete
 * @param {string} method - Método HTTP (GET, POST, etc.)
 * @param {string} url - URL de la petición
 * @param {number} statusCode - Código de estado esperado
 */
Cypress.Commands.add('waitForApiRequest', (method, url, statusCode = 200) => {
  cy.intercept(method, url).as('apiRequest')
  cy.wait('@apiRequest').its('response.statusCode').should('eq', statusCode)
})

/**
 * Comando para tomar screenshot con nombre descriptivo
 * @param {string} name - Nombre del screenshot
 */
Cypress.Commands.add('takeNamedScreenshot', (name) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  cy.screenshot(`${name}_${timestamp}`)
})

/**
 * Comando para verificar que un elemento contenga texto (case insensitive)
 * @param {string} text - Texto a verificar
 */
Cypress.Commands.add('shouldContainTextIgnoreCase', { prevSubject: true }, (subject, text) => {
  cy.wrap(subject).should('be.visible').and(($el) => {
    expect($el.text().toLowerCase()).to.include(text.toLowerCase())
  })
})
