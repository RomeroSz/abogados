const os = require('os');

function getLocalIP() {
    const interfaces = os.networkInterfaces();
    
    for (const name of Object.keys(interfaces)) {
        for (const interface of interfaces[name]) {
            // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
            if (interface.family === 'IPv4' && !interface.internal) {
                return interface.address;
            }
        }
    }
    return 'localhost';
}

const ip = getLocalIP();
console.log(`\n🌐 Tu IP local es: ${ip}`);
console.log(`📱 Para mostrar al cliente usa: http://${ip}:3001`);
console.log(`🔐 Panel admin: http://${ip}:3001/admin`);
console.log(`\n💡 Guarda esta URL para mostrársela al cliente\n`);

module.exports = ip;
