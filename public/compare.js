(function () {
  const list = document.getElementById('compare-list');
  const status = document.getElementById('status');
  const selected = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function navigateToComparison() {
    const [left, right] = selected;
    window.location.href = `/compare?left=${encodeURIComponent(left)}&right=${encodeURIComponent(right)}`;
  }

  function updateCheckboxStates() {
    const checkboxes = list.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((checkbox) => {
      if (selected.length >= 2 && !selected.includes(checkbox.value)) {
        checkbox.disabled = true;
      } else {
        checkbox.disabled = false;
      }
    });
  }

  function handleChange(event) {
    const checkbox = event.target;
    const id = checkbox.value;
    if (checkbox.checked) {
      if (!selected.includes(id)) {
        selected.push(id);
      }
    } else {
      const index = selected.indexOf(id);
      if (index !== -1) {
        selected.splice(index, 1);
      }
    }
    updateCheckboxStates();
    if (selected.length === 2) {
      navigateToComparison();
    }
  }

  function renderProducts(products) {
    if (!products.length) {
      status.textContent = 'No products available.';
      return;
    }
    status.textContent = 'Select exactly two products to compare.';
    list.innerHTML = products
      .map(
        (p) => `
        <article class="product-card">
          <label>
            <input type="checkbox" name="compare-product" value="${escapeHtml(p.id)}" />
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <div class="product-card-body">
              <h2>${escapeHtml(p.name)}</h2>
              <p>${escapeHtml(p.description)}</p>
              <span class="product-price">$${Number(p.price).toFixed(2)}</span>
            </div>
          </label>
        </article>`
      )
      .join('');
    list.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
      checkbox.addEventListener('change', handleChange);
    });
  }

  async function loadProducts() {
    status.textContent = 'Loading products…';
    status.classList.remove('error');
    try {
      const response = await fetch('/products');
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
