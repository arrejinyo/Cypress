# Documentación del Proyecto

Esta carpeta contiene toda la documentación del proyecto de automatización.

## 📚 Índice de Documentación

### 1. [Test Plan](./TEST_PLAN.md)
Plan detallado de pruebas que incluye:
- Información general del proyecto
- Alcance del test plan
- Objetivos de prueba
- Estrategia de pruebas
- Casos de prueba detallados
- Matriz de cobertura
- Criterios de aceptación
- Suites de pruebas (Smoke y Regresión)

### 2. [Test Cases](./TEST_CASES.md)
Casos de prueba documentados en detalle:
- **Sección 1: Inicio de Sesión**
  - TC-LOGIN-001: Login exitoso con credenciales válidas
  - TC-LOGIN-003: Login con usuario bloqueado
  - TC-LOGIN-005: Validación de campos obligatorios
- **Sección 2: Carrito de Compras**
  - TC-CART-001: Agregar un producto al carrito
  - TC-CART-002: Agregar múltiples productos al carrito
  - TC-CART-004: Remover producto del carrito

Cada caso incluye: objetivo, pre-condiciones, pasos, resultado esperado y evidencias.

### 3. [Bug Report](./BUG_REPORT.md)
Reporte de defectos identificados durante las pruebas:
- BUG-SAUCEDEMO-001: Mensaje de error genérico cuando se intenta login con campos vacíos
- Incluye: descripción, pasos para reproducir, comportamiento actual vs esperado, impacto, evidencias

### 4. [API Testing Guide](./API_TESTING_GUIDE.md)
Guía completa de cómo realizar pruebas de API:
- Pasos para realizar pruebas de API (definición hasta ejecución)
- Cómo escribir un test de API con ejemplos
- Mejores prácticas
- Ejemplos prácticos con código

### 4.1. [API Testing Examples](./API_TESTING_EXAMPLES.md) ⭐ **NUEVO**
Respuesta directa a la pregunta del challenge "¿Cómo escribirías un test de API? Ejemplifique":
- **7 ejemplos prácticos completos** de tests de API
- Ejemplo básico GET request
- Ejemplo completo con Mercado Libre (verifica "departments")
- Ejemplos con POST, headers, validación de estructura, manejo de errores y performance
- Estructura recomendada paso a paso

### 5. [Suites Explanation](./SUITES_EXPLANATION.md)
Explicación detallada de las suites de pruebas:
- Suite de Smoke: qué es, cuándo se usa, casos incluidos
- Suite de Regresión: qué es, cuándo se usa, casos incluidos
- Comparación entre ambas
- Justificación de la selección de casos
- Estrategia de ejecución recomendada

### 6. [Reports Guide](./REPORTS_GUIDE.md) ⭐
Guía completa sobre la generación de reportes con Mochawesome:
- Dónde se generan los reportes
- Cómo configurar Mochawesome
- Cómo generar reportes automáticos y combinados
- Solución de problemas comunes
- Características de los reportes HTML

---

## 📖 Cómo Usar Esta Documentación

1. **Para entender el proyecto**: Comienza con el [Test Plan](./TEST_PLAN.md)
2. **Para ejecutar pruebas específicas**: Consulta [Test Cases](./TEST_CASES.md)
3. **Para reportar defectos**: Usa [Bug Report](./BUG_REPORT.md) como plantilla
4. **Para hacer pruebas de API**: 
   - Lee [API Testing Guide](./API_TESTING_GUIDE.md) para la guía completa
   - Lee [API Testing Examples](./API_TESTING_EXAMPLES.md) para ejemplos directos y prácticos
5. **Para entender las suites**: Revisa [Suites Explanation](./SUITES_EXPLANATION.md)

---

**Versión**: 1.0  
**Última Actualización**: 2024

