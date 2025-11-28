# Solución para el problema de git push

## Problema
El comando `git push -u origin main` se queda colgado esperando autenticación.

## Solución: Usar Personal Access Token

### Paso 1: Crear un Personal Access Token en GitHub

1. Ve a: https://github.com/settings/tokens
2. Click en **"Generate new token"** → **"Generate new token (classic)"**
3. Configura:
   - **Note**: "Cypress Project" (o cualquier nombre)
   - **Expiration**: Elige una fecha (ej: 90 días)
   - **Select scopes**: Marca **`repo`** (esto da acceso completo a repositorios)
4. Click en **"Generate token"**
5. **IMPORTANTE**: Copia el token inmediatamente (solo se muestra una vez)
   - Ejemplo: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Paso 2: Usar el token al hacer push

Cuando ejecutes `git push -u origin main`:
- **Username**: Tu nombre de usuario de GitHub (arrejinyo)
- **Password**: Pega el token que copiaste (NO tu contraseña de GitHub)

### Paso 3: Alternativa - Configurar el token en la URL

Si quieres evitar escribir el token cada vez:

```bash
# Reemplaza TU_TOKEN con el token que copiaste
git remote set-url origin https://TU_TOKEN@github.com/arrejinyo/Cypress.git

# Luego haz push normalmente
git push -u origin main
```

**Nota**: Esto guarda el token en texto plano. Para mayor seguridad, usa el método del Paso 2.

### Paso 4: Si el repositorio remoto tiene contenido

Si el repositorio en GitHub ya tiene commits, necesitas hacer pull primero:

```bash
git pull origin main --allow-unrelated-histories
# Resuelve conflictos si los hay
git push -u origin main
```

### Paso 5: Si es un repositorio nuevo y vacío

Si el repositorio está completamente vacío y quieres forzar el push:

```bash
git push -u origin main --force
```

**⚠️ CUIDADO**: `--force` sobrescribe el historial remoto. Solo úsalo si estás seguro.

## Verificar configuración

```bash
# Ver el remote configurado
git remote -v

# Ver el estado
git status

# Ver los commits locales
git log --oneline -5
```

