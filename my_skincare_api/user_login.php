<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// គ្រប់គ្រង Preflight Request (OPTIONS) ដែល Browser បញ្ជូនមកមុន
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/db.php";

// ទាញយកទិន្នន័យពី React
$data = json_decode(file_get_contents("php://input"), true);
$email = trim($data['email'] ?? '');
$pwd = trim($data['pwd'] ?? '');

if (empty($email) || empty($pwd)) {
    echo json_encode(["status" => "error", "message" => "Please enter email and password."]);
    exit;
}

// រកមើលអ្នកប្រើប្រាស់តាម Email
$stmt = $conn->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(["status" => "error", "message" => "Email not found in our system."]);
    exit;
}

$user = $result->fetch_assoc();


if (password_verify($pwd, $user['password'])) {
    
    unset($user['password']);
    echo json_encode(["status" => "success", "user" => $user]);
} else {
    echo json_encode(["status" => "error", "message" => "Incorrect password."]);
}

$conn->close();
?>