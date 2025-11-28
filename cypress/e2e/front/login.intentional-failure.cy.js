/**
 * CASO DE PRUEBA QUE FALLA INTENCIONALMENTE
 * 
 * Este caso de prueba está diseñado para fallar intencionalmente
 * con el propósito de demostrar la funcionalidad de captura de pantalla
 * y reportes cuando una prueba falla.
 * 
 * IMPORTANTE: Este caso debe fallar para validar:
 * - Captura automática de pantallas en fallos
 * - Reportes con información de fallos
 * - Videos de ejecución
 */
import LoginPage from '../../pages/LoginPage'
import ProductsPage from '../../pages/ProductsPage'
import users from '../../fixtures/users.json'
import { navigateHook } from '../../support/hooks'

describe('Caso de Prueba que Falla Intencionalmente - Demo de Reportes', () => {
  beforeEach(() => {
    navigateHook('/', 'página de login')
  })

  it('TC-LOGIN-FAIL-DEMO: Este caso falla intencionalmente para demostrar capturas y reportes', () => {
    // ARRANGE: Preparar datos válidos
    const user = users.standard_user
    
    // ACT: Realizar login exitoso
    LoginPage.login(user.username, user.password)
    
    // ASSERT: Verificación que INTENCIONALMENTE va a fallar
    // Esperamos un texto que no existe para forzar el fallo
    cy.get('.title').should('have.text', 'Productos que no existe') // ESTO VA A FALLAR
    
    // Esta línea nunca se ejecutará porque la anterior falla
    ProductsPage.verifyPageLoaded()
  })

  it('TC-LOGIN-FAIL-DEMO-2: Segundo caso que falla para demostrar múltiples fallos en reporte', () => {
    const user = users.standard_user
    
    LoginPage.login(user.username, user.password)
    
    // Verificar URL incorrecta para forzar fallo
    cy.url().should('include', '/productos-que-no-existe.html') // ESTO VA A FALLAR
  })
})