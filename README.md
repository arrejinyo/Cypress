# Framework de Automatización con Cypress

## Instalación de Herramientas

### 1. Node.js

**Versión requerida**: Node.js 16.x o superior

**Descarga e instalación**:
- Descargar desde: [https://nodejs.org/](https://nodejs.org/)
- Instalar la versión LTS (Long Term Support) recomendada
- Durante la instalación, asegurarse de marcar la opción "Add to PATH"

**Verificar instalación**:
```bash
node --version
```

**Salida esperada**: `v16.x.x` o superior

### 2. npm (Node Package Manager)

npm se instala automáticamente con Node.js.

**Verificar instalación**:
```bash
npm --version
```

**Salida esperada**: `8.x.x` o superior

### 3. Navegadores

El framework está configurado para ejecutarse en los siguientes navegadores:
- **Google Chrome** (Recomendado y navegador por defecto)
- **Microsoft Edge**
- **Firefox**

**Nota**: Cypress detecta automáticamente los navegadores instalados en tu sistema. Asegúrate de tener al menos uno de estos navegadores instalado.

---

## Instalación de Dependencias

### Paso 1: Navegar a la carpeta del proyecto

```bash
cd Cypress
```

### Paso 2: Instalar todas las dependencias

```bash
npm install
```

Este comando instalará automáticamente todas las dependencias necesarias:
- **Cypress 13.7.0** - Framework de automatización
- **cypress-mochawesome-reporter** - Generador de reportes HTML
- **mochawesome** - Librería de reportes
- **mochawesome-merge** - Combinador de reportes
- **mochawesome-report-generator** - Generador de reportes
- **cypress-junit-reporter** - Reporter adicional

**Tiempo estimado**: 2-5 minutos dependiendo de tu conexión a internet.

### Paso 3: Verificar instalación

```bash
npx cypress verify
```

**Salida esperada**:
```
✅ Verified Cypress!

Cypress Version: 13.7.0
```

---

## Ejecución de Pruebas

### Modo Interactivo (Recomendado para desarrollo)

Abre la interfaz gráfica de Cypress donde puedes seleccionar pruebas y ver la ejecución en tiempo real:

```bash
npm run cypress:open
```

**Pasos después de abrir Cypress**:
1. Selecciona "E2E Testing"
2. Elige un navegador (Chrome, Edge, Firefox, etc.)
3. Selecciona la prueba que deseas ejecutar
4. Observa la ejecución en tiempo real

### Modo Headless (Para CI/CD y ejecución rápida)

Ejecuta todas las pruebas sin interfaz gráfica en **Chrome**:

```bash
npm run cypress:run
```

**Esto ejecutará todas las pruebas en Chrome y generará reportes automáticamente.**

### Ejecutar por Suite

#### Suite de Smoke (Pruebas críticas - ~2 minutos)
```bash
npm run test:smoke
```

#### Suite de Regresión (Todas las pruebas - ~10-15 minutos)
```bash
npm run test:regression
```

### Ejecutar por Funcionalidad

Todas las pruebas se ejecutan en **Chrome** por defecto:

#### Pruebas de Login
```bash
npm run test:login
```

#### Pruebas de Carrito
```bash
npm run test:cart
```

#### Pruebas de API
```bash
npm run test:api
```

#### Pruebas de Mercado Libre
```bash
npm run test:mercadolibre
```

#### Pruebas con Falla Intencional
```bash
npm run test:intentional-failure
```

### Ejecutar en Navegadores Específicos

**Nota:** Todos los comandos principales ejecutan las pruebas en **Chrome por defecto**.

Para ejecutar en otros navegadores:

#### Google Chrome
```bash
npm run test:chrome
```

#### Microsoft Edge
```bash
npm run test:edge
```

#### Firefox
```bash
npm run test:firefox
```

#### Ejecutar en todos los navegadores (Chrome, Edge, Firefox)
```bash
npm run test:all-browsers
```

### Ejecutar una Prueba Específica

```bash
npx cypress run --browser chrome --spec "cypress/e2e/login/login.intentional-failure.cy.js" --reporter mochawesome
```

---

## Reportes

Los reportes se generan automáticamente después de cada ejecución en:

```
cypress/reports/mochawesome-report.html
```

**Nota importante**: 
- Todos los comandos de ejecución (excepto `cypress:open`) generan reportes automáticamente
- Los reportes se guardan en: `cypress/reports/`
- El reporte HTML principal: `cypress/reports/mochawesome-report.html`

### Generar Reporte Combinado

Si ejecutaste múltiples suites y quieres un reporte consolidado:

```bash
# Paso 1: Combinar todos los reportes JSON
npm run report:merge

# Paso 2: Generar reporte HTML final
npm run report:generate
```

---

## Solución de Problemas Comunes

### Problema: Node.js no se reconoce como comando

**Causa**: Node.js no está en el PATH

**Solución Windows**:
1. Reinicia la terminal después de instalar Node.js
2. O agrega Node.js al PATH manualmente:
   - Panel de Control → Variables de Entorno
   - Agrega `C:\Program Files\nodejs\` al PATH

**Solución macOS/Linux**:
```bash
# Verificar ubicación
which node

# Si no encuentra, agregar al PATH
export PATH=$PATH:/usr/local/bin
```

### Problema: Las dependencias no se instalan

**Solución**:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Problema: Cypress no se instala correctamente

**Solución**:
1. Verifica que tienes Node.js 16+ instalado: `node --version`
2. Verifica que tienes npm instalado: `npm --version`
3. Ejecuta: `npx cypress verify`

### Problema: No se generan reportes

**Solución**: Ejecuta manualmente los comandos de reporte
```bash
npm run report:merge
npm run report:generate
```

---

## Comandos Disponibles

### Instalación
- `npm install` - Instala todas las dependencias necesarias
- `npx cypress verify` - Verifica que Cypress se instaló correctamente

### Ejecución
- `npm run cypress:open` - Modo interactivo (interfaz gráfica)
- `npm run cypress:run` - Ejecuta todas las pruebas en Chrome
- `npm test` - Alias de `cypress:run`
- `npm run test:smoke` - Suite de Smoke (pruebas críticas)
- `npm run test:regression` - Suite de Regresión (todas las pruebas)
- `npm run test:login` - Solo pruebas de Login
- `npm run test:cart` - Solo pruebas de Carrito
- `npm run test:api` - Solo pruebas de API
- `npm run test:mercadolibre` - Pruebas de API de Mercado Libre
- `npm run test:intentional-failure` - Pruebas con fallas intencionales
- `npm run test:chrome` - Ejecutar en Google Chrome
- `npm run test:edge` - Ejecutar en Microsoft Edge
- `npm run test:firefox` - Ejecutar en Firefox
- `npm run test:all-browsers` - Ejecutar en todos los navegadores

### Reportes
- `npm run report:merge` - Combina múltiples reportes JSON
- `npm run report:generate` - Genera reporte HTML final consolidado
