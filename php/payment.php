<?php
require_once '../midtrans-php-master/Midtrans.php';

// Konfigurasi koneksi database
$host = "localhost";
$user = "root";
$pass = "";
$db   = "payment";

$conn = new mysqli($host, $user, $pass, $payment);
if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

// Konfigurasi Midtrans
\Midtrans\Config::$serverKey = 'SB-Mid-server-LjD2n6KgRU-Hy5Erx9_-jYQX';
\Midtrans\Config::$isProduction = false;

// Ambil data dari form
$id_produks = $_POST['id_produk'] ?? [];
$jumlahs = $_POST['jumlah'] ?? [];
$nama = $_POST['nama'] ?? '';
$email = $_POST['email'] ?? '';
$noHp = $_POST['noHp'] ?? '';
$alamat = $_POST['alamat'] ?? '';

// Validasi input array produk dan jumlah
if (empty($id_produks) || empty($jumlahs) || count($id_produks) !== count($jumlahs)) {
    die("Data produk atau jumlah tidak valid.");
}

// Siapkan variabel untuk total harga dan item_details
$total_harga = 0;
$item_details = [];

for ($i = 0; $i < count($id_produks); $i++) {
    $id = $conn->real_escape_string($id_produks[$i]);
    $qty = max(1, (int)$jumlahs[$i]);

    // Ambil data produk dari DB
    $query = $conn->query("SELECT * FROM produk WHERE id_produk = '$id'");
    if ($query->num_rows == 0) {
        die("Produk dengan ID $id tidak ditemukan.");
    }
    $row = $query->fetch_assoc();

    $harga = (float)$row['harga'];
    $nama_produk = $row['nama_produk'];
    $subtotal = $harga * $qty;
    $total_harga += $subtotal;

    $item_details[] = [
        'id' => $id,
        'price' => $harga,
        'quantity' => $qty,
        'name' => $nama_produk
    ];
}

if ($total_harga < 0.01) {
    die("Total harga tidak valid. Pastikan total pembelian minimal Rp0.01");
}

$order_id = 'ORDER-' . rand(10000, 99999);

// Siapkan data transaksi ke Midtrans
$transaction = [
    'transaction_details' => [
        'order_id' => $order_id,
        'gross_amount' => $total_harga
    ],
    'customer_details' => [
        'first_name' => $nama,
        'email' => $email,
        'phone' => $noHp,
        'shipping_address' => [
            'first_name' => $nama,
            'phone' => $noHp,
            'address' => $alamat
        ]
    ],
    'item_details' => $item_details
];

// Dapatkan Snap Token
try {
    $snapToken = \Midtrans\Snap::getSnapToken($transaction);
    echo $snapToken;
} catch (Exception $e) {
    http_response_code(500);
    echo "Gagal mendapatkan token pembayaran: " . $e->getMessage();
}
