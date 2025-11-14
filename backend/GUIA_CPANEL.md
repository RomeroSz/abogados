# Guía Paso a Paso: Configurar Node.js en cPanel

## 📍 Paso 1: Encontrar la opción de Node.js

En tu cPanel, busca una de estas opciones:

### Opción A: "Setup Node.js App" (Más común)
1. Busca la sección **"Software"** en tu cPanel
2. Dentro de "Software", busca **"Setup Node.js App"** o **"Node.js App"**
3. Haz clic en esa opción

### Opción B: "Node.js Version Manager"
1. Busca la sección **"Software"** 
2. Busca **"Node.js Version Manager"** o **"Node.js Selector"**
3. Haz clic en esa opción

### Opción C: "Application Manager"
1. Busca **"Application Manager"** o **"Apps"**
2. Busca la opción de Node.js allí

---

## 🔧 Paso 2: Crear la Aplicación Node.js

Una vez que encuentres la opción de Node.js:

1. **Clic en "Create Application"** o **"Crear Aplicación"**

2. **Configuración de la aplicación:**
   - **Node.js version**: Selecciona la versión más reciente (18.x o 20.x)
   - **Application mode**: Selecciona "Production" o "Producción"
   - **Application root**: 
     ```
     /home/tu_usuario/public_html/backend
     ```
     (Reemplaza `tu_usuario` con tu nombre de usuario de cPanel)
   
   - **Application URL**: 
     ```
     /backend
     ```
     (O déjalo como está, según tu configuración)
   
   - **Application startup file**: 
     ```
     server.js
     ```

3. **Clic en "Create"** o **"Crear"**

---

## 📦 Paso 3: Instalar Dependencias

Después de crear la aplicación:

1. En la lista de aplicaciones, busca tu aplicación recién creada
2. Haz clic en el icono de **"Terminal"** o **"⚙️"** (configuración)
3. O busca un botón que diga **"Run NPM Install"** o **"Instalar dependencias"**
4. Si hay un campo para comandos, escribe:
   ```
   npm install --production
   ```
5. Haz clic en ejecutar

---

## 🚀 Paso 4: Iniciar la Aplicación

1. En la lista de aplicaciones Node.js
2. Busca tu aplicación
3. Haz clic en el botón **"Start"** o **"Iniciar"** (puede ser un botón verde o un switch)

---

## ✅ Paso 5: Verificar que Funciona

1. Abre tu navegador
2. Ve a: `https://mglawyers.com.ve/api/public/team`
3. Deberías ver un JSON con los miembros del equipo
4. Si funciona, prueba el login en: `https://mglawyers.com.ve/admin`

---

## 🔍 Si no encuentras la opción

### Alternativa: Usar Terminal en cPanel

1. Busca la sección **"Advanced"** o **"Avanzado"**
2. Haz clic en **"Terminal"** o **"SSH Access"**
3. Una vez en el terminal, ejecuta:
   ```bash
   cd ~/public_html/backend
   npm install --production
   node server.js
   ```

---

## 📝 Notas Importantes

- **Asegúrate de subir el archivo `backend/data.json`** después de subir el proyecto
- El archivo debe estar en: `/home/tu_usuario/public_html/backend/data.json`
- Si el servidor no inicia, revisa los logs en la sección de Node.js App

---

## 🆘 Solución de Problemas

### No aparece la opción de Node.js
- Tu hosting puede no tener Node.js habilitado
- Contacta al soporte de tu hosting para habilitarlo

### Error al iniciar
- Verifica que `server.js` esté en la carpeta `backend`
- Verifica que `package.json` esté en la carpeta `backend`
- Revisa los logs en la sección de Node.js App

### Error 404 después de iniciar
- Verifica que la aplicación esté en estado "Running" o "Corriendo"
- Verifica que el puerto sea accesible
- Puede necesitar configurar un proxy inverso en Apache/Nginx

