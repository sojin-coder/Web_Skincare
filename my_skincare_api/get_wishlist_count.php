<?php
error_reporting(0);
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once __DIR__ . '/db.php';

try {
    $user_id = isset($_GET['user_id']) ? (int) $_GET['user_id'] : 0;

    if ($user_id <= 0) {
        echo json_encode(["count" => 0]);
        exit;
    }

    $stmt = $conn->prepare("
        SELECT COUNT(wi.id) AS total 
        FROM wishlist_items wi
        JOIN wishlists w ON wi.wishlist_id = w.id
        WHERE w.user_id = ?
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();

    echo json_encode(["count" => (int) $row['total']]);
} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage(), "count" => 0]);
}
?>