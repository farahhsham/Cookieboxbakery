<?php
header("Content-Type: application/json");
$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"];
$email = $data["email"];
$pasword = password_hash($data["pasword"], PASSWORD_DEFAULT); // Enkripsi password

$conn = new mysqli("localhost", "root", "", "cookieboxbakerry");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Koneksi database gagal."]);
    exit;
}

// Cek apakah email sudah terdaftar
$cek = $conn->prepare("SELECT id FROM usercookie WHERE email = ?");
$cek->bind_param("s", $email);
$cek->execute();
$cek->store_result();

if ($cek->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Email sudah terdaftar."]);
    exit;
}

// Simpan user baru
$stmt = $conn->prepare("INSERT INTO users (name, email, pasword) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $name, $email, $pasword);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => "Gagal mendaftar user."]);
}

$conn->close();
?>
