const express = require('express');

const router = express.Router();

// Seeded sample products for the catalog skeleton.
const SEED_PRODUCTS = [
  {
    id: 1,
    name: 'Emerald Backpack',
    price: 79.99,
    description: 'A sleek, durable backpack for everyday use. Vibrant emerald accent.',
    image: 'https://picsum.photos/seed/backpack/600/400',
  },
  {
    id: 2,
    name: 'Zinc Smartwatch',
    price: 199.99,
    description: 'Stay connected in style with a modern zinc finish smartwatch.',
    image: 'https://picsum.photos/seed/smartwatch/600/400',
  },
  {
    id: 3,
    name: 'Indigo Headphones',
    price: 120.0,
    description: 'Rich sound, plush comfort, and indigo flair for audiophiles.',
    image: 'https://picsum.photos/seed/headphones/600/400',
  },
  {
    id: 4,
    name: 'Slate Coffee Mug',
    price: 24.5,
    description: 'Start your day with an elegantly crafted slate mug.',
    image: 'https://picsum.photos/seed/mug/600/400',
  },
];

let products = SEED_PRODUCTS.map((p) => ({ ...p }));

function findProduct(id) {
  return products.find((p) => p.id === id);
}

// GET /api/products - list all products
router.get('/', (req, res) => {
  res.json(products);
});

// GET /api/products/:id - fetch a single product
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'id must be a valid integer' });
  }
  const product = findProduct(id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Exposed for tests to reset in-memory state between test cases.
function _reset() {
  products = SEED_PRODUCTS.map((p) => ({ ...p }));
}

module.exports = router;
module.exports._reset = _reset;
