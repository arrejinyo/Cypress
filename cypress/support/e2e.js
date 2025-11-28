// ***********************************************************
// Support File - Configuración global de Cypress
// ***********************************************************

// Importar comandos personalizados
import './commands'

// Importar reporter para mochawesome
import 'cypress-mochawesome-reporter/register'

// Importar configuración de screenshots
import './screenshot-config'

// Importar hooks globales (opcional - pueden usarse directamente en tests)
import { errorHandlingHook, applicationReadyHook } from './hooks'

// Configuración global de Cypress
beforeEach(() => {
  // Configurar intercepciones globales si es necesario
  // cy.intercept('GET', '**/api/**', { fixture: 'api-response.json' })
})

// Configuración después de cada prueba
afterEach(() => {
  // Limpiar datos si es necesario
  // cy.clearCookies()
  // cy.clearLocalStorage()
})

// Manejo de errores no capturados usando hook compartido
errorHandlingHook()

// Configuración de timeouts globales
Cypress.config('defaultCommandTimeout', 10000)
Cypress.config('requestTimeout', 10000)
Cypress.config('responseTimeout', 10000)
