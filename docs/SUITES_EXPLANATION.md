# Explicación de Suites: Smoke vs Regresión

## Resumen Ejecutivo

Este documento explica la diferenciación entre las suites de **Smoke** y **Regresión**, su propósito, alcance, y justificación para el proyecto SauceDemo.

---

## 1. Suite de Smoke

### 1.1 Definición
La suite de **Smoke Testing** (también conocida como "Build Verification Testing") consiste en un conjunto mínimo de pruebas que verifican que las funcionalidades críticas del sistema funcionan correctamente después de un nuevo build o deploy.

### 1.2 Objetivo
Validar rápidamente que el sistema no se rompió después de un cambio, permitiendo detectar errores críticos en las primeras etapas del proceso de desarrollo.

### 1.3 Características
- ⚡ **Rápida**: Se ejecuta en menos de 2 minutos
- 🎯 **Crítica**: Solo incluye flujos esenciales
- 🚦 **Go/No-Go**: Determina si se puede proceder con más testing
- 🔄 **Frecuente**: Se ejecuta en cada build/deploy

### 1.4 Casos Incluidos en Smoke Suite

#### Login
- **TC-LOGIN-001**: Login exitoso con usuario estándar
  - **Justificación**: Valida el flujo principal de autenticación, sin el cual el usuario no puede acceder al sistema.

#### Carrito
- **TC-CART-001**: Agregar un producto al carrito y verificar que aparece
  - **Justificación**: Valida la funcionalidad básica del carrito, que es esencial para cualquier e-commerce.

### 1.5 Criterios de Selección
Para incluir un caso de prueba en la suite de Smoke, debe cumplir:
1. ✅ Ser parte de un flujo crítico del negocio
2. ✅ Validar funcionalidad esencial (sin la cual el sistema no funciona)
3. ✅ Ejecutarse rápidamente (< 30 segundos por caso)
4. ✅ Tener alta estabilidad (bajo índice de falsos positivos)
5. ✅ Cubrir el happy path (caso positivo principal)

### 1.6 Ejecución
```bash
# Ejecutar suite de Smoke
npm run test:smoke

# O directamente
cypress run --env suite=smoke
```

**Tiempo estimado**: ~2 minutos  
**Frecuencia recomendada**: Cada build/deploy

---

## 2. Suite de Regresión

### 2.1 Definición
La suite de **Regression Testing** consiste en un conjunto exhaustivo de pruebas que verifican que las funcionalidades existentes no se rompieron después de cambios en el código o nuevas implementaciones.

### 2.2 Objetivo
Asegurar que todos los escenarios de prueba, tanto positivos como negativos, funcionan correctamente y detectar cualquier regresión introducida en el sistema.

### 2.3 Características
- 📊 **Exhaustiva**: Cubre todos los casos de prueba definidos
- 🔍 **Completa**: Incluye casos positivos, negativos y de validación
- ⏱️ **Más lenta**: Se ejecuta en ~10-15 minutos
- 🎯 **Cobertura amplia**: Valida edge cases y escenarios alternativos

### 2.4 Casos Incluidos en Regresión Suite

#### Login (Todos los casos)
- TC-LOGIN-001: Login exitoso con usuario estándar
- TC-LOGIN-002: Verificar que los campos están habilitados
- TC-LOGIN-003: Login con usuario bloqueado
- TC-LOGIN-004: Verificar persistencia del mensaje de error
- TC-LOGIN-005: Intentar login sin ingresar username
- TC-LOGIN-006: Intentar login sin ingresar password
- TC-LOGIN-007: Intentar login con campos vacíos
- TC-LOGIN-008: Login con credenciales inválidas
- TC-LOGIN-009: Login con usuario problem_user
- TC-LOGIN-010: Login con usuario performance_glitch_user
- TC-LOGIN-011: Verificar que el password se oculta
- TC-LOGIN-012: Verificar funcionalidad de limpiar campos

#### Carrito (Todos los casos)
- TC-CART-001: Agregar un producto al carrito
- TC-CART-002: Agregar múltiples productos al carrito
- TC-CART-003: Verificar cambio de botón "Add to cart" a "Remove"
- TC-CART-004: Remover producto desde página de productos
- TC-CART-005: Remover producto desde página del carrito
- TC-CART-006: Remover todos los productos del carrito
- TC-CART-007: Navegar al carrito y verificar productos
- TC-CART-008: Continuar comprando desde el carrito
- TC-CART-009: Verificar información del producto en el carrito
- TC-CART-010: Verificar que el badge se actualiza correctamente
- TC-CART-011: Agregar el mismo producto múltiples veces
- TC-CART-012: Verificar funcionalidad del botón Checkout
- TC-CART-013: Verificar carrito vacío después de logout y login

### 2.5 Criterios de Inclusión
Incluye todos los casos de prueba que:
1. ✅ Validan funcionalidad existente
2. ✅ Cubren escenarios positivos y negativos
3. ✅ Incluyen validaciones de edge cases
4. ✅ Verifican mensajes de error
5. ✅ Validan comportamiento en diferentes condiciones

### 2.6 Ejecución
```bash
# Ejecutar suite de Regresión
npm run test:regression

# O directamente
cypress run --env suite=regression
```

**Tiempo estimado**: ~10-15 minutos  
**Frecuencia recomendada**: Antes de releases, en cada PR importante

---

## 3. Comparación: Smoke vs Regresión

