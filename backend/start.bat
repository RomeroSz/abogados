@echo off
echo ========================================
echo    MG LAWYERS - Servidor Local
echo ========================================
echo.
echo Instalando dependencias...
call npm install
echo.
echo Iniciando servidor...
echo.
echo 🌐 El servidor se iniciará en unos segundos...
echo 📱 Las URLs para el cliente aparecerán automáticamente
echo.
echo Presiona Ctrl+C para detener el servidor
echo.
call npm start
pause
