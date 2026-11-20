<?php
error_reporting(0);
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

include_once __DIR__ . '/db.php'; // កែ Path ឱ្យត្រូវ

try {
    // 👈 ទទួល user_id ពី React ជំនួសការដាក់លេខ 4 ដោយដៃ
    $user_id = isset($_POST['user_id']) ? (int) $_POST['user_id'] : 0;
    $product_id = isset($_POST['product_id']) ? (int) $_POST['product_id'] : 0;

    if ($user_id <= 0) {
        echo json_encode(["status" => "error", "message" => "Please login first."]);
        exit;
    }

    if ($product_id > 0) {
        // ១. ពិនិត្យមើលថាតើ User នេះមាន Wishlist ហើយឬនៅ
        $stmt = $conn->prepare("SELECT id FROM wishlists WHERE user_id = ? LIMIT 1");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        $wishlist = $result->fetch_assoc();

        if ($wishlist) {
            $wishlist_id = $wishlist['id'];
        } else {
            // បង្កើត Wishlist ថ្មី
            $stmt = $conn->prepare("INSERT INTO wishlists (user_id, name) VALUES (?, 'My Wishlist')");
            $stmt->bind_param("i", $user_id);
            $stmt->execute();
            $wishlist_id = $conn->insert_id;
        }

        // ២. ពិនិត្យមើលថាតើ Product នេះមានក្នុង Wishlist ហើយឬនៅ
        $stmt = $conn->prepare("SELECT id FROM wishlist_items WHERE wishlist_id = ? AND product_id = ?");
        $stmt->bind_param("ii", $wishlist_id, $product_id);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows == 0) {
            // បញ្ចូលថ្មី
            $stmt = $conn->prepare("INSERT INTO wishlist_items (wishlist_id, product_id) VALUES (?, ?)");
            $stmt->bind_param("ii", $wishlist_id, $product_id);
            $stmt->execute();
            echo json_encode(["status" => "success", "message" => "Added to wishlist"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Already in wishlist"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Invalid product ID"]);
    }
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>