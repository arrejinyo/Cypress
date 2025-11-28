# Ejemplos de Tests de API - Respuesta a la Pregunta del Challenge

## Pregunta del Challenge
**"¿Cómo escribirías un test de API? Ejemplifique."**

---

## Respuesta: Cómo Escribir un Test de API

A continuación se presentan ejemplos prácticos y completos de cómo escribir tests de API usando Cypress.

---

## Ejemplo 1: Test de API Básico - GET Request

Este es el ejemplo más simple de un test de API que verifica que un endpoint responde correctamente:

```javascript
describe('API Tests - Ejemplo Básico', () => {
  it('TC-API-001: Verificar que el endpoint responde correctamente', () => {
    // ARRANGE: Preparar la URL del endpoint
    const apiUrl = 'https://www.mercadolibre.com.ar/menu/departments'
    
    // ACT: Realizar petición GET
    cy.request({
      method: 'GET',
      url: apiUrl
    }).then((response) => {
      // ASSERT: Validar la respuesta
      expect(response.status).to.eq(200)
      expect(response.body).to.not.be.null
    })
  })
})
```

**Explicación:**
- **ARRANGE**: Preparamos los datos necesarios (URL del endpoint)
- **ACT**: Realizamos la petición HTTP usando `cy.request()`
- **ASSERT**: Validamos que la respuesta sea la esperada (status 200, body no nulo)

---

## Ejemplo 2: Test de API Completo - Verificar Contenido Específico

Ejemplo real usado en el proyecto para verificar que la API de Mercado Libre contiene "departments":

```javascript
describe('API Tests - Mercado Libre', () => {
  const apiUrl = 'https://www.mercadolibre.com.ar/menu/departments'

  it('TC-API-ML-001: Verificar que la API contiene "departments"', () => {
    // ARRANGE: Preparar la petición
    cy.log('Realizando petición GET a la API de Mercado Libre')
    
    // ACT: Realizar petición GET al servicio web
    cy.request({
      method: 'GET',
      url: apiUrl,
      failOnStatusCode: false,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      }
    }).then((response) => {
      // ASSERT: Verificar que la respuesta es exitosa
      expect(response.status).to.be.oneOf([200, 201])
      cy.log(`Status Code: ${response.status}`)

      // Verificar que la respuesta contiene datos
      expect(response.body).to.not.be.null

      // Convertir la respuesta a string para buscar "departments"
      const responseBody = JSON.stringify(response.body).toLowerCase()
      
      // Verificar que contiene "departments" (case insensitive)
      expect(responseBody).to.include('departments')
      cy.log('✓ La respuesta contiene "departments"')

      // Verificar headers y tiempo de respuesta
      expect(response.headers).to.exist
      expect(response.duration).to.be.a('number')
      cy.log(`Tiempo de respuesta: ${response.duration}ms`)
    })
  })
})
```

**Características de este ejemplo:**
- ✅ Verifica status code
- ✅ Verifica que el body no esté vacío
- ✅ Busca contenido específico ("departments")
- ✅ Valida headers
- ✅ Mide tiempo de respuesta
- ✅ Incluye logs para debugging

---

## Ejemplo 3: Test de API con POST Request

Ejemplo de cómo hacer un test de API con método POST:

```javascript
describe('API Tests - Login', () => {
  it('TC-API-002: Login vía API', () => {
    // ARRANGE: Preparar datos de login
    const loginData = {
      username: 'standard_user',
      password: 'secret_sauce'
    }

    // ACT: Realizar petición POST
    cy.request({
      method: 'POST',
      url: 'https://www.saucedemo.com/',
      form: true,
      body: loginData
    }).then((response) => {
      // ASSERT: Validar respuesta
      expect(response.status).to.be.oneOf([200, 302, 303])
      
      // Verificar cookies si se establecieron
      cy.getCookie('session-id').should('exist')
    })
  })
})
```

---

## Ejemplo 4: Test de API con Validación de Estructura JSON

Ejemplo que valida la estructura completa de la respuesta:

