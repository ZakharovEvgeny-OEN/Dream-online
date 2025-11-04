<?php
$host = '127.0.0.1';
$dbname = 'dreamdb';
$user = 'root';
$pass = ''; // если пароль пустой

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Ошибка подключения: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");
?>