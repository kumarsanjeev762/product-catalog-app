const request = require('supertest');
const express = require('express');
const expensesRouter = require('../expenses');

function buildApp() {
  const app = express();
  app.use(express.json());
  app.use('/expenses', expensesRouter);
  return app;
}

describe('Expense approval API', () => {
  let app;

  beforeEach(() => {
    expensesRouter._reset();
    app = buildApp();
  });

  describe('GET /expenses', () => {
    it('responds with the 3 seeded expenses including expected fields', async () => {
      const response = await request(app).get('/expenses');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(3);
      for (const e of response.body) {
        expect(e).toHaveProperty('id');
        expect(e).toHaveProperty('employee');
        expect(e).toHaveProperty('amount');
        expect(e).toHaveProperty('description');
        expect(e).toHaveProperty('status');
        expect(e).toHaveProperty('createdAt');
        expect(e).toHaveProperty('updatedAt');
      }
    });
  });

  describe('POST /expenses', () => {
    it('submits a new expense with status "submitted"', async () => {
      const response = await request(app).post('/expenses').send({
        employee: 'Dana White',
        amount: 55.25,
        description: 'Office supplies',
      });
      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        employee: 'Dana White',
        amount: 55.25,
        description: 'Office supplies',
        status: 'submitted',
      });

      const list = await request(app).get('/expenses');
      expect(list.body.length).toBe(4);
    });

    it('rejects submission missing required fields', async () => {
      const response = await request(app).post('/expenses').send({ employee: 'Missing Fields' });
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('rejects submission with a non-positive amount', async () => {
      const response = await request(app).post('/expenses').send({
        employee: 'Eve Adams',
        amount: -10,
        description: 'Invalid expense',
      });
      expect(response.status).toBe(400);
    });
  });

  describe('POST /expenses/:id/approve', () => {
    it('approves a submitted expense', async () => {
      const response = await request(app).post('/expenses/1/approve');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('approved');
    });

    it('returns 404 for a non-existent expense', async () => {
      const response = await request(app).post('/expenses/999/approve');
      expect(response.status).toBe(404);
    });

    it('returns 409 when approving an already-paid expense', async () => {
      const response = await request(app).post('/expenses/3/approve');
      expect(response.status).toBe(409);
    });
  });

  describe('POST /expenses/:id/reject', () => {
    it('rejects a submitted expense', async () => {
      const response = await request(app).post('/expenses/1/reject');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('rejected');
    });

    it('returns 409 when rejecting an already-approved expense', async () => {
      const response = await request(app).post('/expenses/2/reject');
      expect(response.status).toBe(409);
    });
  });

  describe('POST /expenses/:id/pay', () => {
    it('marks an approved expense as paid', async () => {
      const response = await request(app).post('/expenses/2/pay');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('paid');
    });

    it('returns 409 when paying a submitted (not yet approved) expense', async () => {
      const response = await request(app).post('/expenses/1/pay');
      expect(response.status).toBe(409);
    });

    it('returns 409 when paying an already-paid expense', async () => {
      const response = await request(app).post('/expenses/3/pay');
      expect(response.status).toBe(409);
    });
  });

  describe('full lifecycle', () => {
    it('takes a new expense from submission through payment', async () => {
      const submitRes = await request(app).post('/expenses').send({
        employee: 'Frank Lee',
        amount: 300,
        description: 'Team offsite venue deposit',
      });
      const id = submitRes.body.id;

      const approveRes = await request(app).post(`/expenses/${id}/approve`);
      expect(approveRes.body.status).toBe('approved');

      const payRes = await request(app).post(`/expenses/${id}/pay`);
      expect(payRes.body.status).toBe('paid');
    });
  });
});
