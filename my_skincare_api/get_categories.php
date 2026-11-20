<?php
error_reporting(0);
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once __DIR__ . '/db.php';

try {
    // 👈 បន្ថែម Column 'image' ក្នុងការទាញយក
    $stmt = $conn->prepare("SELECT id, name, image FROM categories ORDER BY id ASC");
    $stmt->execute();
    $result = $stmt->get_result();

    $categories = [];
    while ($row = $result->fetch_assoc()) {
        $imageName = $row['image'] ?? '';

        // បង្កើត Full URL សម្រាប់រូបភាព
        $imageUrl = !empty($imageName)
            ? "http://localhost/skicare_dashboard/assets/uploads/" . $imageName
            : "https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image";

        $categories[] = [
            'id' => $row['id'],
            'name' => $row['name'],
            'image_url' => $imageUrl, // 👈 បន្ថែម image_url សម្រាប់ React
            'path' => '/product/' . strtolower(str_replace(' ', '_', $row['name']))
        ];
    }
    echo json_encode($categories);
} catch (Exception $e) {
    echo json_encode([]);
}
?>