<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
require_once "db.php";

$method = $_SERVER["REQUEST_METHOD"];

switch ($method) {
    case "GET":
        $result = $conn->query("SELECT * FROM products");
        $products = $result->fetch_all(MYSQLI_ASSOC);
        echo json_encode($products);
        break;

    case "POST":
        $data = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("INSERT INTO products (title, description, price, old_price, category, image) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssddss", $data['title'], $data['description'], $data['price'], $data['old_price'], $data['category'], $data['image']);
        $stmt->execute();
        echo json_encode(["status" => "success"]);
        break;
}
?>