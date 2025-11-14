// Configuración de la aplicación

module.exports = {
    jwt: {
        secret: process.env.JWT_SECRET || 'mg_lawyers_secret_key_2024',
        expiresIn: '24h'
    },
    email: {
        smtpHost: process.env.SMTP_HOST || 'smtp.gmail.com',
        smtpPort: process.env.SMTP_PORT || 587,
        smtpUser: process.env.SMTP_USER || 'mglawyers2024@gmail.com',
        smtpPass: process.env.SMTP_PASS || ''
    }
};

