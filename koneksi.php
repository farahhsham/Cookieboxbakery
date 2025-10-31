<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "cookieboxbakery";

$koneksi = new mysqli($host, $user, $pass, $db);
if ($koneksi->connect_error) {
    http_response_code(500);
    die(json_encode(["success" => false, "message" => "Koneksi gagal: " . $koneksi->connect_error]));
}
?>