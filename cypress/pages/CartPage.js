/**
 * Page Object Model para la página de Carrito de Compras de SauceDemo
 * Usa LocatorHelper para seguir mejores prácticas de selección de locators
 */
import Logger from '../utils/Logger'
import LocatorHelper from '../utils/LocatorHelper'

class CartPage {
  // Selectores de elementos siguiendo jerarquía de mejores prácticas:
  // 1. ID > 2. data-test > 3. name > 4. class > 5. CSS
  elements = {
    // ✅ Prioridad 1: ID - El más estable y único
    cartContainer: () => LocatorHelper.byId('cart_contents_container', 'Contenedor del carrito'),
    
    // ✅ Prioridad 2: data-test - Atributos específicos para testing
    continueShoppingButton: () => LocatorHelper.byDataTest('continue-shopping', 'Botón Continuar Comprando'),
    checkoutButton: () => LocatorHelper.byDataTest('checkout', 'Botón Checkout'),
    
    // ⚠️ Prioridad 4: Class - Usado cuando no hay ID o data-test disponible
    title: () => LocatorHelper.byClass('title', 'Título de la página'),
    cartItems: () => LocatorHelper.byClass('cart_item', 'Items del carrito'),
    
    // Selectores dinámicos que buscan por texto (útil para productos)
    cartItemByName: (productName) => {
      // Buscar el item del carrito por nombre de producto usando texto visible
      return LocatorHelper.containsText(productName, { css: '.cart_item' })
    },
    removeButton: (productName) => {
      return this.elements.cartItemByName(productName)
        .find('button')
        .contains('Remove')
    },
    productQuantity: (productName) => {
      return this.elements.cartItemByName(productName)
        .find('.cart_quantity')
    },
    productPrice: (productName) => {
      return this.elements.cartItemByName(productName)
        .find('.inventory_item_price')
    },
    productName: (productName) => {
      return this.elements.cartItemByName(productName)
        .find('.inventory_item_name')
    }
  }

  /**
   * Verifica que la página del carrito esté cargada
   */
  verifyPageLoaded() {
    Logger.step('Verificando que la página del carrito esté cargada')
    this.elements.title().should('be.visible').and('have.text', 'Your Cart')
    this.elements.cartContainer().should('be.visible')
    Logger.info('Página del carrito cargada correctamente')
    return this
  }

  /**
   * Verifica que el carrito esté vacío
   */
  verifyCartIsEmpty() {
    Logger.step('Verificando que el carrito esté vacío')
    this.elements.cartItems().should('not.exist')
    Logger.info('Carrito está vacío')
    return this
  }

  /**
   * Verifica que un producto esté en el carrito
   * @param {string} productName - Nombre del producto
   */
  verifyProductInCart(productName) {
    Logger.step(`Verificando que ${productName} esté en el carrito`)
    this.elements.cartItemByName(productName).should('be.visible')
    this.elements.productName(productName).should('contain.text', productName)
    return this
  }

  /**
   * Verifica la cantidad de un producto en el carrito
   * @param {string} productName - Nombre del producto
   * @param {number} expectedQuantity - Cantidad esperada
   */
  verifyProductQuantity(productName, expectedQuantity) {
    Logger.step(`Verificando cantidad de ${productName}: ${expectedQuantity}`)
    this.elements.productQuantity(productName)
      .should('be.visible')
      .and('contain.text', expectedQuantity.toString())
    return this
  }

  /**
   * Remueve un producto del carrito
   * @param {string} productName - Nombre del producto
   */
  removeProduct(productName) {
    Logger.step(`Removiendo producto del carrito: ${productName}`)
    // Verificar que el producto existe antes de remover
    cy.contains('.inventory_item_name', productName).should('exist').and('be.visible')
    // Buscar el botón Remove dentro del cart_item que contiene el producto
    cy.contains('.cart_item', productName)
      .find('button')
      .contains('Remove')
      .should('be.visible')
      .click()
    // Esperar a que el elemento desaparezca del DOM
    cy.contains('.inventory_item_name', productName).should('not.exist')
    Logger.info(`Producto ${productName} removido del carrito`)
    return this
  }

  /**
   * Hace click en "Continue Shopping"
   */
  clickContinueShopping() {
    Logger.step('Haciendo click en Continue Shopping')
    this.elements.continueShoppingButton().click()
    return this
  }

  /**
   * Hace click en "Checkout"
   */
  clickCheckout() {
    Logger.step('Haciendo click en Checkout')
    this.elements.checkoutButton().click()
    return this
  }

  /**
   * Verifica el precio de un producto en el carrito
   * @param {string} productName - Nombre del producto
   * @param {string} expectedPrice - Precio esperado
   */
  verifyProductPrice(productName, expectedPrice) {
    Logger.step(`Verificando precio de ${productName}: ${expectedPrice}`)
    this.elements.productPrice(productName).should('contain.text', expectedPrice)
    return this
  }

  /**
   * Obtiene el número total de items en el carrito
   * @returns {Cypress.Chainable<number>} Cantidad de items
   */
  getCartItemCount() {
    return this.elements.cartItems().its('length')
  }

  /**
   * Verifica que el carrito tenga una cantidad específica de items
   * @param {number} expectedCount - Cantidad esperada
   */
  verifyCartItemCount(expectedCount) {
    Logger.step(`Verificando cantidad de items en el carrito: ${expectedCount}`)
    if (expectedCount === 0) {
      this.elements.cartItems().should('not.exist')
    } else {
      this.elements.cartItems().should('have.length', expectedCount)
    }
    return this
  }
}

export default new CartPage()
