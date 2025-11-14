# Backend MG LAWYERS

## Sistema de Persistencia con JSON

Este proyecto usa un archivo JSON (`data.json`) para almacenar todos los datos. No requiere base de datos.

## Estructura

- `data.json` - Archivo donde se guardan todos los datos (miembros del equipo y administradores)
- `data-store.js` - Módulo que maneja la lectura/escritura del JSON
- `api.js` - Rutas de la API
- `server.js` - Servidor Express

## Credenciales de Admin

- **Usuario**: `mglawyerscom`
- **Contraseña**: `S0pRt3Sxx`

## Uso

1. Iniciar el servidor:
   ```bash
   npm start
   ```

2. Los datos se guardan automáticamente en `data.json` cada vez que se hace un cambio.

3. Si necesitas reiniciar los datos, puedes editar `data.json` manualmente o borrarlo (se creará uno nuevo con datos por defecto).

## Nota

El archivo `data.json` está en `.gitignore` para no subir datos sensibles al repositorio.
