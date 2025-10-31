const productImages = {
  "Berry on Black Cookies": "images/katalog/berry on black.png",
  "Caramel Butter Cookie": "images/katalog/caramel butter.png",
  "Chocolate Chips Cookie": "images/katalog/choco chips.png",
  "Choco Crumbs Cookie": "images/katalog/choco crumbs.png",
  "Cocoa Fudge Cookie": "images/katalog/cocoa fudge.png",
  "Confetti Birthday Cookie": "images/katalog/confetti birthday.png",
  "Cookies & Cream Cookie": "images/katalog/cookies and cream.png",
  "Cranberry Cornflakes": "images/katalog/cranberry cornflakes.png",
  "Frosted Berry Cookies": "images/katalog/froasted berry.png",
  "Lemonade Cookie": "images/katalog/lemonade.png",
  "Matcha Pistachio Cookie": "images/katalog/matcha pistachio.png",
  "Mix Fruit Cookie": "images/katalog/mix fruit.png",
  "Pink Velvet Cookie": "images/katalog/pink velvet.png",
  "Shark Doodle Cookie": "images/katalog/shark doodle.png",
  "Strawberry Swirl Cookie": "images/katalog/strawberry swirl.png",
  "Sunday Surprise Tart": "images/katalog/sunday surprise.png",
  "Vanilla Glazed Cookies": "images/katalog/vanila-glazed.png",
  "Whipped Wonder Tart": "images/katalog/whipped wonder.png",
  "Choco Lava Tart": "images/katalog/Choco Lava Tartlet.png",
  "Fruit Crown Tart": "images/katalog/fruit tart.png"   
};



const VALID_COUPONS = {
  "240117": 0.1
};

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
}


function loadCart() {
  const cartItemsElement = document.getElementById('cart-items');
  if (!cartItemsElement) return;

  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cartItemsElement.innerHTML = '';

  cart.forEach((product, index) => {
    const price = parseInt(product.price); // sudah angka
    const quantity = product.quantity || 1;

    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');
    cartItem.dataset.id = index;
    cartItem.dataset.price = price;
    cartItem.dataset.quantity = quantity;

    cartItem.innerHTML = `
      <input type="checkbox" class="product-check" onchange="updateSummary()" checked>
      <img src="${productImages[product.name] || 'images/default.jpg'}" alt="${product.name}">
      <div class="item-info">
        <h4>${product.name}</h4>
        <p>Harga: ${formatRupiah(price)}</p>
      </div>
      <div class="item-actions">
        <button onclick="updateQuantity(this, -1)">-</button>
        <span class="quantity">${quantity}</span>
        <button onclick="updateQuantity(this, 1)">+</button>
        <button onclick="removeItem(this)">Hapus</button>
      </div>
      <strong class="item-total">${formatRupiah(price * quantity)}</strong>
    `;
    cartItemsElement.appendChild(cartItem);
  });
}

