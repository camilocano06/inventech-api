// ============================================================
// CONTROLADOR: MANEJA REGISTRO, LOGIN Y PERFIL CON JWT
// ============================================================

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const conexion = require('../config/db');
require('dotenv').config();

// ------------------------------------------------------------
// FUNCIÓN: Registrar usuario nuevo
// ------------------------------------------------------------
exports.registrar = async (req, res) => {
  try {
    console.log('🎯 Petición llegó al controlador registrar');
    console.log('📦 Body completo:', req.body);
    console.log('🔍 Campos:', {
      nombre: req.body.nombre,
      correo: req.body.correo,
      contraseña: req.body.contraseña
    });
    
    const { nombre, correo, contraseña } = req.body;

    // ✅ CORREGIDO - Quita el } extra
    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({ error: 'Nombre, correo y contraseña son obligatorios.' });
    }

    // Verificar si ya existe el usuario por CORREO
    const query = 'SELECT * FROM usuarios WHERE correo = ?';
    conexion.query(query, [correo], async (err, resultados) => {
      if (err) {
        console.error('❌ Error en SELECT:', err);
        return res.status(500).json({ error: 'Error en la base de datos.' });
      }

      if (resultados.length > 0) {
        return res.status(400).json({ error: 'El correo ya está registrado.' });
      }

      // Cifrar contraseña
      const hash = await bcrypt.hash(contraseña, 10);

      // Insertar nuevo usuario
      const insert = 'INSERT INTO usuarios (nombre, correo, contraseña) VALUES (?, ?, ?)';
      conexion.query(insert, [nombre, correo, hash], (err, result) => {
        if (err) {
          console.error('❌ Error en INSERT:', err);
          return res.status(500).json({ error: 'Error al registrar usuario.' });
        }
        
        console.log('✅ Usuario registrado con ID:', result.insertId);
        res.json({ mensaje: 'Registro exitoso.' });
      });
    });
  } catch (error) {
    console.error('❌ Error general:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// ------------------------------------------------------------
// FUNCIÓN: Iniciar sesión (devuelve token JWT)
// ------------------------------------------------------------
exports.login = (req, res) => {
  const { correo, contraseña } = req.body; // ← CAMBIA AQUÍ

  if (!correo || !contraseña) { // ← CAMBIA AQUÍ
    return res.status(400).json({ error: 'Correo y contraseña son obligatorios.' });
  }

  // Buscar usuario en BD por CORREO
  const query = 'SELECT * FROM usuarios WHERE correo = ?'; // ← CAMBIA AQUÍ
  conexion.query(query, [correo], async (err, resultados) => { // ← CAMBIA AQUÍ
    if (err) return res.status(500).json({ error: 'Error en la consulta.' });

    if (resultados.length === 0) {
      return res.status(401).json({ error: 'Error en la autenticación.' });
    }

    const usuarioEncontrado = resultados[0];

    // Verificar contraseña
    const contrasenaValida = await bcrypt.compare(contraseña, usuarioEncontrado.contraseña); // ← CAMBIA AQUÍ
    if (!contrasenaValida) {
      return res.status(401).json({ error: 'Error en la autenticación.' });
    }

    // Crear token JWT
    const token = jwt.sign(
      { id: usuarioEncontrado.id, usuario: usuarioEncontrado.nombre }, // ← usa 'nombre' como usuario
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ 
      mensaje: 'Autenticación satisfactoria.', 
      token,
      usuario: usuarioEncontrado.nombre 
    });
  });
};
exports.perfil = (req, res) => {
  res.json({
    mensaje: 'Bienvenido al perfil privado de Inventech.',
    usuario: req.usuario.usuario,
    id: req.usuario.id,
    sistema: 'Inventech - Gestión de Inventarios'
  });
};