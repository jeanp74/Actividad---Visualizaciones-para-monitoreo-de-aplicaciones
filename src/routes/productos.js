const express = require('express');
const router = express.Router();
let productos = require('../data/productos');

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const randomDelay = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// GET /api/productos/rapidos - Obtener todos sin demora artificial
router.get('/rapidos', (req, res) => {
    res.json({
        tipo: 'rapido',
        demoraMs: 0,
        data: productos,
    });
});

// GET /api/productos/lentos - Obtener todos con demora artificial
router.get('/lentos', async (req, res) => {
    const demoraMs = randomDelay(1000, 2000);
    await delay(demoraMs);

    res.json({
        tipo: 'lento',
        demoraMs,
        data: productos,
    });
});

router.get('/', async (req, res) => {
    res.json(productos);
});

router.get('/error', async (req, res) => {
    res.status(500).json({ error: 'Error interno del servidor' });
});

// GET /api/productos/:id - Obtener uno
router.get('/:id', (req, res) => {
    const producto = productos.find(p => p.id === parseInt(req.params.id));
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(producto);
});

// POST /api/productos - Crear uno
router.post('/', (req, res) => {
    const { nombre, precio } = req.body;
    if (!nombre || !precio) {
        return res.status(400).json({ error: 'nombre y precio son requeridos' });
    }
    const nuevo = { id: Date.now(), nombre, precio };
    productos.push(nuevo);
    res.status(201).json(nuevo);
});

// PUT /api/productos/:id - Actualizar uno
router.put('/:id', (req, res) => {
    const index = productos.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Producto no encontrado' });

    productos[index] = { ...productos[index], ...req.body };
    res.json(productos[index]);
});

// DELETE /api/productos/:id - Eliminar uno
router.delete('/:id', (req, res) => {
    const index = productos.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Producto no encontrado' });

    const eliminado = productos.splice(index, 1);
    res.json({ mensaje: 'Eliminado', producto: eliminado[0] });
});

module.exports = router;
