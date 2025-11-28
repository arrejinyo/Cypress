# Instrucciones para subir el proyecto a GitHub

## Pasos para subir el proyecto a https://github.com/arrejinyo

### 1. Inicializar Git (si no está inicializado)
```bash
git init
```

### 2. Agregar todos los archivos
```bash
git add .
```

### 3. Hacer el primer commit
```bash
git commit -m "Initial commit: Proyecto de automatización con Cypress para SauceDemo"
```

### 4. Crear el repositorio en GitHub
- Ve a https://github.com/new
- Nombre del repositorio: `cypress-saucedemo-automation` (o el nombre que prefieras)
- Descripción: "Proyecto profesional de automatización con Cypress para SauceDemo.com"
- **NO inicialices con README, .gitignore o licencia** (ya los tenemos)
- Haz clic en "Create repository"

### 5. Conectar el repositorio local con GitHub
```bash
git remote add origin https://github.com/arrejinyo/cypress-saucedemo-automation.git
```

**Nota:** Reemplaza `cypress-saucedemo-automation` con el nombre que hayas elegido para el repositorio.

### 6. Subir el código
```bash
git branch -M main
git push -u origin main
```

### 7. Hacer el repositorio público
- Ve a la página del repositorio en GitHub
- Haz clic en "Settings" (Configuración)
- Desplázate hasta "Danger Zone" (Zona de peligro)
- Haz clic en "Change visibility" (Cambiar visibilidad)
- Selecciona "Make public" (Hacer público)
- Confirma escribiendo el nombre del repositorio

## Alternativa: Usar GitHub CLI (si lo tienes instalado)
```bash
gh repo create cypress-saucedemo-automation --public --source=. --remote=origin --push
```

