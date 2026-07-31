const express = require('express');

const router = express.Router();

// Valid expense states and the transitions allowed between them.
const STATUS = {
  SUBMITTED: 'submitted',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  PAID: 'paid',
};

const ALLOWED_TRANSITIONS = {
  [STATUS.SUBMITTED]: [STATUS.APPROVED, STATUS.REJECTED],
  [STATUS.APPROVED]: [STATUS.PAID],
  [STATUS.REJECTED]: [],
  [STATUS.PAID]: [],
};

let nextId = 4;

// Seeded sample expenses
let expenses = [
  {
    id: 1,
    employee: 'Alice Johnson',
    amount: 45.99,
    description: 'Client lunch meeting',
    status: STATUS.SUBMITTED,
    createdAt: new Date('2024-01-05T09:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-05T09:00:00Z').toISOString(),
  },
  {
    id: 2,
    employee: 'Brian Kim',
    amount: 120.5,
    description: 'Taxi fare for conference travel',
    status: STATUS.APPROVED,
    createdAt: new Date('2024-01-03T14:30:00Z').toISOString(),
    updatedAt: new Date('2024-01-04T10:00:00Z').toISOString(),
  },
  {
    id: 3,
    employee: 'Carla Diaz',
    amount: 899.0,
    description: 'Annual software license renewal',
    status: STATUS.PAID,
    createdAt: new Date('2023-12-20T08:15:00Z').toISOString(),
    updatedAt: new Date('2023-12-28T16:45:00Z').toISOString(),
  },
];

function findExpense(id) {
  return expenses.find((e) => e.id === id);
}

function transition(expense, newStatus) {
  const allowed = ALLOWED_TRANSITIONS[expense.status] || [];
  if (!allowed.includes(newStatus)) {
    return null;
  }
  expense.status = newStatus;
  expense.updatedAt = new Date().toISOString();
  return expense;
}

// GET /expenses - list all expenses
router.get('/', (req, res) => {
  res.json(expenses);
});

// GET /expenses/:id - fetch a single expense
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const expense = findExpense(id);
  if (!expense) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  res.json(expense);
});

// POST /expenses - submit a new expense
router.post('/', (req, res) => {
  const { employee, amount, description } = req.body || {};

  if (!employee || typeof employee !== 'string') {
    return res.status(400).json({ error: 'employee is required and must be a string' });
  }
  if (typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0) {
    return res.status(400).json({ error: 'amount is required and must be a positive number' });
  }
  if (!description || typeof description !== 'string') {
    return res.status(400).json({ error: 'description is required and must be a string' });
  }

  const now = new Date().toISOString();
  const expense = {
    id: nextId++,
    employee,
    amount,
    description,
    status: STATUS.SUBMITTED,
    createdAt: now,
    updatedAt: now,
  };
  expenses.push(expense);
  res.status(201).json(expense);
});

// POST /expenses/:id/approve - approve a submitted expense
router.post('/:id/approve', (req, res) => {
  const id = Number(req.params.id);
  const expense = findExpense(id);
  if (!expense) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  const updated = transition(expense, STATUS.APPROVED);
  if (!updated) {
    return res.status(409).json({
      error: `Cannot approve expense with status '${expense.status}'`,
    });
  }
  res.json(updated);
});

// POST /expenses/:id/reject - reject a submitted expense
router.post('/:id/reject', (req, res) => {
  const id = Number(req.params.id);
  const expense = findExpense(id);
  if (!expense) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  const updated = transition(expense, STATUS.REJECTED);
  if (!updated) {
    return res.status(409).json({
      error: `Cannot reject expense with status '${expense.status}'`,
    });
  }
  res.json(updated);
});

// POST /expenses/:id/pay - mark an approved expense as paid
router.post('/:id/pay', (req, res) => {
  const id = Number(req.params.id);
  const expense = findExpense(id);
  if (!expense) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  const updated = transition(expense, STATUS.PAID);
  if (!updated) {
    return res.status(409).json({
      error: `Cannot mark expense with status '${expense.status}' as paid`,
    });
  }
  res.json(updated);
});

// Exposed for tests to reset in-memory state between test cases.
function _reset() {
  nextId = 4;
  expenses = [
    {
      id: 1,
      employee: 'Alice Johnson',
      amount: 45.99,
      description: 'Client lunch meeting',
      status: STATUS.SUBMITTED,
      createdAt: new Date('2024-01-05T09:00:00Z').toISOString(),
      updatedAt: new Date('2024-01-05T09:00:00Z').toISOString(),
    },
    {
      id: 2,
      employee: 'Brian Kim',
      amount: 120.5,
      description: 'Taxi fare for conference travel',
      status: STATUS.APPROVED,
      createdAt: new Date('2024-01-03T14:30:00Z').toISOString(),
      updatedAt: new Date('2024-01-04T10:00:00Z').toISOString(),
    },
    {
      id: 3,
      employee: 'Carla Diaz',
      amount: 899.0,
      description: 'Annual software license renewal',
      status: STATUS.PAID,
      createdAt: new Date('2023-12-20T08:15:00Z').toISOString(),
      updatedAt: new Date('2023-12-28T16:45:00Z').toISOString(),
    },
  ];
}

module.exports = router;
module.exports.STATUS = STATUS;
module.exports._reset = _reset;
