const express = require('express');
const path = require('path');
const expensesRouter = require('./expenses');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Seeded products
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

app.use(express.static(path.join(__dirname, 'public')));

// API route
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Expense approval API routes
app.use('/expenses', expensesRouter);

// UI route
app.get('/', (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Product Catalog</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              accent: '#6366F1' // indigo
            },
          }
        }
      }
    </script>
    <style>body { background-color: #F8FAFC; }</style>
  </head>
  <body class="min-h-screen bg-slate-50 text-slate-900">
    <nav class="sticky top-0 bg-white border-b border-slate-200 shadow-sm z-10 flex items-center h-16 px-6">
      <div class="font-semibold text-2xl text-accent">Product Catalog</div>
      <div class="ml-auto">
        <a href="/" class="text-accent font-medium px-3 py-1 rounded-md hover:bg-accent/10 transition">Home</a>
      </div>
    </nav>
    <main class="flex items-start justify-center min-h-[calc(100vh-4rem)]">
      <div class="max-w-6xl w-full px-6 py-10 mt-2">
        <div class="mb-6">
          <h1 class="text-3xl font-bold mb-2">Featured Products</h1>
          <p class="text-slate-500 text-lg">Explore our curated catalog built with polished UI & expressive API.</p>
        </div>
        <div id="product-list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Cards injected here -->
        </div>
        <div id="loading" class="mt-10 flex justify-center text-slate-400 text-lg">Loading products...</div>
        <div id="error" class="mt-10 hidden flex justify-center text-red-500 font-bold text-lg">Failed to load products 😢</div>
        <div id="empty" class="mt-10 hidden flex justify-center text-slate-500 text-lg">No products found.</div>
      </div>
    </main>
    <script>
    async function loadProducts() {
      const loading = document.getElementById('loading');
      const error = document.getElementById('error');
      const empty = document.getElementById('empty');
      const container = document.getElementById('product-list');
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error("response");
        const products = await res.json();
        loading.style.display = 'none';
        if (!products.length) {
          empty.style.display = '';
          return;
        }
        products.forEach(product => {
          const card = document.createElement('div');
          card.className = \`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition p-5 flex flex-col\`;
          card.innerHTML = \`
            <div class="aspect-w-3 aspect-h-2 mb-4 rounded-xl overflow-hidden bg-slate-100">
              <img src="\${product.image}"
                alt="\${product.name}"
                class="w-full h-48 object-cover rounded-xl"
                onerror="this.src='https://picsum.photos/seed/default/600/400';" />
            </div>
            <div class="flex-1">
              <h2 class="text-xl font-semibold mb-1">\${product.name}</h2>
              <div class="mb-2">
                <span class="inline-block bg-accent text-white text-xs font-semibold px-2 py-0.5 rounded">\${product.price.toLocaleString('en-US',{style:'currency',currency:'USD'})}</span>
              </div>
              <div class="text-slate-500 text-sm mb-2">\${product.description}</div>
            </div>
          \`;
          container.appendChild(card);
        });
      } catch(e) {
        loading.style.display = 'none';
        error.style.display = '';
      }
    }
    document.addEventListener('DOMContentLoaded', loadProducts);
    </script>
  </body>
  </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Product catalog app running: http://localhost:${PORT}`);
});
