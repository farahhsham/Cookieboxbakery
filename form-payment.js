document.addEventListener('DOMContentLoaded', function () {
  const paymentForm = document.getElementById('payment-form');
  const totalHargaInput = document.getElementById('total_harga_input');
  const finalTotalDisplay = document.getElementById('final-total-display');
  const hiddenInputsContainer = document.createElement('div');
  hiddenInputsContainer.id = 'hidden-inputs-container';
  paymentForm.appendChild(hiddenInputsContainer);

  // Ambil cart dari localStorage
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  // Hitung total harga & tampilkan
  let totalHarga = 0;
  cart.forEach(item => {
    const qty = item.quantity || 1;
    totalHarga += item.price * qty;
  });
  totalHargaInput.value = totalHarga.toFixed(2); // untuk dikirim ke backend
  finalTotalDisplay.textContent = `Total Harga: Rp${totalHarga.toLocaleString('id-ID')}`;

  // Submit form
  paymentForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Bersihkan input hidden lama
    hiddenInputsContainer.innerHTML = '';

    // Tambahkan input tersembunyi untuk id_produk[] dan jumlah[]
    cart.forEach(item => {
      const inputId = document.createElement('input');
      inputId.type = 'hidden';
      inputId.name = 'id_produk[]';
      inputId.value = item.id;
      hiddenInputsContainer.appendChild(inputId);

      const inputQty = document.createElement('input');
      inputQty.type = 'hidden';
      inputQty.name = 'jumlah[]';
      inputQty.value = item.quantity || 1;
      hiddenInputsContainer.appendChild(inputQty);
    });

    // Kirim data form via fetch
    const formData = new FormData(paymentForm);

    fetch('php/payment.php', {
      method: 'POST',
      body: formData
    })
      .then(response => response.text())
      .then(snapToken => {
        if (!snapToken || snapToken.includes('error') || snapToken.length < 10) {
          alert("❌ Gagal mendapatkan Snap Token.\n" + snapToken);
          return;
        }

        // Panggil Midtrans Snap
        window.snap.pay(snapToken, {
          onSuccess: function (result) {
            alert("✅ Pembayaran berhasil!");
            localStorage.removeItem('cart');
            window.location.href = "success.html";
          },
          onPending: function (result) {
            alert("⏳ Menunggu pembayaran...");
            console.log(result);
          },
          onError: function (result) {
            alert("❌ Terjadi kesalahan saat pembayaran.");
            console.log(result);
          },
          onClose: function () {
            alert("⚠️ Kamu menutup popup pembayaran.");
          }
        });
      })
      .catch(error => {
        alert("❌ Terjadi kesalahan saat menghubungi server.");
        console.error(error);
      });
  });
});
