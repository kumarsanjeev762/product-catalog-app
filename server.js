const express = require('express');
const path = require('path');
const productsRouter = require('./products');
const expensesRouter = require('./expenses');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/products', productsRouter);
app.use('/expenses', expensesRouter);

// Fallback health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Product catalog app listening on port ${PORT}`);
  });
}

module.exports = app;
