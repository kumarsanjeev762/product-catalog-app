const request = require('supertest');
const app = require('../server');
const productsRouter = require('../products');

describe('Product Catalog API', () => {
  beforeEach(() => {
    productsRouter._reset();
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

  describe('GET /api/products/:id', () => {
    it('returns a single product by id', async () => {
      const response = await request(app).get('/api/products/1');
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({ id: 1, name: 'Emerald Backpack' });
    });

    it('returns 404 for a non-existent product', async () => {
      const response = await request(app).get('/api/products/999');
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error');
    });

    it('returns 400 for a non-numeric id', async () => {
      const response = await request(app).get('/api/products/not-a-number');
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/health', () => {
    it('responds with ok status', async () => {
      const response = await request(app).get('/api/health');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ status: 'ok' });
    });
  });

  describe('static frontend', () => {
    it('serves the index page', async () => {
      const response = await request(app).get('/');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Product Catalog');
    });

    it('links each product card to its details page', async () => {
      const response = await request(app).get('/app.js');
      expect(response.status).toBe(200);
      expect(response.text).toContain('/product.html?id=');
    });

    it('serves the product details page', async () => {
      const response = await request(app).get('/product.html');
      expect(response.status).toBe(200);
      expect(response.text).toContain('product-detail');
    });

    it('serves the product details script', async () => {
      const response = await request(app).get('/product-detail.js');
      expect(response.status).toBe(200);
      expect(response.text).toContain('product-detail');
    });
  });
});
