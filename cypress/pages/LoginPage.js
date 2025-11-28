/**
 * Page Object Model para la página de Login de SauceDemo
 * Implementa el patrón Page Object para encapsular la lógica de la página
 * Usa LocatorHelper para seguir mejores prácticas de selección de locators
 */
import Logger from '../utils/Logger'
import LocatorHelper from '../utils/LocatorHelper'

class LoginPage {
  // Selectores de elementos siguiendo jerarquía de mejores prácticas:
  // 1. ID (más estable) > 2. data-test > 3. name > 4. class > 5. CSS
  elements = {
    // ✅ Prioridad 1: ID - El más estable y único
    usernameInput: () => LocatorHelper.byId('user-name', 'Campo de usuario'),
    passwordInput: () => LocatorHelper.byId('password', 'Campo de contraseña'),
    loginButton: () => LocatorHelper.byId('login-button', 'Botón de login'),
    
    // ✅ Prioridad 2: data-test - Atributos específicos para testing
    errorMessage: () => LocatorHelper.byDataTest('error', 'Mensaje de error'),
    
    // ⚠️ Prioridad 4: Class - Usado cuando no hay ID o data-test disponible
    errorButton: () => LocatorHelper.byClass('error-button', 'Botón de cerrar error'),
    loginContainer: () => LocatorHelper.byClass('login_container', 'Contenedor de login'),
    botImage: () => LocatorHelper.byClass('bot_column', 'Imagen del bot').should('exist')
  }

  /**
   * Navega a la página de login
   */
  visit() {
    Logger.step('Navegando a la página de login')
    cy.visit('/')
    this.elements.loginContainer().should('be.visible')
    Logger.info('Página de login cargada correctamente')
  }

  /**
   * Ingresa el nombre de usuario
   * @param {string} username - Nombre de usuario
   */
  enterUsername(username) {
    Logger.step(`Ingresando username: ${username}`)
    this.elements.usernameInput().clear().type(username)
    return this
  }

  /**
   * Ingresa la contraseña
   * @param {string} password - Contraseña
   */
  enterPassword(password) {
    Logger.step('Ingresando contraseña')
    this.elements.passwordInput().clear().type(password)
    return this
  }

  /**
   * Realiza click en el botón de login
   */
  clickLoginButton() {
    Logger.step('Haciendo click en el botón de login')
    this.elements.loginButton().click()
    return this
  }

  /**
   * Realiza login completo con credenciales
   * @param {string} username - Nombre de usuario
   * @param {string} password - Contraseña
   */
  login(username, password) {
    Logger.step(`Iniciando sesión con usuario: ${username}`)
    this.enterUsername(username)
    this.enterPassword(password)
    this.clickLoginButton()
    return this
  }

  /**
   * Verifica que el mensaje de error sea visible
   * @param {string} expectedMessage - Mensaje de error esperado
   */
  verifyErrorMessage(expectedMessage) {
    Logger.step(`Verificando mensaje de error: ${expectedMessage}`)
    this.elements.errorMessage()
      .should('be.visible')
      .and('contain.text', expectedMessage)
    return this
  }

  /**
   * Verifica que se muestre el mensaje de error para usuario bloqueado
   */
  verifyLockedUserError() {
    return this.verifyErrorMessage('Epic sadface: Sorry, this user has been locked out.')
  }

  /**
   * Verifica que se muestre el mensaje de error para credenciales inválidas
   */
  verifyInvalidCredentialsError() {
    return this.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service')
  }

  /**
   * Verifica que se muestre el mensaje de error para campo requerido
   */
  verifyRequiredFieldError(field = 'Username') {
    let expectedMessage = 'Epic sadface: Username is required'
    if (field === 'Password') {
      expectedMessage = 'Epic sadface: Password is required'
    }
    return this.verifyErrorMessage(expectedMessage)
  }

  /**
   * Cierra el mensaje de error
   */
  closeErrorMessage() {
    Logger.step('Cerrando mensaje de error')
    this.elements.errorButton().click()
    this.elements.errorMessage().should('not.exist')
    return this
  }

  /**
   * Verifica que los campos estén visibles y habilitados
   */
  verifyPageElements() {
    Logger.step('Verificando elementos de la página de login')
    this.elements.usernameInput().should('be.visible').and('be.enabled')
    this.elements.passwordInput().should('be.visible').and('be.enabled')
    this.elements.loginButton().should('be.visible').and('be.enabled')
    // Verificar que el contenedor de login está visible en lugar del bot image
    this.elements.loginContainer().should('be.visible')
    return this
  }

  /**
   * Verifica que el botón de login esté deshabilitado cuando los campos están vacíos
   */
  verifyLoginButtonDisabled() {
    this.elements.loginButton().should('be.disabled')
    return this
  }
}

export default new LoginPage()
