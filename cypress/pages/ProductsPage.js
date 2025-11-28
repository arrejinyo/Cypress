/**
 * Page Object Model para la página de Productos de SauceDemo
 * Usa LocatorHelper para seguir mejores prácticas de selección de locators
 */
import Logger from '../utils/Logger'
import LocatorHelper from '../utils/LocatorHelper'

class ProductsPage {
  // Selectores de elementos siguiendo jerarquía de mejores prácticas:
  // 1. ID > 2. data-test > 3. name > 4. class > 5. CSS
  elements = {
    // ✅ Prioridad 1: ID - Los más estables
    inventoryContainer: () => LocatorHelper.byId('inventory_container', 'Contenedor de inventario'),
    burgerMenu: () => LocatorHelper.byId('react-burger-menu-btn', 'Menú hamburguesa'),
    logoutLink: () => LocatorHelper.byId('logout_sidebar_link', 'Enlace de logout'),
    
    // ✅ Prioridad 2: data-test - Atributos específicos para testing
    sortDropdown: () => LocatorHelper.byDataTest('product_sort_container', 'Selector de ordenamiento'),
    
    // ⚠️ Prioridad 4: Class - Usado cuando no hay ID o data-test disponible
    title: () => LocatorHelper.byClass('title', 'Título de la página'),
    productItems: () => LocatorHelper.byClass('inventory_item', 'Items de productos'),
    shoppingCartBadge: () => LocatorHelper.byClass('shopping_cart_badge', 'Badge del carrito'),
    shoppingCartLink: () => LocatorHelper.byClass('shopping_cart_link', 'Enlace del carrito'),
    
    // Selectores dinámicos que buscan por texto (útil para productos)
    productItemByName: (productName) => {
      return LocatorHelper.containsText(productName, { css: '.inventory_item_name' })
        .parents('.inventory_item')
    },
    addToCartButton: (productName) => {
      return this.elements.productItemByName(productName)
        .find('button')
        .contains('Add to cart')
    },
    removeFromCartButton: (productName) => {
      return this.elements.productItemByName(productName)
        .find('button')
        .contains('Remove')
    }
  }

  /**
   * Verifica que la página de productos esté cargada
   */
  verifyPageLoaded() {
    Logger.step('Verificando que la página de productos esté cargada')
    this.elements.title().should('be.visible').and('have.text', 'Products')
    this.elements.inventoryContainer().should('be.visible')
    Logger.info('Página de productos cargada correctamente')
    return this
  }

  /**
   * Agrega un producto al carrito por su nombre
   * @param {string} productName - Nombre del producto
   */
  addProductToCart(productName) {
    Logger.step(`Agregando producto al carrito: ${productName}`)
    // Verificar si ya está agregado
    this.elements.productItemByName(productName).within(() => {
      cy.get('button').then(($btn) => {
        const buttonText = $btn.text().trim()
        if (buttonText.includes('Add to cart')) {
          cy.contains('button', 'Add to cart').click()
        } else {
          Logger.info(`Producto ${productName} ya está en el carrito`)
        }
      })
    })
    // Verificar que ahora muestra Remove
    this.elements.removeFromCartButton(productName).should('be.visible')
    Logger.info(`Producto ${productName} agregado al carrito`)
    return this
  }

  /**
   * Remueve un producto del carrito por su nombre
   * @param {string} productName - Nombre del producto
   */
  removeProductFromCart(productName) {
    Logger.step(`Removiendo producto del carrito: ${productName}`)
    this.elements.removeFromCartButton(productName).should('be.visible').click()
    this.elements.addToCartButton(productName).should('be.visible')
    Logger.info(`Producto ${productName} removido del carrito`)
    return this
  }

  /**
   * Verifica la cantidad de productos en el carrito
   * @param {number} expectedCount - Cantidad esperada
   */
  verifyCartItemCount(expectedCount) {
    Logger.step(`Verificando cantidad de items en el carrito: ${expectedCount}`)
    if (expectedCount > 0) {
      this.elements.shoppingCartBadge()
        .should('be.visible')
        .and('contain.text', expectedCount.toString())
    } else {
      this.elements.shoppingCartBadge().should('not.exist')
    }
    return this
  }

  /**
   * Hace click en el ícono del carrito
   */
  clickShoppingCart() {
    Logger.step('Haciendo click en el carrito de compras')
    this.elements.shoppingCartLink().click()
    return this
  }

  /**
   * Ordena los productos por criterio
   * @param {string} sortOption - Opción de ordenamiento (az, za, lohi, hilo)
   */
  sortProducts(sortOption) {
    Logger.step(`Ordenando productos por: ${sortOption}`)
    this.elements.sortDropdown().select(sortOption)
    return this
  }

  /**
   * Obtiene el precio de un producto
   * @param {string} productName - Nombre del producto
   * @returns {Cypress.Chainable} Precio del producto
   */
  getProductPrice(productName) {
    return this.elements.productItemByName(productName)
      .find('.inventory_item_price')
      .invoke('text')
  }

  /**
   * Verifica que un producto esté visible
   * @param {string} productName - Nombre del producto
   */
  verifyProductVisible(productName) {
    Logger.step(`Verificando que el producto ${productName} esté visible`)
    this.elements.productItemByName(productName).should('be.visible')
    return this
  }

  /**
   * Obtiene todos los productos visibles
   * @returns {Cypress.Chainable} Lista de productos
   */
  getAllProducts() {
    return this.elements.productItems()
  }

  /**
   * Verifica que el botón de agregar al carrito cambie a "Remove" después de agregar
   * @param {string} productName - Nombre del producto
   */
  verifyProductAddedToCart(productName) {
    Logger.step(`Verificando que ${productName} fue agregado al carrito`)
    this.elements.removeFromCartButton(productName).should('be.visible')
    return this
  }

  /**
   * Realiza logout
   */
  logout() {
    Logger.step('Realizando logout')
    this.elements.burgerMenu().click()
    this.elements.logoutLink().should('be.visible').click()
    return this
  }
}

export default new ProductsPage()
