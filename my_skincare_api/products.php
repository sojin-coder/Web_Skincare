<?php

ini_set('display_errors', 0);
error_reporting(E_ALL);

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/db.php";

// 👇 ប្រើ LEFT JOIN ដើម្បីទាញយកឈ្មោះពី Table categories
$sql = "SELECT 
            p.id, 
            p.name, 
            p.description, 
            p.price, 
            p.stock, 
            p.image AS image_url, 
            c.name AS category_name, 
            p.is_best_seller,
            p.is_monthly_best,
            p.created_at
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id";

$result = $conn->query($sql);

if (!$result) {
    http_response_code(500);
    echo json_encode(["error" => "SQL Error: " . $conn->error]);
    exit;
}

$products = [];
while ($row = $result->fetch_assoc()) {
    // បើគ្មានឈ្មោះ category ទេ សូមដាក់ឈ្មោះលំនាំដើម
    if (empty($row['category_name'])) {
        $row['category_name'] = "Uncategorized";
    }
    $products[] = $row;
}

echo json_encode($products);
$conn->close();
?>