// Ambil data cart dari localStorage atau inisialisasi array kosong
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Fungsi untuk memperbarui tampilan jumlah item di ikon keranjang
function updateCartCount() {
  const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = cartCount;
  }
}

// Fungsi menambahkan produk ke keranjang
function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();

  // Mainkan suara klik
  const clickSound = document.getElementById('add-to-cart-sound');
  if (clickSound) clickSound.play();

  // Tampilkan notifikasi
  let notif = document.getElementById('cart-notif');
  if (!notif) {
    notif = document.createElement('div');
    notif.id = 'cart-notif';
    Object.assign(notif.style, {
      position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
      background: '#2ecc71', color: '#fff', padding: '14px 24px',
      borderRadius: '8px', fontSize: '16px', fontWeight: 'bold',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)', zIndex: 1000, opacity: 0,
      transition: 'opacity 0.3s ease'
    });
    document.body.appendChild(notif);
  }
  notif.textContent = `"${product.name}" berhasil dimasukkan ke keranjang!`;
  notif.style.opacity = '1';
  notif.style.display = 'block';
  setTimeout(() => { notif.style.opacity = '0'; }, 2500);
}

// Event listener tombol "Add to Cart"
document.querySelectorAll('.add-to-cart').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.product-card');
    if (!card) return;

    const id = card.id;
    const name = card.querySelector('h4')?.textContent || 'Produk';
    const priceText = card.querySelector('p')?.textContent || '0';
    const priceClean = priceText.replace(/[^\d]/g, '');
    let price = parseInt(priceClean);

    // Koreksi jika harga terlalu kecil (misalnya '30' → dianggap 30 ribu)
    if (price < 1000) price = price * 1000;

    const image = card.querySelector('img')?.src || '';

    const product = { id, name, price, image };
    addToCart(product);
  });
});

// Fungsi untuk memfilter produk berdasarkan kategori
function filterProducts(category) {
  const products = document.querySelectorAll('.product-card');
  products.forEach((product) => {
    const productCategory = product.getAttribute('data-category');
    product.style.display = (category === 'all' || productCategory === category) ? 'block' : 'none';
  });
}

// Event listener tombol filter kategori
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const selectedCategory = btn.getAttribute('data-category');

    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    filterProducts(selectedCategory);
  });
});

// Jalankan saat halaman dimuat
filterProducts('all');
updateCartCount();

// Event listener untuk pencarian
const searchForm = document.getElementById('search-form');
if (searchForm) {
  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const query = document.getElementById('search-input').value.trim().toLowerCase();
    const products = document.querySelectorAll('.product-card');
    const kategoriButtons = document.querySelectorAll('.filter-btn');
    const katalogSection = document.querySelector('.katalog');

    // Reset
    products.forEach(p => p.style.display = 'none');
    kategoriButtons.forEach(btn => btn.classList.remove('active'));

    if (query === '') {
      products.forEach(p => p.style.display = 'block');
      document.querySelector('.filter-btn[data-category="all"]').classList.add('active');
      katalogSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const categories = ['all', 'classic', 'tart', 'special'];
    if (categories.includes(query)) {
      kategoriButtons.forEach(btn => {
        if (btn.dataset.category === query) {
          btn.classList.add('active');
        }
      });
      if (query === 'all') {
        products.forEach(p => p.style.display = 'block');
      } else {
        products.forEach(p => {
          if (p.dataset.category === query) p.style.display = 'block';
        });
      }
      katalogSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // Cari berdasarkan nama produk
    let foundProduct = null;
    products.forEach(p => {
      const title = p.querySelector('h4').textContent.toLowerCase();
      if (title.includes(query)) {
        p.style.display = 'block';
        foundProduct = p;
      } else {
        p.style.display = 'none';
      }
    });

    if (foundProduct) {
      const kategori = foundProduct.dataset.category;
      kategoriButtons.forEach(btn => {
        if (btn.dataset.category === kategori) btn.classList.add('active');
      });
      katalogSection.scrollIntoView({ behavior: 'smooth' });
      const info = document.getElementById('search-info');
      if (info) info.remove(); // Hapus pesan error sebelumnya kalau ada
    } else {
      let info = document.getElementById('search-info');
      if (!info) {
        info = document.createElement('div');
        info.id = 'search-info';
        info.style.margin = '10px 0';
        info.style.fontWeight = 'bold';
        katalogSection.parentNode.insertBefore(info, katalogSection);
      }
      info.textContent = `Produk dengan nama "${query}" tidak ditemukan.`;
      katalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