| Aspecto | Smoke | Regresión |
|---------|-------|-----------|
| **Propósito** | Validación rápida de funcionalidad crítica | Validación exhaustiva de todas las funcionalidades |
| **Alcance** | Limitado (happy paths críticos) | Completo (todos los escenarios) |
| **Tiempo de Ejecución** | ~2 minutos | ~10-15 minutos |
| **Casos de Prueba** | 2 casos (TC-LOGIN-001, TC-CART-001) | 25+ casos (todos los definidos) |
| **Frecuencia** | Cada build/deploy | Antes de releases, PRs importantes |
| **Objetivo** | Go/No-Go para continuar | Asegurar calidad completa |
| **Tipos de Casos** | Solo positivos críticos | Positivos, negativos, validaciones |
| **Prioridad** | Alta (debe pasar siempre) | Alta (debe pasar antes de release) |

---

## 4. Justificación de la Selección

### 4.1 Suite de Smoke - Justificación

#### TC-LOGIN-001: Login Exitoso
**¿Por qué es crítico?**
- Sin autenticación funcional, el usuario no puede acceder al sistema
- Es el punto de entrada principal de la aplicación
- Si falla, ninguna otra funcionalidad puede ser probada
- Detecta errores críticos de configuración o despliegue

**¿Por qué no incluir más casos de login?**
- Los casos negativos (usuarios bloqueados, campos vacíos) son importantes pero no bloquean el flujo principal
- El caso positivo es suficiente para validar que el sistema está operativo

#### TC-CART-001: Agregar Producto al Carrito
**¿Por qué es crítico?**
- El carrito es funcionalidad core de cualquier e-commerce
- Es el siguiente paso lógico después del login
- Si falla, la funcionalidad principal de compra está rota
- Valida integración básica entre componentes

**¿Por qué no incluir más casos de carrito?**
- Los casos adicionales (múltiples productos, remover, etc.) validan funcionalidad extendida pero no crítica para un smoke test
- Un producto agregado correctamente indica que el sistema básico funciona

### 4.2 Suite de Regresión - Justificación

**¿Por qué incluir todos los casos?**
1. **Cobertura Completa**: Asegura que todos los escenarios definidos funcionan
2. **Detección de Regresiones**: Cualquier cambio que rompa funcionalidad existente será detectado
3. **Validación de Edge Cases**: Incluye casos límite que pueden no probarse manualmente
4. **Confianza en Releases**: Antes de un release, se necesita confianza total en la calidad

**Categorías incluidas:**
- ✅ Happy paths (flujos exitosos)
- ✅ Negative testing (validación de errores)
- ✅ Edge cases (comportamiento en límites)
- ✅ Validaciones (campos requeridos, formatos)
- ✅ Integración (flujos completos)

---

## 5. Estrategia de Ejecución Recomendada

### 5.1 En Desarrollo Continuo
```
Cada commit/branch
  ↓
  Smoke Suite (2 min)
  ↓
  ¿Pasa? → Continuar desarrollo
  ¿Falla? → Revisar y corregir
```

### 5.2 Antes de Pull Request
```
PR abierto
  ↓
  Smoke Suite (2 min)
  ↓
  Regresión Suite (10-15 min)
  ↓
  ¿Pasan ambas? → Aprobar PR
  ¿Alguna falla? → Solicitar correcciones
```

### 5.3 Antes de Release
```
Pre-release
  ↓
  Smoke Suite (2 min)
  ↓
  Regresión Suite completa (10-15 min)
  ↓
  Pruebas de API (5 min)
  ↓
  Pruebas manuales adicionales (si es necesario)
  ↓
  ¿Todo OK? → Deploy a producción
```

---

## 6. Métricas y KPIs

### 6.1 Smoke Suite
- **Tasa de Éxito Objetivo**: 100% (debe pasar siempre)
- **Tiempo de Ejecución**: < 2 minutos
- **Falsos Positivos**: < 5%
- **Cobertura Funcional**: ~15% (solo crítico)

### 6.2 Regresión Suite
- **Tasa de Éxito Objetivo**: > 95%
- **Tiempo de Ejecución**: < 15 minutos
- **Falsos Positivos**: < 10%
- **Cobertura Funcional**: 100% (todas las funcionalidades en alcance)

---

## 7. Mantenimiento de las Suites

### 7.1 Cuándo Actualizar Smoke Suite
- Cuando cambia un flujo crítico
- Cuando se agrega nueva funcionalidad core
- Cuando se identifica un caso más representativo
- **Criterio**: Debe seguir siendo rápida y representativa

### 7.2 Cuándo Actualizar Regresión Suite
- Cuando se agrega nueva funcionalidad
- Cuando se identifican nuevos edge cases
- Cuando se corrigen bugs y se agregan casos preventivos
- **Criterio**: Debe mantener cobertura completa

---

## 8. Conclusión

La diferenciación entre Smoke y Regresión permite:
- ✅ **Eficiencia**: Smoke rápido para validaciones frecuentes
- ✅ **Calidad**: Regresión exhaustiva para releases
- ✅ **Balance**: Tiempo vs. Cobertura optimizado
- ✅ **Confianza**: Diferentes niveles de validación según necesidad

**Smoke** es para: "¿El sistema funciona básicamente?"  
**Regresión** es para: "¿Todo sigue funcionando como debería?"

---

**Versión**: 1.0  
**Última Actualización**: 2024

