// ============================================================
// MIDDLEWARE: VERIFICAR TOKEN JWT PARA RUTAS PROTEGIDAS
// ============================================================

const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.verificarToken = (req, res, next) => {
  // Leemos el token desde los encabezados HTTP
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).json({ error: 'Token no proporcionado.' });
  }

  // Verificar validez del token
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: 'Token inválido o expirado.' });
    }

    // Guardar info del token en el request
    req.usuario = decoded;
    next(); // Continuar hacia la ruta
  });
};
