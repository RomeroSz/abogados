const nodemailer = require('nodemailer');
const config = require('./config');

// Configuración del transporter de email
// Puedes usar Gmail, SendGrid, o cualquier servicio SMTP
let transporter = null;

function initEmailService() {
    const config = require('./config');
    
    // Configuración para Gmail (recomendado para desarrollo)
    // Para usar Gmail, necesitas generar una "App Password" en tu cuenta de Google
    transporter = nodemailer.createTransport({
        host: config.email.smtpHost,
        port: config.email.smtpPort,
        secure: false, // true para 465, false para otros puertos
        auth: {
            user: config.email.smtpUser,
            pass: config.email.smtpPass || process.env.SMTP_PASS || '' // Aquí va tu contraseña de aplicación de Gmail
        }
    });

    // Verificar conexión
    transporter.verify(function (error, success) {
        if (error) {
            console.log('  Error en configuración de email:', error.message);
            console.log(' El formulario de contacto no enviará emails hasta que configures SMTP');
        } else {
            console.log(' Servidor de email listo para enviar mensajes');
        }
    });
}

async function sendContactEmail({ name, email, phone, service, message }) {
    if (!transporter) {
        initEmailService();
    }

    // Mapeo de servicios
    const serviceMap = {
        'defensa': 'Defensa y Representación',
        'asesoria': 'Asesoría Legal',
        'corporativo': 'Derecho Corporativo',
        'penal-corporativo': 'Derecho Penal Corporativo',
        'procesal-penal': 'Derecho Procesal Penal',
        'otro': 'Otro'
    };

    const serviceName = serviceMap[service] || service || 'No especificado';

    const config = require('./config');
    
    // Configurar el email
    const mailOptions = {
        from: `"MG LAWYERS Website" <${config.email.smtpUser}>`,
        to: 'mglawyers2024@gmail.com',
        subject: `Nueva Consulta - ${serviceName}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #0303b5;">Nueva Consulta desde el Sitio Web</h2>
                
                <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
                    <h3 style="color: #0303b5; margin-top: 0;">Información del Cliente</h3>
                    <p><strong>Nombre:</strong> ${name}</p>
                    <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                    ${phone ? `<p><strong>Teléfono:</strong> ${phone}</p>` : ''}
                    <p><strong>Servicio de Interés:</strong> ${serviceName}</p>
                </div>
                
                <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #3a9af0; margin: 20px 0;">
                    <h3 style="color: #0303b5; margin-top: 0;">Mensaje</h3>
                    <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
                </div>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6; color: #6c757d; font-size: 12px;">
                    <p>Este mensaje fue enviado desde el formulario de contacto de MG LAWYERS</p>
                    <p>Fecha: ${new Date().toLocaleString('es-VE', { timeZone: 'America/Caracas' })}</p>
                </div>
            </div>
        `,
        text: `
Nueva Consulta desde el Sitio Web

Información del Cliente:
- Nombre: ${name}
- Email: ${email}
${phone ? `- Teléfono: ${phone}` : ''}
- Servicio de Interés: ${serviceName}

Mensaje:
${message}

---
Este mensaje fue enviado desde el formulario de contacto de MG LAWYERS
Fecha: ${new Date().toLocaleString('es-VE', { timeZone: 'America/Caracas' })}
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email enviado:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error(' Error al enviar email:', error);
        throw error;
    }
}

// Inicializar al cargar el módulo
initEmailService();

module.exports = {
    sendContactEmail,
    initEmailService
};

