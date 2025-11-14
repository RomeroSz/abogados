# Guía de Despliegue en Producción

## ⚠️ IMPORTANTE: El servidor Node.js debe estar corriendo

Este proyecto **NO es solo archivos estáticos**. Requiere que el servidor Node.js esté corriendo en producción.

## 📋 Pasos para Desplegar

### 1. Subir archivos al servidor
- Sube TODA la carpeta del proyecto al servidor
- Asegúrate de incluir la carpeta `backend/` completa

### 2. Instalar dependencias en el servidor
```bash
cd backend
npm install --production
```

### 3. Subir el archivo data.json
- **CRÍTICO**: Sube manualmente el archivo `backend/data.json` con tus datos
- Este archivo contiene las credenciales y los miembros del equipo
- NO se sube automáticamente porque está en `.gitignore`

### 4. Configurar variables de entorno (opcional)
Crea un archivo `.env` en la carpeta `backend/`:
```
PORT=3001
JWT_SECRET=tu_secreto_jwt_aqui
NODE_ENV=production
```

### 5. Iniciar el servidor

#### Opción A: Con PM2 (Recomendado)
```bash
npm install -g pm2
cd backend
pm2 start server.js --name mg-lawyers
pm2 save
pm2 startup
```

#### Opción B: Con screen o nohup
```bash
cd backend
screen -S mg-lawyers
node server.js
# Presiona Ctrl+A luego D para salir de screen
```

#### Opción C: Como servicio systemd
Crea `/etc/systemd/system/mg-lawyers.service`:
```ini
[Unit]
Description=MG Lawyers Web Server
After=network.target

[Service]
Type=simple
User=tu_usuario
WorkingDirectory=/ruta/a/proyecto-abogados/backend
ExecStart=/usr/bin/node server.js
Restart=always

[Install]
WantedBy=multi-user.target
```

Luego:
```bash
sudo systemctl enable mg-lawyers
sudo systemctl start mg-lawyers
```

### 6. Configurar Nginx como proxy inverso (Recomendado)

Si usas Nginx, configura un proxy inverso:

```nginx
server {
    listen 80;
    server_name mglawyers.com.ve www.mglawyers.com.ve;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 7. Verificar que funciona
- Abre `https://mglawyers.com.ve/api/public/team` - Debe devolver JSON
- Prueba el login en `https://mglawyers.com.ve/admin`

## 🔍 Solución de Problemas

### Error 404 en `/api/auth/login`
- **Causa**: El servidor Node.js no está corriendo
- **Solución**: Verifica que el servidor esté activo con `pm2 list` o `systemctl status mg-lawyers`

### Error de conexión
- Verifica que el puerto 3001 esté abierto
- Revisa los logs: `pm2 logs mg-lawyers` o `journalctl -u mg-lawyers`

### Credenciales no funcionan
- Verifica que el archivo `backend/data.json` esté en el servidor
- Asegúrate de que el hash de contraseña sea el correcto

## 📝 Credenciales por Defecto
- Usuario: `mglawyerscom`
- Contraseña: `S0pRt3Sxx`

## 🌐 Endpoints de la API

- `POST /api/auth/login` - Login de administrador
- `GET /api/public/team` - Obtener miembros del equipo (público)
- `GET /api/team` - Obtener miembros (requiere autenticación)
- `POST /api/team` - Crear miembro (requiere autenticación)
- `PUT /api/team/:id` - Actualizar miembro (requiere autenticación)
- `DELETE /api/team/:id` - Eliminar miembro (requiere autenticación)

