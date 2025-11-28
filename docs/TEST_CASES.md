# Casos de Prueba Detallados - SauceDemo.com

## Sección 1: Inicio de Sesión

---

### Caso de Prueba 1: Login Exitoso con Credenciales Válidas

**ID**: TC-LOGIN-001  
**Título**: Verificar login exitoso con usuario estándar  
**Prioridad**: Crítica  
**Tipo**: Funcional / Positiva  
**Suite**: Smoke, Regresión

#### Objetivo
Validar que un usuario con credenciales válidas puede iniciar sesión correctamente y acceder a la página de productos.

#### Pre-condiciones
1. Navegador web abierto
2. Conexión a internet estable
3. Acceso a la URL: https://www.saucedemo.com/

#### Datos de Prueba
- **Username**: standard_user
- **Password**: secret_sauce

#### Pasos de Ejecución
1. Navegar a la página de inicio de sesión: https://www.saucedemo.com/
2. Verificar que la página carga correctamente
3. Localizar el campo "Username"
4. Ingresar el valor "standard_user" en el campo Username
5. Localizar el campo "Password"
6. Ingresar el valor "secret_sauce" en el campo Password
7. Localizar el botón "Login"
8. Hacer click en el botón "Login"
9. Esperar a que la página cargue

#### Resultado Esperado
- ✅ La URL cambia a: https://www.saucedemo.com/inventory.html
- ✅ Se muestra la página de productos
- ✅ El título de la página es "Products"
- ✅ Los productos están visibles
- ✅ El badge del carrito está presente (aunque vacío)

#### Resultado Actual
[Pendiente de ejecución]

#### Evidencias
- Screenshot de la página de login
- Screenshot de la página de productos después del login

---

### Caso de Prueba 2: Login con Usuario Bloqueado

**ID**: TC-LOGIN-003  
**Título**: Verificar que un usuario bloqueado no puede iniciar sesión  
**Prioridad**: Alta  
**Tipo**: Negativa  
**Suite**: Regresión

#### Objetivo
Validar que el sistema impide el acceso a usuarios bloqueados y muestra un mensaje de error apropiado.

#### Pre-condiciones
1. Navegador web abierto
2. Conexión a internet estable
3. Acceso a la URL: https://www.saucedemo.com/

#### Datos de Prueba
- **Username**: locked_out_user
- **Password**: secret_sauce

#### Pasos de Ejecución
1. Navegar a la página de inicio de sesión: https://www.saucedemo.com/
2. Localizar el campo "Username"
3. Ingresar el valor "locked_out_user" en el campo Username
4. Localizar el campo "Password"
5. Ingresar el valor "secret_sauce" en el campo Password
6. Localizar el botón "Login"
7. Hacer click en el botón "Login"
8. Observar el mensaje de error

#### Resultado Esperado
- ✅ NO se redirige a la página de productos
- ✅ Se muestra un mensaje de error visible
- ✅ El mensaje de error contiene el texto: "Epic sadface: Sorry, this user has been locked out."
- ✅ El mensaje de error tiene un botón para cerrarlo (X)
- ✅ La URL permanece en: https://www.saucedemo.com/
- ✅ Los campos de login siguen visibles

#### Resultado Actual
[Pendiente de ejecución]

#### Evidencias
- Screenshot del mensaje de error
- Video del comportamiento

---

### Caso de Prueba 3: Validación de Campos Obligatorios - Username Vacío

**ID**: TC-LOGIN-005  
**Título**: Verificar validación cuando el campo Username está vacío  
**Prioridad**: Alta  
**Tipo**: Validación / Negativa  
**Suite**: Regresión

#### Objetivo
Validar que el sistema requiere que el campo Username esté completo antes de permitir el login.

#### Pre-condiciones
1. Navegador web abierto
2. Conexión a internet estable
3. Acceso a la URL: https://www.saucedemo.com/

#### Datos de Prueba
- **Username**: [vacío]
- **Password**: secret_sauce

