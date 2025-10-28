// ============================================================
// SERVIDOR PRINCIPAL DE LA APLICACIÓN
// ============================================================

const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// 🔍 MIDDLEWARE DE DEBUG DETALLADO
app.use((req, res, next) => {
  console.log('=== NUEVA PETICIÓN ===');
  console.log('Método:', req.method);
  console.log('URL:', req.url);
  console.log('Content-Type:', req.headers['content-type']);
  console.log('Body raw:', req.body);
  next();
});

app.use(bodyParser.json());

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes'); // ← NUEVA IMPORTACIÓN

// Usar las rutas bajo el prefijo /api
app.use('/api', authRoutes);
app.use('/api', productRoutes); // ← NUEVA RUTA

// Ruta de prueba mejorada
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API REST funcionando correctamente',
    estudiante: 'Camilo Cano Sossa',
    evidencia: 'AA5-EV02 - SENA',
    endpoints: {
      autenticacion: {
        registro: 'POST /api/registro',
        login: 'POST /api/login', 
        perfil: 'GET /api/perfil (requiere token)'
      },
      productos: {
        listar: 'GET /api/productos (requiere token)',
        crear: 'POST /api/productos (requiere token)',
        obtener: 'GET /api/productos/:id (requiere token)',
        actualizar: 'PUT /api/productos/:id (requiere token)',
        eliminar: 'DELETE /api/productos/:id (requiere token)'
      }
    }
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: 'La ruta solicitada no existe en este servidor'
  });
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📚 Endpoints disponibles:`);
  console.log(`   🔐 Autenticación: http://localhost:${PORT}/api/registro`);
  console.log(`   📦 Productos: http://localhost:${PORT}/api/productos`);
  console.log(`   📋 Documentación: http://localhost:${PORT}/`);
});