<?php
// អនុញ្ញាតឱ្យគ្រប់ Domain ចូលមកបាន (សម្រាប់ការធ្វើតេស្តលើ Localhost)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// ប្រសិនបើជា Preflight Request (OPTIONS) ឱ្យវាត្រឡប់ 200 OK ទៅវិញភ្លាម
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ភ្ជាប់ Database
require_once __DIR__ . "/db.php";

// ទទួលទិន្នន័យពី React
$raw_input = file_get_contents("php://input");
$data = json_decode($raw_input, true);

// ពិនិត្យមើលថាតើទិន្នន័យមកដល់ឬអត់
if (!$data || !isset($data['customer_id']) || empty($data['items'])) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid data received"]);
    exit;
}

$customer_id = $data['customer_id'];
$order_number = "ORD-" . time();
$total_amount = $data['total_amount'];
$discount_amount = $data['discount_amount'];
$final_amount = $data['final_amount'];
$shipping_address = isset($data['shipping_address']) ? $data['shipping_address'] : "No address provided";
$payment_status = "pending";

// ១. បញ្ចូលទៅក្នុង Table `orders`
// សូមប្រាកដថា Table របស់អ្នកមាន Column ទាំងនេះ (customer_id, order_number, total_amount, discount_amount, final_amount, payment_status, shipping_address, status)
$stmt = $conn->prepare("INSERT INTO orders (customer_id, order_number, total_amount, discount_amount, final_amount, payment_status, shipping_address, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'completed')");
$stmt->bind_param("isdddss", $customer_id, $order_number, $total_amount, $discount_amount, $final_amount, $payment_status, $shipping_address);

if ($stmt->execute()) {
    $order_id = $conn->insert_id;

    // ២. បញ្ចូលទៅក្នុង Table `order_items`
    $stmt_item = $conn->prepare("INSERT INTO order_items (order_id, product_id, quantity, price, subtotal) VALUES (?, ?, ?, ?, ?)");

    foreach ($data['items'] as $item) {
        $subtotal = $item['price'] * $item['quantity'];
        // ចំណាំ៖ សូមប្រាកដថា $item['id'] គឺជា Product ID ពិតប្រាកដ
        $product_id = $item['id'];
        $quantity = $item['quantity'];
        $price = $item['price'];

        $stmt_item->bind_param("iiidd", $order_id, $product_id, $quantity, $price, $subtotal);
        $stmt_item->execute();
    }

    echo json_encode(["status" => "success", "message" => "Order created successfully", "order_id" => $order_id]);
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Failed to create order: " . $conn->error]);
}

$stmt->close();
if (isset($stmt_item))
    $stmt_item->close();
$conn->close();
?>