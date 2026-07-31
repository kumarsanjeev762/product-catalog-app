(function () {
  const grid = document.getElementById('product-grid');
  const status = document.getElementById('status');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderProducts(products) {
    if (!products.length) {
      status.textContent = 'No products available.';
      return;
    }
    status.textContent = '';
    grid.innerHTML = products
      .map(
        (p) => `
        <a class="product-card-link" href="/product.html?id=${encodeURIComponent(p.id)}">
          <article class="product-card">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <div class="product-card-body">
              <h2>${escapeHtml(p.name)}</h2>
              <p>${escapeHtml(p.description)}</p>
              <span class="product-price">$${Number(p.price).toFixed(2)}</span>
            </div>
          </article>
        </a>`
      )
      .join('');
  }

  async function loadProducts() {
    status.textContent = 'Loading products…';
    status.classList.remove('error');
    try {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const products = await response.json();
      renderProducts(products);
    } catch (err) {
      status.textContent = 'Unable to load products. Please try again later.';
      status.classList.add('error');
    }
  }

  loadProducts();
})();