#### Pasos de Ejecución
1. Navegar a la página de inicio de sesión: https://www.saucedemo.com/
2. Localizar el campo "Username"
3. Dejar el campo "Username" vacío (no ingresar ningún valor)
4. Localizar el campo "Password"
5. Ingresar el valor "secret_sauce" en el campo Password
6. Localizar el botón "Login"
7. Hacer click en el botón "Login"
8. Observar el comportamiento del sistema

#### Resultado Esperado
- ✅ NO se redirige a la página de productos
- ✅ Se muestra un mensaje de error visible
- ✅ El mensaje de error contiene el texto: "Epic sadface: Username is required"
- ✅ El mensaje de error tiene un botón para cerrarlo (X)
- ✅ La URL permanece en: https://www.saucedemo.com/
- ✅ Los campos de login siguen visibles y editables

#### Resultado Actual
[Pendiente de ejecución]

#### Evidencias
- Screenshot del mensaje de error
- Screenshot del estado de los campos

---

## Sección 2: Carrito de Compras

---

### Caso de Prueba 1: Agregar un Producto al Carrito

**ID**: TC-CART-001  
**Título**: Verificar que se puede agregar un producto al carrito de compras  
**Prioridad**: Crítica  
**Tipo**: Funcional / Positiva  
**Suite**: Smoke, Regresión

#### Objetivo
Validar que un usuario logueado puede agregar productos al carrito y verificar que el producto se agregó correctamente.

#### Pre-condiciones
1. Usuario debe estar logueado exitosamente
2. Estar en la página de productos (/inventory.html)
3. El carrito debe estar vacío inicialmente

#### Datos de Prueba
- **Producto**: Sauce Labs Backpack
- **Usuario**: standard_user / secret_sauce

#### Pasos de Ejecución
1. Completar login exitoso con usuario estándar
2. Verificar que se está en la página de productos
3. Localizar el producto "Sauce Labs Backpack"
4. Verificar que el botón "Add to cart" está visible
5. Hacer click en el botón "Add to cart" del producto
6. Verificar que el botón cambió a "Remove"
7. Verificar el badge del carrito en el ícono del carrito
8. Hacer click en el ícono del carrito de compras
9. Verificar que se navega a la página del carrito
10. Verificar que el producto está presente en el carrito

#### Resultado Esperado
- ✅ El botón "Add to cart" cambia a "Remove"
- ✅ El badge del carrito aparece mostrando el número "1"
- ✅ Al hacer click en el carrito, se navega a /cart.html
- ✅ El producto "Sauce Labs Backpack" está visible en el carrito
- ✅ El producto muestra su nombre correcto
- ✅ El producto muestra su precio
- ✅ El producto muestra cantidad "1"
- ✅ El botón "Remove" está presente para el producto

#### Resultado Actual
[Pendiente de ejecución]

#### Evidencias
- Screenshot de la página de productos con el producto agregado
- Screenshot del badge del carrito
- Screenshot de la página del carrito con el producto

---

### Caso de Prueba 2: Agregar Múltiples Productos al Carrito

**ID**: TC-CART-002  
**Título**: Verificar que se pueden agregar múltiples productos al carrito  
**Prioridad**: Alta  
**Tipo**: Funcional / Positiva  
**Suite**: Regresión

#### Objetivo
Validar que un usuario puede agregar múltiples productos diferentes al carrito y que todos se muestran correctamente.

#### Pre-condiciones
1. Usuario debe estar logueado exitosamente
2. Estar en la página de productos (/inventory.html)
3. El carrito debe estar vacío inicialmente

#### Datos de Prueba
- **Producto 1**: Sauce Labs Backpack
- **Producto 2**: Sauce Labs Bike Light
- **Producto 3**: Sauce Labs Bolt T-Shirt
- **Usuario**: standard_user / secret_sauce

