<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

require_once __DIR__ . "/db.php";

// ទាញយក Promotion ដែលកំពុងសកម្ម
$sql = "SELECT * FROM promotions WHERE status = 'active' ORDER BY created_at DESC";
$result = $conn->query($sql);

if (!$result) {
    http_response_code(500);
    echo json_encode(["error" => "SQL Error: " . $conn->error]);
    exit;
}

$promotions = [];
while ($row = $result->fetch_assoc()) {
    // 👇 ទាញយក Product ដែលភ្ជាប់ជាមួយ Promotion នេះ
    $promoId = $row['id'];

    $productSql = "SELECT p.id, p.name, p.description, p.price, p.stock, p.image AS image_url 
                   FROM products p
                   INNER JOIN promotion_product pp ON p.id = pp.product_id
                   WHERE pp.promotion_id = ?";

    $stmt = $conn->prepare($productSql);
    $stmt->bind_param("i", $promoId);
    $stmt->execute();
    $productResult = $stmt->get_result();

    $products = [];
    while ($prodRow = $productResult->fetch_assoc()) {
        $products[] = $prodRow;
    }

    $row['products'] = $products; // ភ្ជាប់ Product ទៅក្នុង Promotion
    $promotions[] = $row;
}

echo json_encode($promotions);
$conn->close();
?>