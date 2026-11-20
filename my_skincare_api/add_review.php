<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
require_once __DIR__ . "/db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data['customer_id']) || !isset($data['rating'])) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid data"]);
    exit;
}

$customer_id = $data['customer_id'];
$order_id = $data['order_id'] ?? null;
$product_id = $data['product_id'] ?? null;
$subject = $data['subject'] ?? 'General Feedback';
$message = $data['message'] ?? '';
$rating = $data['rating'];
$status = 'reviewed'; // ឬ 'pending' ប្រសិនបើអ្នកចង់ឱ្យ Admin ពិនិត្យមុន

$stmt = $conn->prepare("INSERT INTO reviews (customer_id, order_id, product_id, subject, message, rating, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("iiissis", $customer_id, $order_id, $product_id, $subject, $message, $rating, $status);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Review added successfully"]);
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Failed to add review: " . $conn->error]);
}
$stmt->close();
$conn->close();
?>