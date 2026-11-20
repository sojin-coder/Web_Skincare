<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/db.php";

// ទាញយកតែ Review ដែលមាន status = 'reviewed' (ឬ 'approved') និងតម្រៀបពីថ្មីទៅចាស់
$sql = "SELECT r.*, u.name as user_name 
        FROM reviews r 
        JOIN users u ON r.customer_id = u.id 
        WHERE r.status = 'reviewed' 
        ORDER BY r.created_at DESC LIMIT 10"; // យកតែ 10 មតិថ្មីៗ

$result = $conn->query($sql);

$reviews = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $reviews[] = $row;
    }
}

echo json_encode($reviews);
$conn->close();
?>