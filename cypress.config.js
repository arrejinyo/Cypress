const { defineConfig } = require('cypress')
const fs = require('fs')
const path = require('path')

// Cargar propiedades de configuración
function loadProperties(env = 'dev') {
  const propertiesPath = path.join(__dirname, `cypress/config/properties.${env}.json`)
  
  if (fs.existsSync(propertiesPath)) {
    return JSON.parse(fs.readFileSync(propertiesPath, 'utf8'))
  }
  
  // Default properties
  return {
    baseUrl: 'https://www.saucedemo.com',
    apiUrl: 'https://www.saucedemo.com',
    timeout: 10000,
    viewportWidth: 1920,
    viewportHeight: 1080
  }
}

module.exports = defineConfig({
  e2e: {
    // NOTA: Todas las pruebas se ejecutan en Chrome por defecto
    // Para cambiar el navegador, usar: --browser edge, --browser firefox, etc.
    // Ver package.json para scripts con navegadores específicos
    setupNodeEvents(on, config) {
      // Cargar propiedades según el entorno
      const env = config.env.environment || 'dev'
      const properties = loadProperties(env)
      
      // Configurar baseUrl desde properties
      config.baseUrl = properties.baseUrl
      
      // Configurar reporter Mochawesome
      require('cypress-mochawesome-reporter/plugin')(on)
      
      // Los screenshots se capturan automáticamente en fallos
      // No necesitamos modificar el hook after:screenshot para evitar conflictos
      // Los screenshots se guardan en cypress/screenshots/ automáticamente
      
      // Configurar captura automática en fallos de pruebas
      on('task', {
        log(message) {
          console.log(message)
          return null
        }
      })
      
      // Task para leer archivos properties
      on('task', {
        readProperties({ env = 'dev' }) {
          return loadProperties(env)
        }
      })
      
      // Filtrar specs según suite
      if (config.env.suite) {
        const suite = config.env.suite.toLowerCase()
        config.specPattern = `cypress/e2e/**/*${suite}*.cy.{js,jsx,ts,tsx}`
      }
      
      return config
    },
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1920,
    viewportHeight: 1080,
    video: true,
    screenshotOnRunFailure: true,
    videoCompression: 32,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    pageLoadTimeout: 30000,
    watchForFileChanges: false,
    chromeWebSecurity: false,
    experimentalStudio: true,
    // Configuración de reportes múltiples
    // Mochawesome para reportes HTML detallados
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: true,
      html: true,
      json: true,
      reportFilename: 'mochawesome-report',
      jsonReport: 'cypress/reports/mochawesome-report.json',
      htmlReport: 'cypress/reports/mochawesome-report.html',
      inline: true,
      charts: true,
      reportPageTitle: 'SauceDemo Test Execution Report',
      embeddedScreenshots: true,
      inlineAssets: true,
      saveJson: true
      // Nota: Mochawesome puede copiar videos a cypress/reports/videos/ automáticamente
      // Los videos duplicados están en .gitignore para evitar versionarlos
    },
    // Configuración adicional para screenshots
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/reports/videos',
    env: {
      environment: 'dev'
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures'
  },
})
