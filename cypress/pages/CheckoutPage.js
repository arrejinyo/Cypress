/**
 * Page Object Model para la página de Checkout de SauceDemo
 * Usa LocatorHelper para seguir mejores prácticas de selección de locators
 */
import Logger from '../utils/Logger'
import LocatorHelper from '../utils/LocatorHelper'

class CheckoutPage {
  // Selectores de elementos siguiendo jerarquía de mejores prácticas:
  // 1. ID > 2. data-test > 3. name > 4. class > 5. CSS
  elements = {
    // ✅ Prioridad 1: ID - Los más estables y únicos
    firstNameInput: () => LocatorHelper.byId('first-name', 'Campo de nombre'),
    lastNameInput: () => LocatorHelper.byId('last-name', 'Campo de apellido'),
    postalCodeInput: () => LocatorHelper.byId('postal-code', 'Campo de código postal'),
    continueButton: () => LocatorHelper.byId('continue', 'Botón Continuar'),
    cancelButton: () => LocatorHelper.byId('cancel', 'Botón Cancelar'),
    
    // ✅ Prioridad 2: data-test - Atributos específicos para testing
    errorMessage: () => LocatorHelper.byDataTest('error', 'Mensaje de error'),
    
    // ⚠️ Prioridad 4: Class - Usado cuando no hay ID o data-test disponible
    title: () => LocatorHelper.byClass('title', 'Título de la página')
  }

  /**
   * Verifica que la página de checkout esté cargada
   */
  verifyPageLoaded() {
    Logger.step('Verificando que la página de checkout esté cargada')
    this.elements.title().should('be.visible').and('have.text', 'Checkout: Your Information')
    Logger.info('Página de checkout cargada correctamente')
    return this
  }

  /**
   * Ingresa el nombre
   * @param {string} firstName - Nombre
   */
  enterFirstName(firstName) {
    Logger.step(`Ingresando nombre: ${firstName}`)
    this.elements.firstNameInput().clear().type(firstName)
    return this
  }

  /**
   * Ingresa el apellido
   * @param {string} lastName - Apellido
   */
  enterLastName(lastName) {
    Logger.step(`Ingresando apellido: ${lastName}`)
    this.elements.lastNameInput().clear().type(lastName)
    return this
  }

  /**
   * Ingresa el código postal
   * @param {string} postalCode - Código postal
   */
  enterPostalCode(postalCode) {
    Logger.step(`Ingresando código postal: ${postalCode}`)
    this.elements.postalCodeInput().clear().type(postalCode)
    return this
  }

  /**
   * Completa el formulario de checkout
   * @param {string} firstName - Nombre
   * @param {string} lastName - Apellido
   * @param {string} postalCode - Código postal
   */
  fillCheckoutForm(firstName, lastName, postalCode) {
    Logger.step('Completando formulario de checkout')
    this.enterFirstName(firstName)
    this.enterLastName(lastName)
    this.enterPostalCode(postalCode)
    return this
  }

  /**
   * Hace click en Continue
   */
  clickContinue() {
    Logger.step('Haciendo click en Continue')
    this.elements.continueButton().click()
    return this
  }

  /**
   * Hace click en Cancel
   */
  clickCancel() {
    Logger.step('Haciendo click en Cancel')
    this.elements.cancelButton().click()
    return this
  }

  /**
   * Verifica el mensaje de error
   * @param {string} expectedMessage - Mensaje de error esperado
   */
  verifyErrorMessage(expectedMessage) {
    Logger.step(`Verificando mensaje de error: ${expectedMessage}`)
    this.elements.errorMessage()
      .should('be.visible')
      .and('contain.text', expectedMessage)
    return this
  }
}

export default new CheckoutPage()