function saveUpdatedCartToLocalStorage() {
  const cart = [];
  document.querySelectorAll('.cart-item').forEach(item => {
    const name = item.querySelector('h4').innerText;
    const price = parseInt(item.dataset.price);
    const quantity = parseInt(item.dataset.quantity) || 1;

    cart.push({ name, price, quantity });
  });
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateQuantity(button, delta) {
  const item = button.closest('.cart-item');
  const quantityEl = item.querySelector('.quantity');
  let quantity = parseInt(quantityEl.textContent) + delta;

  if (quantity <= 0) {
    item.classList.add('removing');
    setTimeout(() => {
      item.remove();
      saveUpdatedCartToLocalStorage();
      updateSummary();
    }, 300);
  } else {
    quantityEl.textContent = quantity;
    item.dataset.quantity = quantity;
    const price = parseInt(item.dataset.price);
    item.querySelector('.item-total').textContent = formatRupiah(price * quantity);
    saveUpdatedCartToLocalStorage();
    updateSummary();
  }
}

function removeItem(button) {
  const item = button.closest('.cart-item');
  item.classList.add('removing');
  setTimeout(() => {
    item.remove();
    saveUpdatedCartToLocalStorage();
    updateSummary();
  }, 300);
}

function updateSummary() {
  let total = 0;
  let count = 0;

  document.querySelectorAll('.cart-item').forEach(item => {
    const checkbox = item.querySelector('.product-check');
    if (checkbox && checkbox.checked) {
      const price = parseInt(item.dataset.price);
      const quantity = parseInt(item.dataset.quantity);
      total += price * quantity;
      count += quantity;
    }
  });

  const discount = parseFloat(localStorage.getItem('coupon-discount')) || 0;
  const discountedTotal = Math.round(total * (1 - discount));

  const itemCount = document.getElementById('item-count');
  const originalPriceEl = document.getElementById('original-price');
  const totalPriceEl = document.getElementById('total-price');

  if (itemCount) itemCount.innerText = count;
  if (originalPriceEl) {
    originalPriceEl.innerText = formatRupiah(total);
    originalPriceEl.style.textDecoration = discount > 0 ? 'line-through' : 'none';
    originalPriceEl.style.color = discount > 0 ? '#999' : '';
  }
  if (totalPriceEl) totalPriceEl.innerText = formatRupiah(discountedTotal);
}

function clearAll() {
  const items = document.querySelectorAll('.cart-item');
  items.forEach(item => item.classList.add('removing'));
  setTimeout(() => {
    document.getElementById('cart-items').innerHTML = '';
    localStorage.setItem('cart', '[]');
    localStorage.removeItem('coupon-discount');
    updateSummary();
  }, 310);
}

function applyCoupon() {
  const code = document.getElementById('coupon-code').value.trim();
  if (VALID_COUPONS[code]) {
    localStorage.setItem('coupon-discount', VALID_COUPONS[code]);
    document.getElementById('coupon-notification').innerText = `✅ Anda Mendapatkan Kupon Diskon ${VALID_COUPONS[code] * 100}%!`;
    document.getElementById('apply-btn').style.display = 'none';
    document.getElementById('remove-btn').style.display = 'block';
    updateSummary();
  } else {
    alert('Kode kupon tidak valid.');
  }
}

function removeCoupon() {
  localStorage.removeItem('coupon-discount');
  document.getElementById('coupon-code').value = '';
  document.getElementById('coupon-notification').innerText = '';
  document.getElementById('apply-btn').style.display = 'block';
  document.getElementById('remove-btn').style.display = 'none';
  updateSummary();
}

function restoreCouponUI() {
  const discount = localStorage.getItem('coupon-discount');
  if (discount) {
    document.getElementById('coupon-notification').innerText = `✅ Anda Mendapatkan Kupon Diskon ${parseFloat(discount) * 100}%!`;
    document.getElementById('apply-btn').style.display = 'none';
    document.getElementById('remove-btn').style.display = 'block';
  }
}

function checkout() {
  const checkedItems = [...document.querySelectorAll('.cart-item')].filter(item => item.querySelector('.product-check').checked);
  if (checkedItems.length === 0) {
    alert("Silakan pilih setidaknya satu produk sebelum checkout.");
    return;
  }

  const nama = prompt("Masukkan nama Anda:");
  const email = prompt("Masukkan email Anda:");
  const noHp = prompt("Masukkan nomor HP Anda:");
  const alamat = prompt("Masukkan alamat Anda:");

  if (!nama || !email || !noHp || !alamat) {
    alert("Lengkapi semua data untuk lanjut.");
    return;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Email tidak valid.");
    return;
  }

  if (!/^\d{10,15}$/.test(noHp)) {
    alert("Nomor HP tidak valid.");
    return;
  }

  const form = document.createElement("form");
  form.method = "POST";
  form.action = "payment.php";

  const userData = { nama, email, noHp, alamat };
  Object.entries(userData).forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = value;
    form.appendChild(input);
  });

  checkedItems.forEach(item => {
    const id = item.dataset.id;
    const jumlah = item.dataset.quantity;

    const inputId = document.createElement("input");
    inputId.type = "hidden";
    inputId.name = "id_produk[]";
    inputId.value = id;
    form.appendChild(inputId);

    const inputJumlah = document.createElement("input");
    inputJumlah.type = "hidden";
    inputJumlah.name = "jumlah[]";
    inputJumlah.value = jumlah;
    form.appendChild(inputJumlah);
  });

  document.body.appendChild(form);
  form.submit();
}

document.addEventListener('DOMContentLoaded', () => {
  restoreCouponUI();
  loadCart();
  updateSummary();

  const checkoutBtn = document.getElementById('checkout-button');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', checkout);
  }
});






