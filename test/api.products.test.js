const request = require('supertest');
const express = require('express');

// Simulate server.js API portion
const app = express();
const products = [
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
    price: 120.00,
    description: 'Rich sound, plush comfort, and indigo flair for audiophiles.',
    image: 'https://picsum.photos/seed/headphones/600/400',
  },
  {
    id: 4,
    name: 'Slate Coffee Mug',
    price: 24.50,
    description: 'Start your day with an elegantly crafted slate mug.',
    image: 'https://picsum.photos/seed/mug/600/400',
  },
];
app.get('/api/products', (req, res) => {
  res.json(products);
});

describe('GET /api/products', () => {
  it('responds with a seeded array of products including expected fields', async () => {
    const response = await request(app).get('/api/products');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(4);
    for (const p of response.body) {
      expect(p).toHaveProperty('id');
      expect(p).toHaveProperty('name');
      expect(p).toHaveProperty('price');
      expect(p).toHaveProperty('description');
      expect(p).toHaveProperty('image');
    }
  });
});
