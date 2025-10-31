function selectPayment(method) {
    const allDetails = document.querySelectorAll('#payment-details .detail');
    allDetails.forEach(detail => {
      detail.style.display = 'none';
      detail.classList.remove('show');
    });
  
    const selectedDetail = document.querySelector(`.detail.${method}`);
    if (selectedDetail) {
      selectedDetail.style.display = 'block';
      setTimeout(() => selectedDetail.classList.add('show'), 10); // animasi masuk
  
      // Tampilkan notifikasi
      const notif = document.getElementById('payment-notif');
      notif.textContent = method === 'qris'
        ? 'QRIS dipilih. Silakan scan kode QR.'
        : 'Transfer Bank dipilih. Silakan lakukan transfer ke rekening kami.';
      notif.classList.add('show');
      setTimeout(() => notif.classList.remove('show'), 3000);
    }
  }
  