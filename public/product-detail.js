(function () {
  const detail = document.getElementById('product-detail');
  const status = document.getElementById('status');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
  }

  function renderProduct(product) {
    status.textContent = '';
    detail.innerHTML = `
      <article class="product-detail-card">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
        <div class="product-detail-body">
          <h2>${escapeHtml(product.name)}</h2>
          <p class="product-detail-description">${escapeHtml(product.description)}</p>
          <span class="product-price">$${Number(product.price).toFixed(2)}</span>
        </div>
      </article>`;
  }

  function renderNotFound() {
    status.textContent = 'Product not found.';
    status.classList.add('error');
    detail.innerHTML = '';
  }

  async function loadProduct() {
    const id = getProductId();
    if (!id) {
      renderNotFound();
      return;
    }
    status.textContent = 'Loading product…';
    status.classList.remove('error');
    try {
      const response = await fetch(`/api/products/${encodeURIComponent(id)}`);
      if (response.status === 404) {
        renderNotFound();
        return;
      }
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const product = await response.json();
      renderProduct(product);
    } catch (err) {
      status.textContent = 'Unable to load product. Please try again later.';
      status.classList.add('error');
    }
  }

  loadProduct();
})();
