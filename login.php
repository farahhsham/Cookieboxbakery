<?php
header("Content-Type: application/json");
require_once("koneksi.php");

// Ambil data JSON dari body
$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

// Validasi input kosong
if (!$email || !$password) {
    echo json_encode(["success" => false, "message" => "Email dan password harus diisi."]);
    exit;
}

// Cari user berdasarkan email
$stmt = $koneksi->prepare("SELECT name, pasword FROM usercookie WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

// Cek apakah user ditemukan
if ($result->num_rows === 0) {
    echo json_encode(["success" => false, "message" => "Email tidak ditemukan."]);
    exit;
}

$user = $result->fetch_assoc();

// Verifikasi password
if (password_verify($pasword, $user['pasword'])) {
    echo json_encode(["success" => true, "name" => $user['name']]);
} else {
    echo json_encode(["success" => false, "message" => "Pasword salah."]);
}