```javascript
describe('API Tests - Estructura de Respuesta', () => {
  it('TC-API-003: Validar estructura de respuesta JSON', () => {
    cy.request('GET', 'https://api.ejemplo.com/products')
      .then((response) => {
        // Validar que es JSON
        expect(response.headers['content-type']).to.include('application/json')
        
        // Validar estructura
        expect(response.body).to.have.property('products')
        expect(response.body.products).to.be.an('array')
        expect(response.body.products.length).to.be.greaterThan(0)
        
        // Validar estructura de cada elemento
        response.body.products.forEach((product) => {
          expect(product).to.have.property('id')
          expect(product).to.have.property('name')
          expect(product).to.have.property('price')
        })
      })
  })
})
```

---

## Ejemplo 5: Test de API con Manejo de Errores

Ejemplo de cómo testear casos de error:

```javascript
describe('API Tests - Manejo de Errores', () => {
  it('TC-API-004: Validar manejo de errores 404', () => {
    cy.request({
      method: 'GET',
      url: 'https://api.ejemplo.com/nonexistent',
      failOnStatusCode: false // Importante: no fallar en errores
    }).then((response) => {
      // Validar que retorna 404
      expect(response.status).to.eq(404)
      expect(response.body).to.contain('Not Found')
    })
  })
})
```

---

## Ejemplo 6: Test de API con Headers Personalizados

Ejemplo de cómo enviar headers personalizados:

```javascript
describe('API Tests - Headers Personalizados', () => {
  it('TC-API-005: Request con headers custom', () => {
    cy.request({
      method: 'GET',
      url: 'https://api.ejemplo.com/data',
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer token123',
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.be.an('object')
    })
  })
})
```

---

## Ejemplo 7: Test de API con Validación de Performance

Ejemplo de cómo medir el tiempo de respuesta:

```javascript
describe('API Tests - Performance', () => {
  it('TC-API-006: Validar tiempo de respuesta', () => {
    const startTime = Date.now()
    
    cy.request('GET', 'https://api.ejemplo.com/data')
      .then(() => {
        const responseTime = Date.now() - startTime
        // Validar que la respuesta es rápida (< 3 segundos)
        expect(responseTime).to.be.lessThan(3000)
      })
  })
})
```

---

## Estructura Recomendada para un Test de API

```javascript
describe('API Tests - [Nombre del Endpoint]', () => {
  // 1. Definir constantes
  const apiUrl = 'https://api.ejemplo.com/endpoint'
  
  it('TC-API-XXX: [Descripción del test]', () => {
    // 2. ARRANGE: Preparar datos
    const requestData = { /* ... */ }
    
    // 3. ACT: Realizar petición
    cy.request({
      method: 'GET', // o POST, PUT, DELETE
      url: apiUrl,
      body: requestData, // si aplica
      headers: { /* ... */ }, // si aplica
      failOnStatusCode: false // para manejar errores
    }).then((response) => {
      // 4. ASSERT: Validar respuesta
      expect(response.status).to.eq(200)
      expect(response.body).to.not.be.null
      // ... más validaciones
    })
  })
})
```

---

## Pasos para Escribir un Test de API (Resumen)

1. **Identificar el endpoint** a probar
2. **Determinar el método HTTP** (GET, POST, PUT, DELETE)
3. **Preparar los datos** necesarios (si aplica)
4. **Escribir la petición** usando `cy.request()`
5. **Validar la respuesta** con assertions
6. **Agregar manejo de errores** si es necesario
7. **Ejecutar y verificar** que el test pasa

---

## Archivos con Ejemplos Completos

Todos estos ejemplos están implementados y funcionando en el proyecto:

1. **`cypress/e2e/api/api-examples.cy.js`**
   - Ejemplos variados de diferentes tipos de tests de API

2. **`cypress/e2e/api/mercadolibre-api.cy.js`**
   - Ejemplo real y completo con la API de Mercado Libre
   - Verifica que contiene "departments"
   - Incluye validaciones de estructura, performance y errores

---

## Ejecutar los Ejemplos

```bash
# Ejecutar todos los tests de API
npm run test:api

# Ejecutar solo el test de Mercado Libre
npm run test:mercadolibre

# Ejecutar un archivo específico
npx cypress run --spec "cypress/e2e/api/mercadolibre-api.cy.js"
```

---

**Versión**: 1.0  
**Última Actualización**: 2024
