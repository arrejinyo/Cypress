/**
 * Hooks Reutilizables para Tests de Cypress
 * 
 * Este archivo contiene hooks compartidos que pueden ser importados
 * y reutilizados en diferentes suites de pruebas para evitar duplicación.
 * 
 * Uso:
 * import { loginHook, cleanupHook } from '../support/hooks'
 * 
 * beforeEach(() => {
 *   loginHook('standard_user')
 * })
 */
import LoginPage from '../pages/LoginPage'
import ProductsPage from '../pages/ProductsPage'
import Logger from '../utils/Logger'
import users from '../fixtures/users.json'

/**
 * Hook para realizar login antes de cada test
 * @param {string} userType - Tipo de usuario (standard_user, locked_out_user, etc.)
 * @param {Object} options - Opciones adicionales
 * @param {boolean} options.skipProductVerification - Si true, no verifica la página de productos
 */
export const loginHook = (userType = 'standard_user', options = {}) => {
  Logger.step(`Hook: Realizando login con usuario: ${userType}`)
  
  const user = users[userType]
  if (!user) {
    throw new Error(`Usuario ${userType} no encontrado en fixtures`)
  }

  LoginPage.visit()
  
  // Si el usuario está bloqueado, no intentamos verificar productos
  if (userType === 'locked_out_user') {
    Logger.info('Usuario bloqueado - omitiendo verificación de productos')
    return
  }

  LoginPage.login(user.username, user.password)
  
  // Verificar que llegamos a la página de productos (a menos que se omita)
  if (!options.skipProductVerification) {
    ProductsPage.verifyPageLoaded()
  }
  
  Logger.info(`Hook: Login completado para usuario: ${userType}`)
}

/**
 * Hook para limpiar datos después de cada test
 * @param {Object} options - Opciones de limpieza
 * @param {boolean} options.clearCookies - Si true, limpia cookies
 * @param {boolean} options.clearLocalStorage - Si true, limpia localStorage
 * @param {boolean} options.clearSessionStorage - Si true, limpia sessionStorage
 */
export const cleanupHook = (options = {}) => {
  Logger.step('Hook: Limpiando datos después del test')
  
  const {
    clearCookies = false,
    clearLocalStorage = false,
    clearSessionStorage = false
  } = options

  if (clearCookies) {
    cy.clearCookies()
    Logger.info('Hook: Cookies limpiadas')
  }

  if (clearLocalStorage) {
    cy.clearLocalStorage()
    Logger.info('Hook: LocalStorage limpiado')
  }

  if (clearSessionStorage) {
    cy.window().then((win) => {
      win.sessionStorage.clear()
    })
    Logger.info('Hook: SessionStorage limpiado')
  }

  Logger.info('Hook: Limpieza completada')
}

/**
 * Hook para navegar a una página específica antes de cada test
 * @param {string} pageUrl - URL relativa a visitar
 * @param {string} pageDescription - Descripción de la página para logging
 */
export const navigateHook = (pageUrl, pageDescription = 'página') => {
  Logger.step(`Hook: Navegando a ${pageDescription}`)
  cy.visit(pageUrl)
  Logger.info(`Hook: Navegación a ${pageDescription} completada`)
}

/**
 * Hook para configurar el estado inicial de la aplicación
 * Útil para preparar datos de prueba o configuraciones específicas
 * @param {Function} setupFunction - Función que ejecuta el setup
 */
export const setupHook = (setupFunction) => {
  Logger.step('Hook: Ejecutando setup personalizado')
  setupFunction()
  Logger.info('Hook: Setup completado')
}

/**
 * Hook para capturar screenshot en caso de fallo
 * Se usa automáticamente si está configurado en cypress.config.js
 * Pero puede personalizarse aquí si se necesita lógica adicional
 */
export const screenshotOnFailureHook = () => {
  cy.on('fail', (error, runnable) => {
    Logger.error(`Test falló: ${runnable.title}`, error)
    // Screenshot automático ya está configurado en cypress.config.js
  })
}

/**
 * Hook para restaurar el estado después de cada test
 * Útil para tests que modifican datos compartidos
 */
export const restoreStateHook = () => {
  Logger.step('Hook: Restaurando estado de la aplicación')
  
  // Ejemplo: Cerrar sesión si está abierta
  cy.window().then((win) => {
    // Lógica de restauración personalizada
  })
  
  Logger.info('Hook: Estado restaurado')
}

/**
 * Hook combinado: Login + Setup común
 * Útil para la mayoría de tests que requieren estar autenticados
 * @param {string} userType - Tipo de usuario
 * @param {Object} additionalSetup - Función adicional de setup
 */
export const authenticatedTestHook = (userType = 'standard_user', additionalSetup = null) => {
  loginHook(userType)
  
  if (additionalSetup && typeof additionalSetup === 'function') {
    setupHook(additionalSetup)
  }
}

/**
 * Hook para verificar que la aplicación está lista antes de ejecutar tests
 * Útil para verificar conectividad o estado inicial
 */
export const applicationReadyHook = () => {
  Logger.step('Hook: Verificando que la aplicación esté lista')
  
  // Verificar que el sitio responde
  cy.visit('/')
  cy.get('body').should('exist')
  
  Logger.info('Hook: Aplicación lista para ejecutar tests')
}

/**
 * Hook para manejar errores específicos de la aplicación
 * Puede ser personalizado según las necesidades
 */
export const errorHandlingHook = () => {
  Cypress.on('uncaught:exception', (err, runnable) => {
    // Errores conocidos que no deben hacer fallar los tests
    if (err.message.includes('ResizeObserver loop')) {
      Logger.warn('Error conocido ignorado: ResizeObserver loop')
      return false
    }
    
    if (err.message.includes('Non-Error promise rejection')) {
      Logger.warn('Error conocido ignorado: Non-Error promise rejection')
      return false
    }
    
    // Otros errores deben hacer fallar la prueba
    Logger.error(`Error no manejado en: ${runnable.title}`, err)
    return true
  })
}

export default {
  loginHook,
  cleanupHook,
  navigateHook,
  setupHook,
  screenshotOnFailureHook,
  restoreStateHook,
  authenticatedTestHook,
  applicationReadyHook,
  errorHandlingHook
}





