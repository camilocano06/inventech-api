// ================================================
// CONFIGURACIÓN DE CONEXIÓN A LA BASE DE DATOS MYSQL
// ================================================

const mysql = require('mysql2');
require('dotenv').config();

// Crear conexión con los datos del archivo .env
const conexion = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Probar conexión
conexion.connect(err => {
  if (err) {
    console.error('❌ Error al conectar con MySQL:', err);
  } else {
    console.log('✅ Conexión exitosa con la base de datos MySQL');
  }
});

module.exports = conexion;
