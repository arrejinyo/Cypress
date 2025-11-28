# Test Plan - SauceDemo.com
## Funcionalidades: Inicio de Sesión y Carrito de Compras

---

## 1. Información General del Proyecto

| Campo                 |  Descripción                                                                  |
|-----------------------|-------------------------------------------------------------------------------|
| **Proyecto**          | SauceDemo E-Commerce Platform                                                 |
| **URL**               | https://www.saucedemo.com/                                                    |
| **Versión**           | 1.0.0                                                                         |
| **Fecha de Creación** | 2024                                                                          |
| **Autor**             | QA Automation Team                                                            |
| **Objetivo**          | Validar las funcionalidades críticas de Inicio de Sesión y Carrito de Compras |

---

## 2. Alcance del Test Plan

### 2.1 Funcionalidades en Alcance
- ✅ Inicio de Sesión (Login)
- ✅ Carrito de Compras

### 2.2 Funcionalidades Fuera de Alcance
- ❌ Checkout completo (solo navegación al checkout)
- ❌ Gestión de usuarios
- ❌ Funcionalidades administrativas
- ❌ Integración con sistemas externos

---

## 3. Objetivos de Prueba

1. Verificar que el sistema permite autenticación exitosa con credenciales válidas
2. Validar los mensajes de error para credenciales inválidas
3. Verificar la funcionalidad completa del carrito de compras
4. Validar la persistencia de datos del carrito durante la sesión
5. Asegurar la usabilidad y accesibilidad de los componentes

---

## 4. Estrategia de Pruebas

### 4.1 Tipos de Pruebas
- **Funcionales**: Validar comportamiento esperado
- **Negativas**: Validar manejo de errores
- **Usabilidad**: Validar experiencia del usuario
- **Regresión**: Validar que no se rompieron funcionalidades existentes

### 4.2 Niveles de Prueba
- **E2E (End-to-End)**: Flujos completos de usuario
- **Integración**: Interacción entre componentes
- **Unitarias**: Componentes individuales (si aplica)

---

## 5. Casos de Prueba Detallados

### 5.1 Funcionalidad: Inicio de Sesión

#### TC-LOGIN-001: Login Exitoso con Usuario Estándar
- **Prioridad**: Crítica
- **Tipo**: Funcional / Positiva
- **Pre-condiciones**: Navegador abierto, acceso a internet
- **Pasos**:
  1. Navegar a https://www.saucedemo.com/
  2. Verificar que los campos username y password estén visibles
  3. Ingresar username: "standard_user"
  4. Ingresar password: "secret_sauce"
  5. Hacer click en el botón "Login"
- **Resultado Esperado**: 
  - Usuario es redirigido a /inventory.html
  - Se muestra la página de productos
  - El título de la página es "Products"
- **Estado**: ✅ Implementado

#### TC-LOGIN-002: Login con Usuario Bloqueado
- **Prioridad**: Alta
- **Tipo**: Negativa
- **Pre-condiciones**: Navegador abierto, acceso a internet
- **Pasos**:
  1. Navegar a https://www.saucedemo.com/
  2. Ingresar username: "locked_out_user"
  3. Ingresar password: "secret_sauce"
  4. Hacer click en el botón "Login"
- **Resultado Esperado**: 
  - Se muestra mensaje de error: "Epic sadface: Sorry, this user has been locked out."
  - El usuario NO es redirigido a la página de productos
  - El mensaje de error puede ser cerrado
- **Estado**: ✅ Implementado

#### TC-LOGIN-003: Validación de Campo Username Requerido
- **Prioridad**: Alta
- **Tipo**: Validación / Negativa
- **Pre-condiciones**: Navegador abierto, acceso a internet
- **Pasos**:
  1. Navegar a https://www.saucedemo.com/
  2. Dejar el campo username vacío
  3. Ingresar password: "secret_sauce"
  4. Hacer click en el botón "Login"
- **Resultado Esperado**: 
  - Se muestra mensaje de error: "Epic sadface: Username is required"
  - El usuario NO es redirigido
- **Estado**: ✅ Implementado

