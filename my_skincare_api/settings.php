<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

require_once __DIR__ . "/db.php";

$sql = "SELECT setting_key, setting_value FROM settings";
$result = $conn->query($sql);

if (!$result) {
    http_response_code(500);
    echo json_encode(["error" => "Cannot fetch settings"]);
    exit;
}

$settings = [];
while ($row = $result->fetch_assoc()) {
    $settings[$row['setting_key']] = $row['setting_value'];
}

// បញ្ជូនតម្លៃតែអ្វីដែល React ត្រូវការ
echo json_encode([
    "shop_name" => $settings['shop_name'] ?? "Beauty Shop",
    "shop_logo" => $settings['shop_logo'] ?? null,
    "telegram_link" => $settings['telegram_link'] ?? null,
    "contact_email" => $settings['contact_email'] ?? null,
    "phone_number" => $settings['phone_number'] ?? null,
]);

$conn->close();
?>