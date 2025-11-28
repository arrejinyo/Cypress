/**
 * Pruebas de API - Mercado Libre
 * 
 * Caso de prueba que interactúa con el servicio web de Mercado Libre
 * y verifica que la respuesta contiene "departments"
 * 
 * Endpoint: GET https://www.mercadolibre.com.ar/menu/departments
 * 
 * NOTA: Mercado Libre tiene protección anti-bot (CloudFront/WAF) que puede devolver 403 Forbidden
 * cuando detecta peticiones automatizadas. Para evitar esto, se usan headers completos que
 * simulan un navegador real. Si aún así se recibe 403, puede deberse a:
 * - Detección de automatización por parte de CloudFront
 * - Rate limiting por múltiples peticiones
 * - IP bloqueada temporalmente
 */

/**
 * Headers optimizados para evitar 403 en Mercado Libre
 * Estos headers simulan exactamente lo que un navegador Chrome real envía
 */
const getMercadoLibreHeaders = () => {
  return {
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'es-AR,es;q=0.9,en-US;q=0.8,en;q=0.7',
    // NO incluir Accept-Encoding para evitar compresión gzip que Cypress no descomprime automáticamente
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Referer': 'https://www.mercadolibre.com.ar/',
    'Origin': 'https://www.mercadolibre.com.ar',
    'Connection': 'keep-alive',
    'Upgrade-Insecure-Requests': '1',
    'Sec-Fetch-Dest': 'empty',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Site': 'same-origin',
    'Cache-Control': 'no-cache',
    'DNT': '1'
  }
}

/**
 * Función helper para loguear la respuesta completa cuando hay errores
 * Esto ayuda a debuggear problemas en el reporte
 */
const logResponseDetails = (response, testName) => {
  cy.log(`=== Detalles de Respuesta - ${testName} ===`)
  cy.log(`Status Code: ${response.status}`)
  cy.log(`Status Text: ${response.statusText || 'N/A'}`)
  cy.log(`Content-Type: ${response.headers['content-type'] || 'N/A'}`)
  cy.log(`Duration: ${response.duration}ms`)
  
  // Log de headers importantes
  cy.log('Headers de Respuesta:')
  cy.log(JSON.stringify({
    'content-type': response.headers['content-type'],
    'content-length': response.headers['content-length'],
    'server': response.headers['server'],
    'x-cache': response.headers['x-cache'],
    'x-amz-cf-id': response.headers['x-amz-cf-id']
  }, null, 2))
  
  // Log del body completo
  cy.log('=== Body de la Respuesta (JSON Completo) ===')
  if (typeof response.body === 'string') {
    // Si es string, intentar parsearlo como JSON primero
    try {
      const parsed = JSON.parse(response.body)
      const jsonString = JSON.stringify(parsed, null, 2)
      cy.log('Body (JSON parseado desde string):')
      cy.log(jsonString)
    } catch (e) {
      // Si no es JSON, mostrar como string (puede ser HTML)
      cy.log('Body (String/HTML):')
      const bodyPreview = response.body.length > 2000 
        ? response.body.substring(0, 2000) + '\n... [truncado - total: ' + response.body.length + ' caracteres]'
        : response.body
      cy.log(bodyPreview)
    }
  } else {
    // Si es objeto, mostrarlo como JSON formateado completo
    try {
      const jsonString = JSON.stringify(response.body, null, 2)
      cy.log('Body (JSON objeto):')
      cy.log(jsonString)
      cy.log(`Tamaño total del JSON: ${jsonString.length} caracteres`)
    } catch (e) {
      cy.log('Body (No se pudo serializar como JSON):')
      cy.log(String(response.body))
    }
  }
  
  // Si el status no es exitoso, log adicional
  if (![200, 201].includes(response.status)) {
    cy.log(`⚠️ ERROR: Status code ${response.status} recibido`)
    cy.log('Respuesta completa guardada en el log para análisis')
  }
}

