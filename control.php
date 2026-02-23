<?php
$koneksi = new mysqli("localhost", "root", "", "smart-home");

$data = json_decode(file_get_contents("php://input"), true);
$nama = $data['nama_perangkat'];
$status = $data['status'];

// Cek id perangkat
$stmt = $koneksi->prepare("SELECT id_perangkat FROM perangkat WHERE nama_perangkat=?");
$stmt->bind_param("s", $nama);
$stmt->execute();
$result = $stmt->get_result()->fetch_assoc();

if ($result) {
    $id = $result['id_perangkat'];
    $stmt = $koneksi->prepare("INSERT INTO log_aktivitas (id_perangkat, status_perangkat, waktu_akses) VALUES (?, ?, NOW())");
    $stmt->bind_param("is", $id, $status);
    $stmt->execute();
}
?>
