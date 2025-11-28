/**
 * CASOS MÍNIMOS REQUERIDOS - SECCIÓN 2: AUTOMATIZACIÓN
 * 
 * Este archivo contiene los casos de prueba automatizados mínimos requeridos
 * para la Sección 2 del challenge:
 * - 2 casos de Login automatizados
 * - 2 casos de Carrito automatizados
 * 
 * Nota: La Sección 1 (documentación) puede tener más casos documentados,
 * pero para la Sección 2 (automatización) solo se requieren estos casos mínimos.
 */
import LoginPage from '../../pages/LoginPage'
import ProductsPage from '../../pages/ProductsPage'
import CartPage from '../../pages/CartPage'
import users from '../../fixtures/users.json'
import testData from '../../fixtures/testData.json'
import { loginHook, navigateHook } from '../../support/hooks'

describe('Casos Mínimos Requeridos - Automatización Sección 2', () => {
  
  describe('Funcionalidad 1: Login - Al menos 2 casos automatizados', () => {
    beforeEach(() => {
      navigateHook('/', 'página de login')
    })

    it('Caso 1: Login exitoso con credenciales válidas', () => {
      // ARRANGE
      const user = users.standard_user
      
      // ACT
      LoginPage.enterUsername(user.username)
      LoginPage.enterPassword(user.password)
      LoginPage.clickLoginButton()
      
      // ASSERT
      cy.url().should('include', '/inventory.html')
      ProductsPage.verifyPageLoaded()
      cy.get('.title').should('have.text', 'Products')
    })

    it('Caso 2: Login con usuario bloqueado debe mostrar error', () => {
      // ARRANGE
      const user = users.locked_out_user
      
      // ACT
      LoginPage.login(user.username, user.password)
      
      // ASSERT
      LoginPage.verifyLockedUserError()
      cy.url().should('not.include', '/inventory.html')
    })
  })

  describe('Funcionalidad 2: Carrito de Compras - Al menos 2 casos automatizados', () => {
    beforeEach(() => {
      loginHook('standard_user')
    })

    it('Caso 1: Agregar un producto al carrito', () => {
      // ARRANGE
      const productName = testData.products.sauceLabsBackpack
      
      // ACT
      ProductsPage.addProductToCart(productName)
      ProductsPage.verifyCartItemCount(1)
      ProductsPage.clickShoppingCart()
      
      // ASSERT
      CartPage.verifyPageLoaded()
      CartPage.verifyProductInCart(productName)
    })

    it('Caso 2: Remover producto del carrito', () => {
      // ARRANGE
      const productName = testData.products.sauceLabsBackpack
      
      // Agregar producto al carrito desde la página de productos
      ProductsPage.addProductToCart(productName)
      ProductsPage.verifyCartItemCount(1)
      
      // Ir al carrito
      ProductsPage.clickShoppingCart()
      CartPage.verifyPageLoaded()
      
      // Verificar que el producto está en el carrito
      cy.contains('.inventory_item_name', productName).should('be.visible')
      
      // ACT: Remover el producto usando el botón Remove
      cy.contains('.cart_item', productName)
        .find('button')
        .contains('Remove')
        .click()
      
      // ASSERT: Verificar que el producto fue removido
      cy.contains('.inventory_item_name', productName).should('not.exist')
      CartPage.verifyCartIsEmpty()
    })
  })
})
