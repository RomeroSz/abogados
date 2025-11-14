const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();
const config = require('./config');
const dataStore = require('./data-store');

// Middleware para verificar token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Token de acceso requerido' });
    }

    jwt.verify(token, config.jwt.secret, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Token inválido' });
        }
        req.user = user;
        next();
    });
};

// Ruta de login
router.post('/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Usuario y contraseña requeridos' });
        }

        // Buscar admin
        const admin = await dataStore.getAdminByUsername(username);
        
        if (!admin) {
            return res.status(401).json({ message: 'Credenciales incorrectas' });
        }

        const validPassword = await bcrypt.compare(password, admin.password_hash);
        
        if (!validPassword) {
            return res.status(401).json({ message: 'Credenciales incorrectas' });
        }

        // Generar token JWT
        const token = jwt.sign(
            { username: admin.username, id: admin.id },
            config.jwt.secret,
            { expiresIn: config.jwt.expiresIn }
        );

        res.json({
            message: 'Login exitoso',
            token: token,
            user: { username: admin.username }
        });

    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});

// Ruta para verificar token
router.get('/auth/verify', authenticateToken, (req, res) => {
    res.json({ valid: true, user: req.user });
});

// Obtener todos los miembros del equipo (con búsqueda opcional)
router.get('/team', authenticateToken, async (req, res) => {
    try {
        const { search, position } = req.query;
        const members = await dataStore.getTeamMembers(search, position);
        res.json(members);
    } catch (error) {
        console.error('Error al obtener miembros:', error);
        res.status(500).json({ message: 'Error al obtener miembros del equipo' });
    }
});

// Obtener un miembro específico
router.get('/team/:id', authenticateToken, async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const member = await dataStore.getTeamMemberById(id);
        
        if (!member) {
            return res.status(404).json({ message: 'Miembro no encontrado' });
        }
        
        res.json(member);
    } catch (error) {
        console.error('Error al obtener miembro:', error);
        res.status(500).json({ message: 'Error al obtener miembro' });
    }
});

// Crear nuevo miembro
router.post('/team', authenticateToken, async (req, res) => {
    try {
        const { name, position, description, email, linkedin, experience } = req.body;

        if (!name || !position || !description) {
            return res.status(400).json({ message: 'Nombre, posición y descripción son requeridos' });
        }

        const newMember = await dataStore.createTeamMember({
            name, position, description, email, linkedin, experience
        });

        res.status(201).json(newMember);

    } catch (error) {
        console.error('Error al crear miembro:', error);
        res.status(500).json({ message: 'Error al crear miembro del equipo' });
    }
});

// Actualizar miembro
router.put('/team/:id', authenticateToken, async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { name, position, description, email, linkedin, experience } = req.body;

        if (!name || !position || !description) {
            return res.status(400).json({ message: 'Nombre, posición y descripción son requeridos' });
        }

        const updatedMember = await dataStore.updateTeamMember(id, {
            name, position, description, email, linkedin, experience
        });

        if (!updatedMember) {
            return res.status(404).json({ message: 'Miembro no encontrado' });
        }

        res.json(updatedMember);

    } catch (error) {
        console.error('Error al actualizar miembro:', error);
        res.status(500).json({ message: 'Error al actualizar miembro del equipo' });
    }
});

// Eliminar miembro
router.delete('/team/:id', authenticateToken, async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const deleted = await dataStore.deleteTeamMember(id);
        
        if (!deleted) {
            return res.status(404).json({ message: 'Miembro no encontrado' });
        }

        res.json({ message: 'Miembro eliminado exitosamente' });

    } catch (error) {
        console.error('Error al eliminar miembro:', error);
        res.status(500).json({ message: 'Error al eliminar miembro del equipo' });
    }
});

// Obtener miembros para el sitio público (sin autenticación)
router.get('/public/team', async (req, res) => {
    try {
        const members = await dataStore.getTeamMembers();
        // Devolver campos públicos incluyendo experiencia y email
        const publicMembers = members.map(m => ({
            id: m.id,
            name: m.name,
            position: m.position,
            description: m.description,
            experience: m.experience || '',
            email: m.email || ''
        }));
        res.json(publicMembers);
    } catch (error) {
        console.error('Error al obtener miembros públicos:', error);
        // Si hay error, devolver array vacío para no romper el sitio
        res.json([]);
    }
});

// Enviar formulario de contacto
router.post('/contact', async (req, res) => {
    try {
        const { name, email, phone, service, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Nombre, email y mensaje son requeridos' });
        }

        // Aquí se enviará el email (se implementará después)
        const emailService = require('./email-service');
        await emailService.sendContactEmail({ name, email, phone, service, message });

        res.json({ 
            success: true, 
            message: 'Mensaje enviado exitosamente. Nos pondremos en contacto pronto.' 
        });

    } catch (error) {
        console.error('Error al enviar mensaje:', error);
        res.status(500).json({ message: 'Error al enviar el mensaje. Intenta nuevamente.' });
    }
});

module.exports = router;
