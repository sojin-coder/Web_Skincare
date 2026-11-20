<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/db.php";

// ទទួល product_id ពី URL
$product_id = isset($_GET['product_id']) ? $_GET['product_id'] : null;

if (!$product_id) {
    http_response_code(400);
    echo json_encode(["error" => "Product ID is required"]);
    exit;
}

// ទាញយក Review ដែលមាន status = 'reviewed' និង join ជាមួយ Table users ដើម្បីយកឈ្មោះ
$sql = "SELECT r.*, u.name as user_name 
        FROM reviews r 
        JOIN users u ON r.customer_id = u.id 
        WHERE r.product_id = ? AND r.status = 'reviewed' 
        ORDER BY r.created_at DESC";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $product_id);
$stmt->execute();
$result = $stmt->get_result();

$reviews = [];
while ($row = $result->fetch_assoc()) {
    $reviews[] = $row;
}

echo json_encode($reviews);
$conn->close();
?>