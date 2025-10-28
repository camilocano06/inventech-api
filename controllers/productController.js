// ============================================================
// RUTAS: CRUD DE PRODUCTOS
// ============================================================

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación
router.get('/productos', authMiddleware.verificarToken, productController.obtenerProductos);
router.get('/productos/:id', authMiddleware.verificarToken, productController.obtenerProducto);
router.post('/productos', authMiddleware.verificarToken, productController.crearProducto);
router.put('/productos/:id', authMiddleware.verificarToken, productController.actualizarProducto);
router.delete('/productos/:id', authMiddleware.verificarToken, productController.eliminarProducto);

module.exports = router;