describe('API Tests - Mercado Libre - Servicios Web', () => {
  const apiUrl = 'https://www.mercadolibre.com.ar/menu/departments'

  describe('Caso de Prueba: Verificar API de Departments de Mercado Libre', () => {
    it('TC-API-ML-001: Verificar que la API de departments contiene "departments" en la respuesta', () => {
      // ARRANGE: Preparar la petición
      cy.log('Realizando petición GET a la API de Mercado Libre')
      cy.log(`URL: ${apiUrl}`)

      // ACT: Realizar petición GET al servicio web con headers optimizados
      cy.request({
        method: 'GET',
        url: apiUrl,
        failOnStatusCode: false,
        headers: getMercadoLibreHeaders()
      }).then((response) => {
        // Log detallado de la respuesta (especialmente si hay errores)
        logResponseDetails(response, 'TC-API-ML-001')
        
        // ASSERT: Verificar que la respuesta es exitosa
        expect(response.status).to.be.oneOf([200, 201])
        cy.log(`Status Code: ${response.status}`)

        // Verificar que la respuesta contiene datos
        expect(response.body).to.not.be.null
        expect(response.body).to.not.be.undefined

        // Mostrar JSON completo de la respuesta
        cy.log('=== JSON Response Completo ===')
        if (typeof response.body === 'string') {
          try {
            const parsed = JSON.parse(response.body)
            cy.log(JSON.stringify(parsed, null, 2))
          } catch (e) {
            cy.log(response.body)
          }
        } else {
          cy.log(JSON.stringify(response.body, null, 2))
        }
        
        // Validar estructura del JSON: debe tener propiedad "departments"
        cy.log('=== Validación de Estructura JSON ===')
        
        // Primero verificar que el status code es exitoso
        if (![200, 201].includes(response.status)) {
          cy.log(`❌ ERROR: Status code ${response.status} recibido. Se esperaba 200 o 201.`)
          cy.log('=== Revisar el JSON completo arriba para ver el contenido real ===')
          expect(response.status).to.be.oneOf([200, 201])
        }
        
        // Verificar que el content-type indica JSON
        const contentType = response.headers['content-type'] || ''
        const isJsonContent = contentType.includes('application/json') || 
                             contentType.includes('text/json') ||
                             (typeof response.body === 'object' && response.body !== null)
        
        if (!isJsonContent && typeof response.body === 'string') {
          cy.log(`❌ ERROR: Content-Type es "${contentType}", no es JSON`)
          cy.log('=== Body recibido (primeros 500 caracteres) ===')
          cy.log(response.body.substring(0, 500))
          expect(contentType).to.include('application/json')
        }
        
        // Parsear el body
        let parsedBody = response.body
        if (typeof response.body === 'string') {
          try {
            parsedBody = JSON.parse(response.body)
          } catch (e) {
            cy.log('❌ ERROR: No se pudo parsear el body como JSON')
            cy.log(`Error de parsing: ${e.message}`)
            cy.log('=== Body recibido (primeros 500 caracteres) ===')
            cy.log(response.body.substring(0, 500))
            throw new Error(`La respuesta no es un JSON válido: ${e.message}`)
          }
        }
        
        // Verificar que es un objeto
        expect(parsedBody).to.be.an('object')
        cy.log('✓ La respuesta es un objeto JSON')
        
        // Verificar que tiene la propiedad "departments"
        expect(parsedBody).to.have.property('departments')
        cy.log('✓ La respuesta tiene la propiedad "departments"')
        
        // Verificar que "departments" es un array
        expect(parsedBody.departments).to.be.an('array')
        cy.log('✓ La propiedad "departments" es un array')
        
        // Verificar que el array tiene al menos un elemento
        expect(parsedBody.departments.length).to.be.greaterThan(0)
        cy.log(`✓ El array "departments" tiene ${parsedBody.departments.length} elemento(s)`)
        
        // Log del contenido de departments
        cy.log('=== Contenido de "departments" ===')
        cy.log(JSON.stringify(parsedBody.departments, null, 2))
        cy.log('✓ La respuesta contiene "departments"')

        // Verificaciones adicionales de la estructura
        if (parsedBody.departments && parsedBody.departments.length > 0) {
          const firstDepartment = parsedBody.departments[0]
          if (firstDepartment.name) {
            cy.log(`✓ Primer department: "${firstDepartment.name}"`)
          }
          if (firstDepartment.categories && Array.isArray(firstDepartment.categories)) {
            cy.log(`✓ El department tiene ${firstDepartment.categories.length} categoría(s)`)
          }
        }

        // Verificar headers
        expect(response.headers).to.exist
        expect(response.duration).to.be.a('number')
        cy.log(`Tiempo de respuesta: ${response.duration}ms`)
      })
    })

    it('TC-API-ML-002: Verificar estructura completa de la respuesta de departments', () => {
      cy.request({
        method: 'GET',
        url: apiUrl,
        failOnStatusCode: false,
        headers: getMercadoLibreHeaders()
      }).then((response) => {
        // Log detallado de la respuesta (especialmente si hay errores)
        logResponseDetails(response, 'TC-API-ML-002')
        
        // Verificar status code
        expect(response.status).to.be.oneOf([200, 201])

        // Verificar que la respuesta es JSON o HTML
        expect(response.headers['content-type']).to.satisfy((contentType) => {
          return contentType && (
            contentType.includes('application/json') ||
            contentType.includes('text/html') ||
            contentType.includes('text/json')
          )
        })

        // Mostrar JSON completo de la respuesta
        cy.log('=== JSON Response Completo ===')
        if (typeof response.body === 'string') {
          try {
            const parsed = JSON.parse(response.body)
            cy.log(JSON.stringify(parsed, null, 2))
          } catch (e) {
            cy.log(response.body)
          }
        } else {
          cy.log(JSON.stringify(response.body, null, 2))
        }
        
        // Validar estructura del JSON: debe tener propiedad "departments"
        cy.log('=== Validación de Estructura JSON ===')
        
        // Primero verificar que el status code es exitoso
        if (![200, 201].includes(response.status)) {
          cy.log(`❌ ERROR: Status code ${response.status} recibido. Se esperaba 200 o 201.`)
          expect(response.status).to.be.oneOf([200, 201])
        }
        
        // Verificar que el content-type indica JSON
        const contentType = response.headers['content-type'] || ''
        const isJsonContent = contentType.includes('application/json') || 
                             contentType.includes('text/json') ||
                             (typeof response.body === 'object' && response.body !== null)
        
        if (!isJsonContent && typeof response.body === 'string') {
          cy.log(`❌ ERROR: Content-Type es "${contentType}", no es JSON`)
          cy.log('=== Body recibido (primeros 500 caracteres) ===')
          cy.log(response.body.substring(0, 500))
          expect(contentType).to.include('application/json')
        }
        
        // Parsear el body
        let parsedBody = response.body
        if (typeof response.body === 'string') {
          try {
            parsedBody = JSON.parse(response.body)
          } catch (e) {
            cy.log('❌ ERROR: No se pudo parsear el body como JSON')
            cy.log(`Error de parsing: ${e.message}`)
            cy.log('=== Body recibido (primeros 500 caracteres) ===')
            cy.log(response.body.substring(0, 500))
            throw new Error(`La respuesta no es un JSON válido: ${e.message}`)
          }
        }
        
        // Verificar que es un objeto
        expect(parsedBody).to.be.an('object')
        cy.log('✓ La respuesta es un objeto JSON')
        
        // Verificar que tiene la propiedad "departments"
        expect(parsedBody).to.have.property('departments')
        cy.log('✓ La respuesta tiene la propiedad "departments"')
        
        // Verificar que "departments" es un array
        expect(parsedBody.departments).to.be.an('array')
        cy.log('✓ La propiedad "departments" es un array')
        
        // Verificar que el array tiene al menos un elemento
        expect(parsedBody.departments.length).to.be.greaterThan(0)
        cy.log(`✓ El array "departments" tiene ${parsedBody.departments.length} elemento(s)`)
        
        // Log del contenido de departments
        cy.log('=== Contenido de "departments" ===')
        cy.log(JSON.stringify(parsedBody.departments, null, 2))

        // Log de información útil
        cy.log('Información de la respuesta:')
        cy.log(`- Status: ${response.status}`)
        cy.log(`- Content-Type: ${response.headers['content-type']}`)
        cy.log(`- Duración: ${response.duration}ms`)
        cy.log(`- Tamaño: ${JSON.stringify(response.body).length} caracteres`)
      })
    })

    it('TC-API-ML-003: Verificar performance de la API', () => {
      const startTime = Date.now()

      cy.request({
        method: 'GET',
        url: apiUrl,
        timeout: 30000,
        failOnStatusCode: false,
        headers: getMercadoLibreHeaders()
      }).then((response) => {
        const endTime = Date.now()
        const totalTime = endTime - startTime

        // Log detallado de la respuesta (especialmente si hay errores)
        logResponseDetails(response, 'TC-API-ML-003')
        
        // Verificar que la respuesta es exitosa
        expect(response.status).to.be.oneOf([200, 201])

        // Verificar que el tiempo de respuesta es razonable (< 10 segundos)
        expect(totalTime).to.be.lessThan(10000)
        cy.log(`Tiempo total de respuesta: ${totalTime}ms`)

        // Mostrar JSON completo de la respuesta
        cy.log('=== JSON Response Completo ===')
        if (typeof response.body === 'string') {
          try {
            const parsed = JSON.parse(response.body)
            cy.log(JSON.stringify(parsed, null, 2))
          } catch (e) {
            cy.log(response.body)
          }
        } else {
          cy.log(JSON.stringify(response.body, null, 2))
        }
        
        // Validar estructura del JSON: debe tener propiedad "departments"
        cy.log('=== Validación de Estructura JSON ===')
        
        // Primero verificar que el status code es exitoso
        if (![200, 201].includes(response.status)) {
          cy.log(`❌ ERROR: Status code ${response.status} recibido. Se esperaba 200 o 201.`)
          expect(response.status).to.be.oneOf([200, 201])
        }
        
        // Verificar que el content-type indica JSON
        const contentType = response.headers['content-type'] || ''
        const isJsonContent = contentType.includes('application/json') || 
                             contentType.includes('text/json') ||
                             (typeof response.body === 'object' && response.body !== null)
        
        if (!isJsonContent && typeof response.body === 'string') {
          cy.log(`❌ ERROR: Content-Type es "${contentType}", no es JSON`)
          cy.log('=== Body recibido (primeros 500 caracteres) ===')
          cy.log(response.body.substring(0, 500))
          expect(contentType).to.include('application/json')
        }
        
        // Parsear el body
        let parsedBody = response.body
        if (typeof response.body === 'string') {
          try {
            parsedBody = JSON.parse(response.body)
          } catch (e) {
            cy.log('❌ ERROR: No se pudo parsear el body como JSON')
            cy.log(`Error de parsing: ${e.message}`)
            cy.log('=== Body recibido (primeros 500 caracteres) ===')
            cy.log(response.body.substring(0, 500))
            throw new Error(`La respuesta no es un JSON válido: ${e.message}`)
          }
        }
        
        // Verificar que es un objeto
        expect(parsedBody).to.be.an('object')
        cy.log('✓ La respuesta es un objeto JSON')
        
        // Verificar que tiene la propiedad "departments"
        expect(parsedBody).to.have.property('departments')
        cy.log('✓ La respuesta tiene la propiedad "departments"')
        
        // Verificar que "departments" es un array
        expect(parsedBody.departments).to.be.an('array')
        cy.log('✓ La propiedad "departments" es un array')
        
        // Verificar que el array tiene al menos un elemento
        expect(parsedBody.departments.length).to.be.greaterThan(0)
        cy.log(`✓ El array "departments" tiene ${parsedBody.departments.length} elemento(s)`)
      })
    })

    it('TC-API-ML-004: Manejar errores y casos edge', () => {
      // Probar con endpoint incorrecto para validar manejo de errores
      cy.request({
        method: 'GET',
        url: 'https://www.mercadolibre.com.ar/menu/departments-invalid',
        failOnStatusCode: false
      }).then((response) => {
        // El endpoint puede retornar 404 o redirigir
        expect(response.status).to.be.a('number')
        cy.log(`Status con endpoint inválido: ${response.status}`)
      })

      // Ahora probar el endpoint correcto
      cy.request({
        method: 'GET',
        url: apiUrl,
        failOnStatusCode: false,
        headers: getMercadoLibreHeaders()
      }).then((response) => {
        // Log detallado de la respuesta (especialmente si hay errores)
        logResponseDetails(response, 'TC-API-ML-004')
        
        expect(response.status).to.be.oneOf([200, 201])
        
        // Mostrar JSON completo de la respuesta
        cy.log('=== JSON Response Completo ===')
        if (typeof response.body === 'string') {
          try {
            const parsed = JSON.parse(response.body)
            cy.log(JSON.stringify(parsed, null, 2))
          } catch (e) {
            cy.log(response.body)
          }
        } else {
          cy.log(JSON.stringify(response.body, null, 2))
        }
        
        // Validar estructura del JSON: debe tener propiedad "departments"
        cy.log('=== Validación de Estructura JSON ===')
        
        // Primero verificar que el status code es exitoso
        if (![200, 201].includes(response.status)) {
          cy.log(`❌ ERROR: Status code ${response.status} recibido. Se esperaba 200 o 201.`)
          expect(response.status).to.be.oneOf([200, 201])
        }
        
        // Verificar que el content-type indica JSON
        const contentType = response.headers['content-type'] || ''
        const isJsonContent = contentType.includes('application/json') || 
                             contentType.includes('text/json') ||
                             (typeof response.body === 'object' && response.body !== null)
        
        if (!isJsonContent && typeof response.body === 'string') {
          cy.log(`❌ ERROR: Content-Type es "${contentType}", no es JSON`)
          cy.log('=== Body recibido (primeros 500 caracteres) ===')
          cy.log(response.body.substring(0, 500))
          expect(contentType).to.include('application/json')
        }
        
        // Parsear el body
        let parsedBody = response.body
        if (typeof response.body === 'string') {
          try {
            parsedBody = JSON.parse(response.body)
          } catch (e) {
            cy.log('❌ ERROR: No se pudo parsear el body como JSON')
            cy.log(`Error de parsing: ${e.message}`)
            cy.log('=== Body recibido (primeros 500 caracteres) ===')
            cy.log(response.body.substring(0, 500))
            throw new Error(`La respuesta no es un JSON válido: ${e.message}`)
          }
        }
        
        // Verificar que es un objeto
        expect(parsedBody).to.be.an('object')
        cy.log('✓ La respuesta es un objeto JSON')
        
        // Verificar que tiene la propiedad "departments"
        expect(parsedBody).to.have.property('departments')
        cy.log('✓ La respuesta tiene la propiedad "departments"')
        
        // Verificar que "departments" es un array
        expect(parsedBody.departments).to.be.an('array')
        cy.log('✓ La propiedad "departments" es un array')
        
        // Verificar que el array tiene al menos un elemento
        expect(parsedBody.departments.length).to.be.greaterThan(0)
        cy.log(`✓ El array "departments" tiene ${parsedBody.departments.length} elemento(s)`)
      })
    })

    it('TC-API-ML-005: Verificar consistencia del endpoint (múltiples intentos)', () => {
      // Realizar múltiples peticiones para verificar consistencia
      for (let i = 0; i < 3; i++) {
        cy.request({
          method: 'GET',
          url: apiUrl,
          failOnStatusCode: false,
          headers: getMercadoLibreHeaders()
        }).then((response) => {
          // Log detallado de la respuesta (especialmente si hay errores)
          logResponseDetails(response, `TC-API-ML-005 - Intento ${i + 1}`)
          
          expect(response.status).to.be.oneOf([200, 201])
          
          // Mostrar JSON completo de la respuesta
          cy.log(`=== JSON Response Completo - Intento ${i + 1} ===`)
          if (typeof response.body === 'string') {
            try {
              const parsed = JSON.parse(response.body)
              cy.log(JSON.stringify(parsed, null, 2))
            } catch (e) {
              cy.log(response.body)
            }
          } else {
            cy.log(JSON.stringify(response.body, null, 2))
          }
          
          // Validar estructura del JSON: debe tener propiedad "departments"
          cy.log(`=== Validación de Estructura JSON - Intento ${i + 1} ===`)
          
          // Primero verificar que el status code es exitoso
          if (![200, 201].includes(response.status)) {
            cy.log(`❌ ERROR: Status code ${response.status} recibido. Se esperaba 200 o 201.`)
            expect(response.status).to.be.oneOf([200, 201])
          }
          
          // Verificar que el content-type indica JSON
          const contentType = response.headers['content-type'] || ''
          const isJsonContent = contentType.includes('application/json') || 
                               contentType.includes('text/json') ||
                               (typeof response.body === 'object' && response.body !== null)
          
          if (!isJsonContent && typeof response.body === 'string') {
            cy.log(`❌ ERROR: Content-Type es "${contentType}", no es JSON`)
            cy.log('=== Body recibido (primeros 500 caracteres) ===')
            cy.log(response.body.substring(0, 500))
            expect(contentType).to.include('application/json')
          }
          
          // Parsear el body
          let parsedBody = response.body
          if (typeof response.body === 'string') {
            try {
              parsedBody = JSON.parse(response.body)
            } catch (e) {
              cy.log('❌ ERROR: No se pudo parsear el body como JSON')
              cy.log(`Error de parsing: ${e.message}`)
              cy.log('=== Body recibido (primeros 500 caracteres) ===')
              cy.log(response.body.substring(0, 500))
              throw new Error(`La respuesta no es un JSON válido: ${e.message}`)
            }
          }
          
          // Verificar que es un objeto
          expect(parsedBody).to.be.an('object')
          cy.log('✓ La respuesta es un objeto JSON')
          
          // Verificar que tiene la propiedad "departments"
          expect(parsedBody).to.have.property('departments')
          cy.log('✓ La respuesta tiene la propiedad "departments"')
          
          // Verificar que "departments" es un array
          expect(parsedBody.departments).to.be.an('array')
          cy.log('✓ La propiedad "departments" es un array')
          
          // Verificar que el array tiene al menos un elemento
          expect(parsedBody.departments.length).to.be.greaterThan(0)
          cy.log(`✓ El array "departments" tiene ${parsedBody.departments.length} elemento(s)`)
          cy.log(`✓ Intento ${i + 1}: Response contiene contenido esperado`)
        })
      }
    })
  })
})
