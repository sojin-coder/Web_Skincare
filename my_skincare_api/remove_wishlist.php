<?php
error_reporting(0);
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

include_once __DIR__ . '/db.php';

try {
    $user_id = isset($_POST['user_id']) ? (int) $_POST['user_id'] : 0;
    $item_id = isset($_POST['wishlist_item_id']) ? (int) $_POST['wishlist_item_id'] : 0;

    if ($item_id > 0 && $user_id > 0) {
        $stmt = $conn->prepare("
            DELETE wi FROM wishlist_items wi
            JOIN wishlists w ON wi.wishlist_id = w.id
            WHERE wi.id = ? AND w.user_id = ?
        ");
        $stmt->bind_param("ii", $item_id, $user_id);
        $stmt->execute();

        echo json_encode(["status" => "success", "message" => "Item removed"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Invalid item ID or user ID"]);
    }
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>