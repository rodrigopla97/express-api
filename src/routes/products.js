const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

// GET /api/products — todos los productos (con filtro opcional por categoria)
router.get('/', (req, res) => {
  const { categoria, disponible } = req.query;

  let result = [...products];

  if (categoria) {
    result = result.filter(p => p.categoria === categoria);
  }

  if (disponible !== undefined) {
    result = result.filter(p => p.disponible === (disponible === 'true'));
  }

  res.json({
    total: result.length,
    data: result
  });
});

// GET /api/products/:id — un producto por ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: `Producto con id ${id} no encontrado` });
  }

  res.json(product);
});

// POST /api/products — crear un nuevo producto
router.post('/', (req, res) => {
  const { nombre, categoria, precio, stock, descripcion } = req.body;

  if (!nombre || !categoria || precio === undefined) {
    return res.status(400).json({ error: 'nombre, categoria y precio son requeridos' });
  }

  const newProduct = {
    id: products.length + 1,
    nombre,
    categoria,
    precio: parseFloat(precio),
    stock: stock ?? 0,
    descripcion: descripcion ?? '',
    disponible: (stock ?? 0) > 0
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id — actualizar un producto
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Producto con id ${id} no encontrado` });
  }

  products[index] = { ...products[index], ...req.body, id };
  res.json(products[index]);
});

// DELETE /api/products/:id — eliminar un producto
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Producto con id ${id} no encontrado` });
  }

  const deleted = products.splice(index, 1)[0];
  res.json({ message: 'Producto eliminado', data: deleted });
});

module.exports = router;
