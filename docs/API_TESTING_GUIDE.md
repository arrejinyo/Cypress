# Guía de Pruebas de API - SauceDemo

## Índice
1. [Introducción](#introducción)
2. [Pasos para Realizar Pruebas de API](#pasos-para-realizar-pruebas-de-api)
3. [Cómo Escribir un Test de API](#cómo-escribir-un-test-de-api)
4. [Ejemplos Prácticos](#ejemplos-prácticos)
5. [Mejores Prácticas](#mejores-prácticas)

---

## Introducción

Las pruebas de API permiten validar la comunicación entre diferentes componentes del sistema sin necesidad de interactuar con la interfaz gráfica. En Cypress, podemos realizar pruebas de API usando el comando `cy.request()` y las funcionalidades de interceptación.

### Ventajas de las Pruebas de API
- ✅ Más rápidas que las pruebas E2E
- ✅ Más estables (no dependen de la UI)
- ✅ Permiten validar lógica de negocio directamente
- ✅ Útiles para integración y contratos de API

---

## Pasos para Realizar Pruebas de API

### Paso 1: Definición del Alcance

**¿Qué vamos a probar?**
1. Identificar los endpoints disponibles
2. Determinar los métodos HTTP soportados (GET, POST, PUT, DELETE, etc.)
3. Definir los casos de prueba basados en los requisitos
4. Identificar datos de prueba necesarios

**Ejemplo para SauceDemo:**
- Endpoint principal: `https://www.saucedemo.com/`
- Endpoints potenciales:
  - Login endpoint (implícito en el formulario)
  - Productos endpoint (si existe API)
  - Carrito endpoint (si existe API)

### Paso 2: Análisis de la API

**Herramientas útiles:**
- Developer Tools del navegador (Network tab)
- Postman/Insomnia para explorar endpoints
- Documentación de la API (si está disponible)
- Interceptación de requests en Cypress

**Pasos:**
1. Abrir Developer Tools (F12)
2. Ir a la pestaña "Network"
3. Realizar acciones en la aplicación web
4. Observar las peticiones HTTP generadas
5. Documentar:
   - URLs de los endpoints
   - Métodos HTTP
   - Headers requeridos
   - Estructura del body
   - Códigos de respuesta

### Paso 3: Diseño de Casos de Prueba

**Tipos de casos:**
- **Casos Positivos**: Validar comportamiento esperado con datos válidos
- **Casos Negativos**: Validar manejo de errores con datos inválidos
- **Validaciones**: Verificar estructura de respuesta, headers, status codes
- **Performance**: Validar tiempos de respuesta

**Estructura del caso de prueba:**
```
TC-API-XXX: [Descripción]
- Objetivo
- Pre-condiciones
- Datos de prueba
- Pasos
- Resultado esperado
```

### Paso 4: Preparación del Ambiente

**Configuración en Cypress:**

1. **Configurar baseUrl en cypress.config.js:**
```javascript
module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    // ...
  }
})
```

2. **Crear archivos de configuración:**
   - `cypress/fixtures/api-responses.json` - Respuestas mock
   - `cypress/config/properties.*.json` - URLs y configuraciones

3. **Configurar variables de entorno:**
```javascript
env: {
  apiUrl: 'https://www.saucedemo.com/api',
  apiTimeout: 10000
}
```

### Paso 5: Implementación de las Pruebas

Ver sección "Cómo Escribir un Test de API"

### Paso 6: Ejecución

**Ejecutar pruebas de API:**
```bash
# Ejecutar todas las pruebas de API
npm run test:api

# Ejecutar una prueba específica
npx cypress run --spec "cypress/e2e/api/**/*.cy.js"

# Modo interactivo
npx cypress open
# Seleccionar spec de API
```

### Paso 7: Análisis de Resultados

**Revisar:**
- ✅ Reportes generados (Mochawesome)
- ✅ Screenshots de errores
- ✅ Logs de consola
- ✅ Tiempos de ejecución

---

## Cómo Escribir un Test de API

### Estructura Básica

```javascript
describe('API Tests - Endpoint Name', () => {
  const baseUrl = Cypress.config('baseUrl')
  
  it('TC-API-XXX: Descripción del test', () => {
    // Arrange: Preparar datos
    const requestData = {
      username: 'standard_user',
      password: 'secret_sauce'
    }
    
    // Act: Realizar la petición
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/login`,
      body: requestData
    }).then((response) => {
      // Assert: Validar la respuesta
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('token')
    })
  })
})
```

### Ejemplo 1: GET Request Simple

```javascript
it('TC-API-001: Verificar que el sitio responde correctamente', () => {
  cy.request({
    method: 'GET',
    url: 'https://www.saucedemo.com',
    failOnStatusCode: false
  }).then((response) => {
    // Validar código de estado
    expect(response.status).to.eq(200)
    
    // Validar headers
    expect(response.headers['content-type']).to.include('text/html')
    
    // Validar contenido
    expect(response.body).to.contain('Sauce Labs')
  })
})
```

**Explicación:**
- `cy.request()`: Realiza una petición HTTP
- `method: 'GET'`: Método HTTP a usar
- `url`: URL del endpoint
- `failOnStatusCode: false`: No fallar si el status no es 2xx
- `.then()`: Manejar la respuesta
- `response.status`: Código HTTP de respuesta
- `response.body`: Cuerpo de la respuesta
- `response.headers`: Headers de la respuesta

### Ejemplo 2: POST Request con Body

```javascript
it('TC-API-002: Login vía API', () => {
  const loginData = {
    username: 'standard_user',
    password: 'secret_sauce'
  }

  cy.request({
    method: 'POST',
    url: 'https://www.saucedemo.com/',
    form: true,
    body: loginData
  }).then((response) => {
    expect(response.status).to.be.oneOf([200, 302, 303])
    
    // Verificar cookies si se establecieron
    cy.getCookie('session-id').should('exist')
  })
})
```

**Explicación:**
- `form: true`: Enviar datos como formulario
- `body`: Datos a enviar en el body
- Validación de múltiples códigos con `oneOf()`

### Ejemplo 3: Request con Headers Personalizados

```javascript
it('TC-API-003: Request con headers custom', () => {
  cy.request({
    method: 'GET',
    url: 'https://www.saucedemo.com/api/products',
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
```

### Ejemplo 4: Validación de Estructura JSON

```javascript
it('TC-API-004: Validar estructura de respuesta JSON', () => {
  cy.request('GET', 'https://www.saucedemo.com/api/products')
    .then((response) => {
      // Validar que es JSON
      expect(response.headers['content-type']).to.include('application/json')
      
      // Validar estructura
      expect(response.body).to.have.property('products')
      expect(response.body.products).to.be.an('array')
      expect(response.body.products.length).to.be.greaterThan(0)
      
      // Validar estructura de cada producto
      response.body.products.forEach((product) => {
        expect(product).to.have.property('id')
        expect(product).to.have.property('name')
        expect(product).to.have.property('price')
      })
    })
})
```

### Ejemplo 5: Manejo de Errores

```javascript
it('TC-API-005: Validar manejo de errores 404', () => {
  cy.request({
    method: 'GET',
    url: 'https://www.saucedemo.com/api/nonexistent',
    failOnStatusCode: false // Importante para no fallar en errores
  }).then((response) => {
    expect(response.status).to.eq(404)
    expect(response.body).to.contain('Not Found')
  })
})
```

### Ejemplo 6: Interceptar y Mockear

```javascript
it('TC-API-006: Mockear respuesta de API', () => {
  // Configurar interceptor
  cy.intercept('GET', '**/api/products', {
    statusCode: 200,
    body: {
      products: [
        { id: 1, name: 'Mocked Product', price: 9.99 }
      ]
    }
  }).as('getProducts')

  // Visitar página que hace la petición
  cy.visit('/')
  
  // Esperar a que se haga la petición
  cy.wait('@getProducts')
  
  // Validar que se usó el mock
  cy.get('@getProducts').then((interception) => {
    expect(interception.response.statusCode).to.eq(200)
    expect(interception.response.body.products).to.have.length(1)
  })
})
```

**Explicación:**
- `cy.intercept()`: Intercepta peticiones HTTP
- `.as('alias')`: Asigna un alias para referenciar después
- `cy.wait('@alias')`: Espera a que se complete la petición
- Útil para mockear respuestas o validar que se hacen peticiones

### Ejemplo 7: Validación de Performance

```javascript
it('TC-API-007: Validar tiempo de respuesta', () => {
  const startTime = Date.now()
  
  cy.request('GET', 'https://www.saucedemo.com')
    .then(() => {
      const responseTime = Date.now() - startTime
      expect(responseTime).to.be.lessThan(3000) // Menos de 3 segundos
    })
})
```

---

## Ejemplos Prácticos

### Ejemplo Completo: Suite de Pruebas de API

Ver archivo: `cypress/e2e/api/api-examples.cy.js`

Este archivo contiene ejemplos completos de:
- GET requests
- POST requests
- Validación de headers
- Validación de cookies
- Manejo de errores
- Interceptación y mockeo
- Validación de performance

---

## Mejores Prácticas

### 1. Organización del Código

```
cypress/
  ├── e2e/
  │   └── api/
  │       ├── auth-api.cy.js
  │       ├── products-api.cy.js
  │       └── cart-api.cy.js
  ├── fixtures/
  │   └── api-responses.json
  └── support/
      └── api-helpers.js
```

### 2. Uso de Fixtures para Datos

```javascript
// cypress/fixtures/api-data.json
{
  "validUser": {
    "username": "standard_user",
    "password": "secret_sauce"
  }
}

// En el test
cy.fixture('api-data').then((data) => {
  cy.request({
    method: 'POST',
    url: '/api/login',
    body: data.validUser
  })
})
```

### 3. Comandos Personalizados

```javascript
// cypress/support/commands.js
Cypress.Commands.add('apiLogin', (username, password) => {
  return cy.request({
    method: 'POST',
    url: '/api/login',
    body: { username, password }
  })
})

// En el test
cy.apiLogin('standard_user', 'secret_sauce')
  .then((response) => {
    expect(response.status).to.eq(200)
  })
```

### 4. Manejo de Timeouts

```javascript
cy.request({
  method: 'GET',
  url: '/api/products',
  timeout: 15000 // 15 segundos
})
```

### 5. Validaciones Robustas

```javascript
// Validar múltiples aspectos de la respuesta
.then((response) => {
  // Status code
  expect(response.status).to.eq(200)
  
  // Headers
  expect(response.headers['content-type']).to.include('application/json')
  
  // Body structure
  expect(response.body).to.have.property('data')
  
  // Body content
  expect(response.body.data).to.be.an('array')
})
```

### 6. Cleanup y Estado

```javascript
describe('API Tests', () => {
  before(() => {
    // Setup inicial si es necesario
  })

  after(() => {
    // Cleanup si es necesario
  })

  beforeEach(() => {
    // Preparación antes de cada test
  })

  afterEach(() => {
    // Limpieza después de cada test
  })
})
```

---

## Recursos Adicionales

- [Cypress API Documentation](https://docs.cypress.io/api/commands/request)
- [Cypress Intercept Documentation](https://docs.cypress.io/api/commands/intercept)
- [REST API Testing Best Practices](https://restfulapi.net/)

---

**Versión**: 1.0  
**Última Actualización**: 2024

