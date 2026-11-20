<?php
error_reporting(0);
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST");

include_once __DIR__ . '/db.php';

try {
    // 👈 ទទួល user_id ពី React (បើគ្មានទេ ដាក់តម្លៃលំនាំដើមជា 0)
    $user_id = isset($_GET['user_id']) ? (int) $_GET['user_id'] : 0;

    if ($user_id <= 0) {
        echo json_encode(["error" => "Invalid user ID", "items" => []]);
        exit;
    }

    $stmt = $conn->prepare("
        SELECT wi.id, wi.created_at, p.id AS product_id, p.name AS product_name, 
               p.price, p.image AS product_image, p.stock 
        FROM wishlist_items wi
        JOIN wishlists w ON wi.wishlist_id = w.id
        JOIN products p ON wi.product_id = p.id
        WHERE w.user_id = ?
        ORDER BY wi.created_at DESC
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    $items = [];
    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }

    echo json_encode($items);
} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage(), "items" => []]);
}
?>