#### TC-LOGIN-004: Validación de Campo Password Requerido
- **Prioridad**: Alta
- **Tipo**: Validación / Negativa
- **Pre-condiciones**: Navegador abierto, acceso a internet
- **Pasos**:
  1. Navegar a https://www.saucedemo.com/
  2. Ingresar username: "standard_user"
  3. Dejar el campo password vacío
  4. Hacer click en el botón "Login"
- **Resultado Esperado**: 
  - Se muestra mensaje de error: "Epic sadface: Password is required"
  - El usuario NO es redirigido
- **Estado**: ✅ Implementado

#### TC-LOGIN-005: Login con Credenciales Inválidas
- **Prioridad**: Media
- **Tipo**: Negativa
- **Pre-condiciones**: Navegador abierto, acceso a internet
- **Pasos**:
  1. Navegar a https://www.saucedemo.com/
  2. Ingresar username: "usuario_invalido"
  3. Ingresar password: "password_invalido"
  4. Hacer click en el botón "Login"
- **Resultado Esperado**: 
  - Se muestra mensaje de error: "Epic sadface: Username and password do not match any user in this service"
  - El usuario NO es redirigido
- **Estado**: ✅ Implementado

### 5.2 Funcionalidad: Carrito de Compras

#### TC-CART-001: Agregar un Producto al Carrito
- **Prioridad**: Crítica
- **Tipo**: Funcional / Positiva
- **Pre-condiciones**: Usuario logueado correctamente
- **Pasos**:
  1. Estar en la página de productos
  2. Localizar el producto "Sauce Labs Backpack"
  3. Hacer click en el botón "Add to cart"
  4. Verificar el badge del carrito
  5. Hacer click en el ícono del carrito
- **Resultado Esperado**: 
  - El botón cambia a "Remove"
  - El badge del carrito muestra "1"
  - Al entrar al carrito, el producto está presente
  - El producto muestra nombre, precio y cantidad
- **Estado**: ✅ Implementado

#### TC-CART-002: Agregar Múltiples Productos al Carrito
- **Prioridad**: Alta
- **Tipo**: Funcional / Positiva
- **Pre-condiciones**: Usuario logueado correctamente
- **Pasos**:
  1. Estar en la página de productos
  2. Agregar "Sauce Labs Backpack" al carrito
  3. Agregar "Sauce Labs Bike Light" al carrito
  4. Agregar "Sauce Labs Bolt T-Shirt" al carrito
  5. Verificar el badge del carrito
  6. Ir al carrito
- **Resultado Esperado**: 
  - El badge muestra "3"
  - Los tres productos están en el carrito
  - Cada producto muestra su información correcta
- **Estado**: ✅ Implementado

#### TC-CART-003: Remover Producto del Carrito desde Página de Productos
- **Prioridad**: Alta
- **Tipo**: Funcional / Positiva
- **Pre-condiciones**: Usuario logueado, producto agregado al carrito
- **Pasos**:
  1. Agregar un producto al carrito
  2. Verificar que el badge muestra "1"
  3. Hacer click en el botón "Remove"
  4. Verificar el estado del carrito
- **Resultado Esperado**: 
  - El botón vuelve a "Add to cart"
  - El badge del carrito desaparece
  - El producto ya no está en el carrito
- **Estado**: ✅ Implementado

#### TC-CART-004: Remover Producto del Carrito desde Página del Carrito
- **Prioridad**: Alta
- **Tipo**: Funcional / Positiva
- **Pre-condiciones**: Usuario logueado, productos en el carrito
- **Pasos**:
  1. Agregar múltiples productos al carrito
  2. Ir a la página del carrito
  3. Hacer click en "Remove" para uno de los productos
  4. Verificar que el producto fue removido
- **Resultado Esperado**: 
  - El producto desaparece del carrito
  - El badge se actualiza con la cantidad correcta
  - Los demás productos permanecen en el carrito
- **Estado**: ✅ Implementado

#### TC-CART-005: Continuar Comprando desde el Carrito
- **Prioridad**: Media
- **Tipo**: Funcional / Positiva
- **Pre-condiciones**: Usuario logueado, producto en el carrito
- **Pasos**:
  1. Agregar un producto al carrito
  2. Ir a la página del carrito
  3. Hacer click en "Continue Shopping"
  4. Verificar que se regresa a la página de productos
