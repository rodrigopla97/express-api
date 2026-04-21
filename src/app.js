const express = require('express');
const app = express();

app.use(express.json());

// CORS básico para que funcione desde el browser o Render/Railway
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Rutas
const productsRouter = require('./routes/products');
app.use('/api/products', productsRouter);

// Health check — útil para deploys en Render, Railway, etc.
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'API Express funcionando',
    endpoints: {
      products: '/api/products'
    }
  });
});

// 404 para rutas no definidas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

module.exports = app;
