const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

// Función para leer datos del archivo JSON
async function readData() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // Si el archivo no existe, crear uno con los miembros reales por defecto
        if (error.code === 'ENOENT') {
            const defaultData = {
                teamMembers: [
                    {
                        id: 1,
                        name: 'Víctor Marín Moreno',
                        position: 'Socio Fundador',
                        description: 'Especialización: Derecho Penal y Procesal Penal. Estudios: Maestría en Ciencias Penales y Criminológicas. Membresías: Latin American Bar Association (LABA). Estudios Internacionales: Universidad de Salamanca, España; Harvard University, USA; Centro Iberoamericano de Estudios y Pensamientos (CIBEP), Colombia. Co-fundador del "Centro de Estudios Latinoamericanos de Teoría Jurídica y Derecho Constitucional".',
                        experience: 'Experiencia: Socio Director de Despacho de Abogados Brice Marín Oráa (BMO) 2006-2024',
                        email: '',
                        linkedin: '',
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    },
                    {
                        id: 2,
                        name: 'Dionisio R. Cañates H.',
                        position: 'Gerente General de Operaciones',
                        description: 'Especialización: Derecho Penal y Marítimo Penal. Estudios: Diplomado en Criminalística y Medicina Legal. Experiencia: Funcionario judicial (1999-2005). Integrante del Comité Académico del Centro Iberoamericano de Estudios y Pensamiento (CIBEP).',
                        experience: 'Experiencia: Director General de Despacho de Abogados Brice Marín Oráa (BMO) 2006-2024',
                        email: '',
                        linkedin: '',
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    },
                    {
                        id: 3,
                        name: 'Alejandro J. Millán L.',
                        position: 'Socio Corporativo Jefe de Litigios',
                        description: 'Especialización: Derecho Corporativo y Médico. Estudios: Diplomado en Derecho Médico (UCAB), Especialización en Derecho Corporativo (UNIMET). Experiencia: Profesor titular de Derecho Penal en la Universidad Santa María. Membresías: Latin American Bar Association (LABA).',
                        experience: '',
                        email: '',
                        linkedin: '',
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    },
                    {
                        id: 4,
                        name: 'Carlos Parra',
                        position: 'Director Corporativo',
                        description: 'Especialización: Finanzas Corporativas. Estudios: Contador Público. Membresías: Colegio de Contadores Públicos del Estado Miranda. Estudios Internacionales: Universidad Nacional Autónoma de México (UNAM), Universidad de Buenos Aires (UBA).',
                        experience: 'Experiencia: Klynveld Peat Marwick Goerderler (KPMG), Consultor Corporativo en el Despacho de Abogados Brice Marín Oráa (BMO) 2012-2024',
                        email: '',
                        linkedin: '',
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    },
                    {
                        id: 5,
                        name: 'José Francisco Marín',
                        position: 'Abogado',
                        description: 'Especialización: Derecho Penal. Estudios: Postgrado en Derecho Corporativo (UNIMET). Membresías: Latin American Bar Association (LABA). Estudios Internacionales: University Of Michigan, Cambridge Internacional Consulting, Centro de Estudios Socio Jurídicos Latinoamericanos (CESJUL), Centro Iberoamericano de Estudios y Pensamientos (CIBEP), Colombia.',
                        experience: 'Experiencia: Abogado de Despacho de Abogados Brice Marín Oráa (BMO) 2013-2024',
                        email: '',
                        linkedin: '',
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    },
                    {
                        id: 6,
                        name: 'Jesús Alejandro Silva',
                        position: 'Abogado',
                        description: 'Especialización: Derecho Penal. Estudios: Investigación Penal Criminalística y Ciencia Forenses.',
                        experience: 'Experiencia: Abogado Asociado Despacho de Abogados Brice Marín Oráa (BMO) 2017-2020, Consultor Jurídico del Cuerpo de Investigaciones Científicas Penales (CICPC) 2020-2024',
                        email: '',
                        linkedin: '',
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    },
                    {
                        id: 7,
                        name: 'Genesis Uribe',
                        position: 'Directora de Administración',
                        description: 'Estudios: Administración de Empresas. Especialización: Contabilidad y Finanzas.',
                        experience: 'Experiencia: Administradora del Despacho de Abogados Brice Marín Oráa (BMO) 2016-2024',
                        email: '',
                        linkedin: '',
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    }
                ],
                admins: [
                    {
                        id: 1,
                        username: 'mglawyerscom',
                        password_hash: '$2a$10$OeKa0wx9kVbrwzgSeWFjKOYHLie2UtgV4W.rbkHw9PGpHjz6RrvT.',
                        created_at: new Date().toISOString()
                    }
                ]
            };
            await writeData(defaultData);
            console.log(' Archivo data.json creado con los 7 miembros del equipo');
            return defaultData;
        }
        throw error;
    }
}

// Función para escribir datos al archivo JSON
async function writeData(data) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error al escribir datos:', error);
        throw error;
    }
}

// Funciones para team members
async function getTeamMembers(search = null, position = null) {
    const data = await readData();
    let members = [...data.teamMembers];
    
    if (search) {
        const searchLower = search.toLowerCase();
        members = members.filter(m => 
            m.name.toLowerCase().includes(searchLower) ||
            m.position.toLowerCase().includes(searchLower) ||
            m.description.toLowerCase().includes(searchLower) ||
            (m.email && m.email.toLowerCase().includes(searchLower))
        );
    }
    
    if (position) {
        const positionLower = position.toLowerCase();
        members = members.filter(m => m.position.toLowerCase().includes(positionLower));
    }
    
    return members.sort((a, b) => a.id - b.id);
}

async function getTeamMemberById(id) {
    const data = await readData();
    return data.teamMembers.find(m => m.id === id) || null;
}

async function createTeamMember(memberData) {
    const data = await readData();
    const newId = data.teamMembers.length > 0 
        ? Math.max(...data.teamMembers.map(m => m.id)) + 1 
        : 1;
    
    const newMember = {
        id: newId,
        ...memberData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    };
    
    data.teamMembers.push(newMember);
    await writeData(data);
    return newMember;
}

async function updateTeamMember(id, memberData) {
    const data = await readData();
    const index = data.teamMembers.findIndex(m => m.id === id);
    
    if (index === -1) {
        return null;
    }
    
    data.teamMembers[index] = {
        ...data.teamMembers[index],
        ...memberData,
        updated_at: new Date().toISOString()
    };
    
    await writeData(data);
    return data.teamMembers[index];
}

async function deleteTeamMember(id) {
    const data = await readData();
    const index = data.teamMembers.findIndex(m => m.id === id);
    
    if (index === -1) {
        return false;
    }
    
    data.teamMembers.splice(index, 1);
    await writeData(data);
    return true;
}

// Funciones para admins
async function getAdminByUsername(username) {
    const data = await readData();
    return data.admins.find(a => a.username === username) || null;
}

module.exports = {
    getTeamMembers,
    getTeamMemberById,
    createTeamMember,
    updateTeamMember,
    deleteTeamMember,
    getAdminByUsername
};

