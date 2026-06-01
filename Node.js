const cart = {};

  function openCart() {
    document.getElementById('cartOverlay').classList.add('open');
    document.getElementById('cartDrawer').classList.add('open');
  }

  function closeCart() {
    document.getElementById('cartOverlay').classList.remove('open');
    document.getElementById('cartDrawer').classList.remove('open');
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
  }

  function toggleCart(id, name, price, value) {
    if (cart[id]) {
      delete cart[id];
      showToast('◈ Removed: ' + name);
    } else {
      cart[id] = { name, price, value };
      showToast('✓ Added: ' + name);
      openCart();
    }
    renderCart();
    updateButtons();
  }

  function updateButtons() {
    const ids = ['spawn','apex','legend'];
    ids.forEach(id => {
      const btn = document.getElementById('btn-' + id);
      const lbl = document.getElementById('btn-' + id + '-label');
      if (!btn) return;
      if (cart[id]) {
        btn.classList.add('in-cart');
        lbl.textContent = '✓ In Cart';
      } else {
        btn.classList.remove('in-cart');
        lbl.textContent = '+ Add to Cart';
      }
    });
  }

  function renderCart() {
    const keys = Object.keys(cart);
    const empty = document.getElementById('cartEmpty');
    const itemsEl = document.getElementById('cartItems');
    const foot = document.getElementById('cartFoot');
    const countEl = document.getElementById('cartCount');

    countEl.textContent = keys.length;
    if (keys.length > 0) {
      countEl.classList.add('has-items');
    } else {
      countEl.classList.remove('has-items');
    }

    if (keys.length === 0) {
      empty.style.display = '';
      itemsEl.innerHTML = '';
      foot.style.display = 'none';
      return;
    }

    empty.style.display = 'none';
    foot.style.display = '';

    let total = 0, savedTotal = 0;
    let html = '';
    keys.forEach(id => {
      const item = cart[id];
      total += item.price;
      savedTotal += (item.value - item.price);
      html += `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-sub">Save ₹${(item.value - item.price).toLocaleString('en-IN')} vs retail</div>
          </div>
          <div class="cart-item-price">₹${item.price}</div>
          <button class="cart-item-remove" onclick="toggleCart('${id}','${item.name}',${item.price},${item.value})">✕</button>
        </div>`;
    });
    itemsEl.innerHTML = html;
    document.getElementById('cartTotal').textContent = '₹' + total.toLocaleString('en-IN');
    document.getElementById('cartSavings').textContent = 'You save ₹' + savedTotal.toLocaleString('en-IN') + ' vs retail prices';
  }

  function clearCart() {
    Object.keys(cart).forEach(k => delete cart[k]);
    renderCart();
    updateButtons();
    showToast('◈ Cart cleared');
  }

  function checkout() {
    const keys = Object.keys(cart);
    if (keys.length === 0) return;
    showToast('⚡ Processing your order...');
    setTimeout(() => {
      clearCart();
      closeCart();
      showToast('✓ Order placed! Welcome to MVIDIA.');
    }, 1800);
  }

  renderCart();
