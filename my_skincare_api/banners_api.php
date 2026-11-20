<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/db.php";

// ទទួល Parameter ពី URL (បើគ្មានទេ ប្រើតម្លៃ default)
$page = isset($_GET['page']) ? $_GET['page'] : null;
$type = isset($_GET['type']) ? $_GET['type'] : null;

// ចាប់ផ្តើម SQL
$sql = "SELECT * FROM banners WHERE status = 1";
$params = [];
$types = "";

// បន្ថែមលក្ខខណ្ឌប្រសិនបើមាន page
if ($page) {
    $sql .= " AND page_location = ?";
    $params[] = $page;
    $types .= "s";
}

// បន្ថែមលក្ខខណ្ឌប្រសិនបើមាន type
if ($type) {
    $sql .= " AND banner_type = ?";
    $params[] = $type;
    $types .= "s";
}

$sql .= " ORDER BY sort_order ASC";

$stmt = $conn->prepare($sql);
if (!empty($params)) {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$result = $stmt->get_result();

if (!$result) {
    http_response_code(500);
    echo json_encode(["error" => "SQL Error: " . $conn->error]);
    exit;
}

$banners = [];
// $baseUrl = "http://localhost/my_skincare/Web_skincare/my_skincare_api/assets/uploads/"; // កែតាមផ្លូវពិត
// កែតម្រូវផ្លូវនេះឱ្យត្រូវនឹងកន្លែងដែលអ្នករក្សាទុករូបភាពពិតប្រាកដ
$baseUrl = "http://localhost/skicare_dashboard/assets/uploads/";

while ($row = $result->fetch_assoc()) {
    // បន្ថែម Full URL ទៅរូបភាព
    $row['image_url'] = !empty($row['image']) ? $baseUrl . $row['image'] : null;
    $banners[] = $row;
}

echo json_encode($banners);
$conn->close();
?>