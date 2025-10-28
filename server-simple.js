// ============================================================
// SERVIDOR SIMPLIFICADO - PARA ENTREGA SENA
// ============================================================

const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());

// Solo módulo de autenticación (que sabemos funciona)
const authRoutes = require('./routes/authRoutes');
app.use('/api', authRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    sistema: 'Inventech - Gestión de Inventarios',
    modulo: 'Autenticación de Usuarios',
    estado: '✅ Operativo',
    endpoints: {
      'Registrar usuario': 'POST /api/registro',
      'Iniciar sesión': 'POST /api/login',
      'Ver perfil': 'GET /api/perfil'
    },
 
  });
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📋 Endpoints disponibles:`);
  console.log(`   🔐 Registro: http://localhost:${PORT}/api/registro`);
  console.log(`   🔐 Login: http://localhost:${PORT}/api/login`);
  console.log(`   📋 Info: http://localhost:${PORT}/`);
});