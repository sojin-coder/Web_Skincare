<?php
// ... (Connection & Headers)

$data = json_decode(file_get_contents("php://input"), true);

// ១. បញ្ចូលចូល Table orders
$stmt = $conn->prepare("INSERT INTO orders (customer_id, order_number, total_amount, discount_amount, final_amount, payment_status, shipping_address) VALUES (?, ?, ?, ?, ?, ?, ?)");
$order_number = "ORD-" . time(); // បង្កើតលេខ Order
$stmt->bind_param("isdddss", $data['customer_id'], $order_number, $data['total_amount'], $data['discount_amount'], $data['final_amount'], "pending", $data['shipping_address']);
$stmt->execute();
$order_id = $conn->insert_id; // យក ID ដែលទើបបញ្ចូល

// ២. បញ្ចូលចូល Table order_items (Loop តាមទំនិញនីមួយៗ)
$stmt_item = $conn->prepare("INSERT INTO order_items (order_id, product_id, quantity, price, subtotal) VALUES (?, ?, ?, ?, ?)");
foreach ($data['items'] as $item) {
    $subtotal = $item['price'] * $item['quantity'];
    $stmt_item->bind_param("iiidd", $order_id, $item['id'], $item['quantity'], $item['price'], $subtotal);
    $stmt_item->execute();
}

echo json_encode(["status" => "success", "message" => "Order created"]);
?>