- **Resultado Esperado**: 
  - Se redirige a /inventory.html
  - El producto sigue en el carrito (badge visible)
  - Se puede seguir agregando productos
- **Estado**: ✅ Implementado

#### TC-CART-006: Verificar Información del Producto en el Carrito
- **Prioridad**: Media
- **Tipo**: Validación / Positiva
- **Pre-condiciones**: Usuario logueado, producto en el carrito
- **Pasos**:
  1. Agregar un producto al carrito
  2. Ir a la página del carrito
  3. Verificar la información mostrada
- **Resultado Esperado**: 
  - El producto muestra: nombre, precio, cantidad, imagen
  - El botón "Remove" está visible y habilitado
  - La información es correcta y consistente
- **Estado**: ✅ Implementado

---

## 6. Matriz de Cobertura

| Funcionalidad | Casos Positivos | Casos Negativos | Casos de Validación | Total |
|---------------|-----------------|-----------------|---------------------|-------|
| Login         |   1             |   3             |   2                 |  6    |
| Carrito       |   4             |   0             |   2                 |  6    |
| **TOTAL**     | **5**           | **3**           | **4**               |**12** |

---

## 7. Criterios de Aceptación

### 7.1 Login
- ✅ Usuarios válidos pueden iniciar sesión
- ✅ Usuarios bloqueados reciben mensaje apropiado
- ✅ Campos requeridos son validados
- ✅ Mensajes de error son claros y específicos

### 7.2 Carrito
- ✅ Productos se agregan correctamente
- ✅ Productos se remueven correctamente
- ✅ Badge muestra cantidad correcta
- ✅ Información de productos es precisa

---

## 8. Suites de Pruebas

### 8.1 Smoke Suite
**Objetivo**: Validar funcionalidades críticas en cada build

**Casos incluidos**:
- TC-LOGIN-001: Login exitoso con usuario estándar
- TC-CART-001: Agregar un producto al carrito

**Justificación**: Estas pruebas validan que los flujos principales funcionan correctamente y permiten detectar errores críticos rápidamente.

### 8.2 Regresión Suite
**Objetivo**: Validar que no se rompieron funcionalidades existentes

**Casos incluidos**: Todos los casos de prueba definidos en este test plan

**Justificación**: La suite de regresión incluye todos los escenarios posibles para asegurar cobertura completa y detectar cualquier regresión introducida en nuevas versiones.

---

## 9. Ambiente de Pruebas

| Ambiente   | URL                        | Propósito           |
|------------|----------------------------|-----------          |
| Desarrollo | https://www.saucedemo.com/ | Pruebas funcionales |
| Producción | https://www.saucedemo.com/ | Validación final    |

---

## 10. Herramientas y Tecnologías

- **Framework**: Cypress 13.7.0
- **Lenguaje**: JavaScript
- **Patrón**: Page Object Model
- **Reportes**: Mochawesome
- **CI/CD**: Compatible con Jenkins, GitHub Actions, etc.

---

## 11. Métricas y Reporting

- **Cobertura de Pruebas**: 100% de las funcionalidades en alcance
- **Tasa de Éxito**: Objetivo > 95%
- **Tiempo de Ejecución**: 
  - Smoke: ~2 minutos
  - Regresión: ~10 minutos

---

## 12. Riesgos y Mitigaciones

| Riesgo              | Impacto | Probabilidad | Mitigación                     |
|---------------------|---------|--------------|--------------------------------|
| Cambios en la UI    | Alto    | Media        | Usar selectores data-test      |
| Cambios en API      | Medio   | Baja         | Mockear endpoints críticos     |
| Tiempo de respuesta | Medio   | Baja         | Configurar timeouts apropiados |

---

## 13. Aprobaciones

| Rol           | Nombre | Fecha | Firma |
|---------------|--------|-------|-------|
| QA Lead       |   -    |   -   |   -   |
| Product Owner |   -    |   -   |   -   |
| Tech Lead     |   -    |   -   |   -   |

---

**Versión**: 1.0  
**Última Actualización**: 2024

