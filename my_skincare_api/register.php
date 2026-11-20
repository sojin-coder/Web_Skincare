<?php
// អនុញ្ញាតឱ្យ React ភ្ជាប់មកបាន (CORS)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// បើជា Preflight Request ពី Browser សូមបញ្ចប់ទៅ
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ភ្ជាប់ Database
require_once __DIR__ . "/db.php";

// ទទួលទិន្នន័យពី React
// ប្រសិនបើ React ផ្ញើមកជា JSON
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// បើមិនមែន JSON ទេ គឺ Form Data ធម្មតា
if (!$data) {
    $data = $_POST;
}

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

// ពិនិត្យមើលថាតើមានការបំពេញព័ត៌មានគ្រប់គ្រាន់ឬអត់
if (empty($name) || empty($email) || empty($password)) {
    echo json_encode(["status" => "error", "message" => "Please fill all fields"]);
    exit;
}

// 👇 ពិនិត្យ Email ថាតើមានរួចហើយឬអត់
$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    // បើរកឃើញ Email នេះពិតៗក្នុង Database ទើបបញ្ជូន Error នេះ
    echo json_encode(["status" => "error", "message" => "Email already exists"]);
    exit;
}

// 👇 Hash ពាក្យសម្ងាត់សម្រាប់សុវត្ថិភាព
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

// 👇 បញ្ចូល User ថ្មីចូល Database
$stmt = $conn->prepare("INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, 'customer', 1)");
$stmt->bind_param("sss", $name, $email, $hashed_password);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Registration successful"]);
} else {
    echo json_encode(["status" => "error", "message" => "Registration failed: " . $conn->error]);
}

$stmt->close();
$conn->close();
?>