#### Pasos de Ejecución
1. Completar login exitoso con usuario estándar
2. Verificar que se está en la página de productos
3. Localizar el producto "Sauce Labs Backpack"
4. Hacer click en "Add to cart" para "Sauce Labs Backpack"
5. Verificar que el badge del carrito muestra "1"
6. Localizar el producto "Sauce Labs Bike Light"
7. Hacer click en "Add to cart" para "Sauce Labs Bike Light"
8. Verificar que el badge del carrito muestra "2"
9. Localizar el producto "Sauce Labs Bolt T-Shirt"
10. Hacer click en "Add to cart" para "Sauce Labs Bolt T-Shirt"
11. Verificar que el badge del carrito muestra "3"
12. Hacer click en el ícono del carrito de compras
13. Verificar la página del carrito

#### Resultado Esperado
- ✅ El badge del carrito se actualiza correctamente: 1, 2, 3
- ✅ Todos los botones de los productos agregados cambian a "Remove"
- ✅ En la página del carrito, los tres productos están presentes
- ✅ Cada producto muestra su información correcta (nombre, precio, cantidad)
- ✅ El total de items en el carrito es 3
- ✅ Los productos se muestran en orden de agregado

#### Resultado Actual
[Pendiente de ejecución]

#### Evidencias
- Screenshot del badge con cantidad 3
- Screenshot de la página del carrito con los 3 productos

---

### Caso de Prueba 3: Remover Producto del Carrito

**ID**: TC-CART-004  
**Título**: Verificar que se puede remover un producto del carrito  
**Prioridad**: Alta  
**Tipo**: Funcional / Positiva  
**Suite**: Regresión

#### Objetivo
Validar que un usuario puede remover productos del carrito y que el carrito se actualiza correctamente.

#### Pre-condiciones
1. Usuario debe estar logueado exitosamente
2. El carrito debe contener al menos 2 productos

#### Datos de Prueba
- **Productos iniciales**: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt
- **Producto a remover**: Sauce Labs Backpack
- **Usuario**: standard_user / secret_sauce

#### Pasos de Ejecución
1. Completar login exitoso con usuario estándar
2. Agregar "Sauce Labs Backpack" al carrito
3. Agregar "Sauce Labs Bike Light" al carrito
4. Agregar "Sauce Labs Bolt T-Shirt" al carrito
5. Verificar que el badge muestra "3"
6. Hacer click en el ícono del carrito de compras
7. Verificar que se está en la página del carrito
8. Verificar que los 3 productos están presentes
9. Localizar el producto "Sauce Labs Backpack" en el carrito
10. Hacer click en el botón "Remove" del producto "Sauce Labs Backpack"
11. Verificar que el producto desaparece del carrito
12. Verificar el badge del carrito
13. Verificar que los otros productos siguen presentes

#### Resultado Esperado
- ✅ El producto "Sauce Labs Backpack" desaparece del carrito inmediatamente
- ✅ El badge del carrito se actualiza a "2"
- ✅ Los productos "Sauce Labs Bike Light" y "Sauce Labs Bolt T-Shirt" permanecen en el carrito
- ✅ La información de los productos restantes es correcta
- ✅ Si se regresa a la página de productos, el botón de "Sauce Labs Backpack" vuelve a "Add to cart"

#### Resultado Actual
[Pendiente de ejecución]

#### Evidencias
- Screenshot del carrito antes de remover
- Screenshot del carrito después de remover
- Screenshot del badge actualizado

---

## Matriz de Trazabilidad

| Caso de Prueba | Requisito     | Prioridad | Suite            | Estado |
|----------------|---------------|-----------|------------------|--------|
| TC-LOGIN-001   | REQ-LOGIN-001 | Crítica   | Smoke, Regresión |   ✅  |
| TC-LOGIN-003   | REQ-LOGIN-002 | Alta      | Regresión        |   ✅  |
| TC-LOGIN-005   | REQ-LOGIN-003 | Alta      | Regresión        |   ✅  |
| TC-CART-001    | REQ-CART-001  | Crítica   | Smoke, Regresión |   ✅  |
| TC-CART-002    | REQ-CART-002  | Alta      | Regresión        |   ✅  |
| TC-CART-004    | REQ-CART-003  | Alta      | Regresión        |   ✅  |

---

**Versión**: 1.0  
**Última Actualización**: 2024

