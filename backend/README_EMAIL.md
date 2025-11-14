# Configuración de Email para Formulario de Contacto

## 📧 Configuración con Gmail (Recomendado)

Para que el formulario de contacto envíe emails a `mglawyers2024@gmail.com`, necesitas configurar Gmail SMTP.

### Paso 1: Generar Contraseña de Aplicación en Gmail

1. Ve a tu cuenta de Google: https://myaccount.google.com/
2. Ve a **Seguridad** → **Verificación en 2 pasos** (debe estar activada)
3. Busca **Contraseñas de aplicaciones**
4. Selecciona "Correo" y "Otro (nombre personalizado)"
5. Escribe "MG LAWYERS Website"
6. Click en **Generar**
7. **Copia la contraseña de 16 caracteres** que aparece

### Paso 2: Configurar las Variables de Entorno

Edita `backend/config.js` o crea un archivo `.env` en la carpeta `backend`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=mglawyers2024@gmail.com
SMTP_PASS=tu_contraseña_de_aplicación_aquí
```

O edita directamente `backend/config.js`:

```javascript
email: {
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUser: 'mglawyers2024@gmail.com',
    smtpPass: 'tu_contraseña_de_aplicación_aquí'  // ← Aquí va la contraseña de 16 caracteres
}
```

### Paso 3: Reiniciar el Servidor

```bash
cd backend
npm start
```

Deberías ver:
```
Servidor de email listo para enviar mensajes
```

## 🔧 Alternativas: Otros Servicios SMTP

### SendGrid
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=tu_api_key_de_sendgrid
```

### Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=tu_email@outlook.com
SMTP_PASS=tu_contraseña
```

### Mailgun
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_USER=tu_usuario
SMTP_PASS=tu_contraseña
```

## ⚠️ Solución de Problemas

### Error: "Invalid login"
- Verifica que la contraseña de aplicación sea correcta
- Asegúrate de que la verificación en 2 pasos esté activada
- No uses tu contraseña normal de Gmail, usa la contraseña de aplicación

### Error: "Connection timeout"
- Verifica que el firewall no esté bloqueando el puerto 587
- Intenta cambiar el puerto a 465 y `secure: true` en `email-service.js`

### No se envían emails
- Verifica los logs del servidor para ver errores específicos
- Revisa que las variables de entorno estén configuradas correctamente
- Asegúrate de que el email de destino (`mglawyers2024@gmail.com`) sea válido

## 📝 Nota de Seguridad

**NUNCA** subas el archivo `.env` o `config.js` con credenciales reales a Git. Úsalos solo localmente.

##  Prueba

Una vez configurado, prueba el formulario de contacto en el sitio web. Deberías recibir un email en `mglawyers2024@gmail.com` con los datos del formulario.

