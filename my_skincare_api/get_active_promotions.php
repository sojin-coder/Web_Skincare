<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/db.php";

$today = date('Y-m-d');
$promotions = [];

try {

    // Step 1: Get active promotions
    $stmt = $conn->prepare("
        SELECT *
        FROM promotions
        WHERE status = 'active'
        AND end_date >= ?
    ");

    if (!$stmt) {
        throw new Exception("Promotion SQL Error: " . $conn->error);
    }

    $stmt->bind_param("s", $today);
    $stmt->execute();

    $result = $stmt->get_result();

    // Step 2: Get products for each promotion
    while ($promo = $result->fetch_assoc()) {

        $promo_id = (int) $promo['id'];

        $stmt_products = $conn->prepare("
            SELECT p.*
            FROM products p
            INNER JOIN promotion_product pp
                ON p.id = pp.product_id
            WHERE pp.promotion_id = ?
        ");

        if (!$stmt_products) {
            throw new Exception("Product SQL Error: " . $conn->error);
        }

        $stmt_products->bind_param("i", $promo_id);
        $stmt_products->execute();

        $result_products = $stmt_products->get_result();

        $products = [];

        while ($product = $result_products->fetch_assoc()) {
            $products[] = $product;
        }

        $promo['products'] = $products;

        $promotions[] = $promo;

        $stmt_products->close();
    }

    $stmt->close();

    echo json_encode($promotions);

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        "error" => $e->getMessage()
    ]);
}

$conn->close();

?>