const express = require('express');
const app = express();
const productosRoutes = require('./src/routes/productos');
const { metricsMiddleware, metricsText } = require('./src/metrics');

// Middleware para leer JSON en el body
app.use(express.json());
app.use(metricsMiddleware);

// Rutas
app.use('/api/productos', productosRoutes);

app.get('/metrics', (req, res) => {
  res.type('text/plain').send(metricsText());
});

// Ruta raiz
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API funcionando',
    endpoints: {
      principal: '/',
      productosLentos: '/api/productos',
      productosRapidos: '/api/productos/rapidos',
      productosLentosAlias: '/api/productos/lentos',
      metricas: '/metrics',
    },
    estructuras: {
      crearProducto: {
        metodo: 'POST',
        url: '/api/productos',
        body: {
          nombre: 'Monitor',
          precio: 300,
        },
      },
      actualizarProducto: {
        metodo: 'PUT',
        url: '/api/productos/:id',
        ejemploUrl: '/api/productos/1',
        body: {
          nombre: 'Laptop actualizada',
          precio: 1100,
        },
      },
      eliminarProducto: {
        metodo: 'DELETE',
        url: '/api/productos/:id',
        ejemploUrl: '/api/productos/1',
        body: null,
      },
    },
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
