// C:\Proyectos\abogado\server.js
const express = require('express');
const path = require('path');
const cors = require('cors');

// 🔧 IMPORTANTE: ahora api está en ./backend/api.js
const apiRoutes = require('./backend/api');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Servir archivos estáticos desde el directorio actual del proyecto
//   (C:\Proyectos\abogado)
app.use(express.static(path.join(__dirname)));

// API Routes
app.use('/api', apiRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Ruta para el panel de administración
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin', 'login.html'));
});

// Función para obtener IP local
function getLocalIP() {
    const os = require('os');
    const interfaces = os.networkInterfaces();

    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

// Detectar si estamos en Passenger o en desarrollo local
const isPassenger = process.env.PASSENGER_APP_ENV ||
    process.env.PASSENGER_SPAWN_DIR ||
    process.env.PASSENGER_BASE_URI ||
    typeof process.env.PASSENGER_APP_ENV !== 'undefined';

if (!isPassenger) {
    // Desarrollo local - iniciar el servidor normalmente
    function startServer() {
        console.log(' Usando archivo JSON para persistencia de datos (backend/data.json)');

        app.listen(PORT, '0.0.0.0', () => {
            const localIP = getLocalIP();

            console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
            console.log(`📁 Sirviendo archivos desde: ${path.join(__dirname)}`);
            console.log(`\n🌐 ACCESO LOCAL:`);
            console.log(`   Sitio principal: http://localhost:${PORT}`);
            console.log(`   Panel admin: http://localhost:${PORT}/admin`);
            console.log(`\n🌍 ACCESO DESDE RED LOCAL:`);
            console.log(`   Sitio principal: http://${localIP}:${PORT}`);
            console.log(`   Panel admin: http://${localIP}:${PORT}/admin`);
            console.log(`\n📱 PARA MOSTRAR AL CLIENTE:`);
            console.log(`   🌐 URL: http://${localIP}:${PORT}`);
            console.log(`   🔐 Admin: http://${localIP}:${PORT}/admin`);
            console.log(`\n💡 Guarda estas URLs para mostrárselas al cliente`);
            console.log(`   Usuario admin: mglawyerscom`);
            console.log(`   Contraseña: S0pRt3Sxx`);
        });
    }

    startServer();
} else {
    // Producción con Passenger: solo exportar la app
    console.log('🚀 Servidor corriendo con Phusion Passenger');
    console.log('📁 Sirviendo archivos desde:', path.join(__dirname));
    console.log('📄 Usando archivo JSON para persistencia de datos (backend/data.json)');
}

// Exportar la aplicación para Passenger
module.exports = app;
