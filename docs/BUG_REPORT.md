# Reporte de Defecto - SauceDemo.com

---

## Información General del Defecto

| Campo | Descripción |
|-------|-------------|
| **ID del Defecto** | BUG-SAUCEDEMO-001 |
| **Título** | Mensaje de error genérico cuando se intenta login con campos vacíos |
| **Fecha de Reporte** | 2024 |
| **Reportado por** | QA Automation Team |
| **Estado** | Abierto |
| **Severidad** | Baja |
| **Prioridad** | Media |
| **Componente** | Login / Autenticación |
| **Ambiente** | Producción (https://www.saucedemo.com/) |

---

## Descripción del Defecto

### Resumen
Al intentar realizar login sin completar ningún campo (ni username ni password) y hacer click en el botón "Login", el sistema muestra un mensaje de error que solo menciona el campo "Username" como requerido, aunque el campo "Password" también está vacío. El mensaje debería indicar que ambos campos son requeridos o mostrar mensajes de error específicos para cada campo vacío.

### Descripción Detallada
Cuando un usuario intenta iniciar sesión sin completar ningún campo obligatorio, el sistema valida únicamente el campo Username y muestra el mensaje "Epic sadface: Username is required", pero no valida o no informa sobre el campo Password que también está vacío. Esto puede crear confusión en el usuario, ya que podría pensar que solo necesita completar el username.

---

## Pasos para Reproducir

1. Navegar a https://www.saucedemo.com/
2. Verificar que los campos "Username" y "Password" están vacíos
3. Hacer click directamente en el botón "Login" sin completar ningún campo
4. Observar el mensaje de error mostrado

**Frecuencia**: 100% (Reproducible siempre)

---

## Comportamiento Actual (Incorrecto)

- Se muestra el mensaje: **"Epic sadface: Username is required"**
- Solo se menciona el campo Username como requerido
- No se valida ni informa sobre el campo Password vacío
- El usuario puede pensar que solo necesita completar el Username

**Screenshot del comportamiento actual:**
```
┌─────────────────────────────────────────┐
│  Epic sadface: Username is required    │
│                                         │
│  [X]                                    │
└─────────────────────────────────────────┘
```

---

## Comportamiento Esperado (Correcto)

El sistema debería:

**Opción 1 (Recomendada)**: Mostrar un mensaje de error que indique que ambos campos son requeridos:
- Mensaje: **"Epic sadface: Username and Password are required"**

**Opción 2**: Mostrar mensajes de error separados o múltiples validaciones:
- Validar ambos campos y mostrar ambos mensajes de error
- Mensaje 1: "Epic sadface: Username is required"
- Mensaje 2: "Epic sadface: Password is required"

**Opción 3**: Validar campos secuencialmente:
- Si ambos están vacíos, mostrar mensaje para Username primero
- Si el usuario completa Username pero deja Password vacío, entonces mostrar mensaje para Password

---

## Impacto

### Impacto en el Usuario
- **Bajo**: No impide la funcionalidad principal, pero crea confusión en la experiencia del usuario
- El usuario puede intentar completar solo el Username y obtener otro error, generando frustración

### Impacto en el Negocio
- **Bajo**: No afecta la funcionalidad crítica, pero puede generar más intentos fallidos de login
- Puede afectar ligeramente la satisfacción del usuario

### Impacto Técnico
- **Mínimo**: Es un problema de validación de frontend/UX
- No afecta la seguridad ni la funcionalidad del backend

---

## Ambiente de Prueba

| Item | Detalle |
|------|---------|
| **URL** | https://www.saucedemo.com/ |
| **Navegador** | Chrome 120+, Firefox 121+, Edge 120+ |
| **Sistema Operativo** | Windows 10/11, macOS, Linux |
| **Dispositivo** | Desktop |
| **Resolución** | 1920x1080 (probado en otras resoluciones también) |

---

## Evidencias

### Screenshots
1. **Screenshot 1**: Página de login con campos vacíos
   - Ubicación: `cypress/screenshots/bug-reports/bug-001-login-empty-fields.png`

2. **Screenshot 2**: Mensaje de error mostrado
   - Ubicación: `cypress/screenshots/bug-reports/bug-001-error-message.png`

### Video de Reproducción
- **Video**: `cypress/videos/bug-reports/bug-001-reproduction.mp4`
- Duración: 15 segundos

### Logs de Consola
```
[INFO] Usuario intenta login sin completar campos
[INFO] Sistema muestra: "Epic sadface: Username is required"
[INFO] Campo Password no fue validado en este escenario
```

---

## Casos de Prueba Relacionados

- **TC-LOGIN-005**: Validación de Campo Username Requerido
- **TC-LOGIN-006**: Validación de Campo Password Requerido
- **TC-LOGIN-007**: Intentar login con campos vacíos

---

## Workaround (Solución Temporal)

Si el usuario completa primero el Username, luego el sistema validará el Password correctamente. Sin embargo, esto no es intuitivo y requiere conocimiento previo del comportamiento del sistema.

**Pasos del Workaround:**
1. Completar el campo Username
2. Hacer click en Login
3. El sistema mostrará el error de Password requerido
4. Completar el Password
5. Hacer click en Login nuevamente

---

## Información Técnica Adicional

### Selectores de Elementos
- Campo Username: `#user-name`
- Campo Password: `#password`
- Botón Login: `#login-button`
- Contenedor de Error: `[data-test="error"]`

### Código de Prueba que Reproduce el Defecto
```javascript
it('BUG-SAUCEDEMO-001: Validación incompleta con campos vacíos', () => {
  LoginPage.visit()
  LoginPage.clickLoginButton()
  
  // Comportamiento actual: Solo valida Username
  LoginPage.verifyRequiredFieldError('Username')
  
  // Comportamiento esperado: Debería validar ambos campos
  // LoginPage.verifyRequiredFieldError('Username and Password')
})
```

---

## Historial del Defecto

| Fecha | Estado | Comentario | Actualizado por |
|-------|--------|------------|-----------------|
| 2024 | Abierto | Defecto identificado durante pruebas de regresión | QA Team |
| - | - | Pendiente asignación a desarrollador | - |
| - | - | Pendiente revisión | - |

---

## Criterios de Aceptación para la Corrección

El defecto se considerará resuelto cuando:

1. ✅ Al intentar login con ambos campos vacíos, el sistema muestre un mensaje apropiado que mencione ambos campos
2. ✅ El mensaje de error sea claro y específico
3. ✅ La validación funcione consistentemente en todos los navegadores soportados
4. ✅ Los casos de prueba TC-LOGIN-007 pasen exitosamente

---

## Notas Adicionales

- Este defecto fue identificado durante la ejecución de la suite de regresión
- No afecta la funcionalidad principal de autenticación
- Se recomienda corregir para mejorar la experiencia del usuario
- Prioridad puede incrementarse si se reciben quejas de usuarios

---

## Archivos Adjuntos

- [ ] Screenshot del comportamiento actual
- [ ] Video de reproducción
- [ ] Logs de consola
- [ ] Prueba automatizada que reproduce el defecto

---

**Versión del Reporte**: 1.0  
**Última Actualización**: 2024

