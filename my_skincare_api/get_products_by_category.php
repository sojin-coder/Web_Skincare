<?php
error_reporting(0);
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once __DIR__ . '/db.php';

try {
    // ទទួល category ពី URL (ឧ. ?category=skincare)
    $category = isset($_GET['category']) ? $_GET['category'] : '';

    if (!empty($category)) {
        // បើមាន category សូមទាញតែ Product ក្នុង Category នោះ
        $stmt = $conn->prepare("
    SELECT p.*, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE LOWER(REPLACE(c.name, ' ', '_')) = LOWER(?)
    ORDER BY p.created_at DESC
");
        $stmt->bind_param("s", $category);
        $stmt->bind_param("s", $category);
    } else {
        // បើគ្មាន category សូមទាញ Product ទាំងអស់
        $stmt = $conn->prepare("
            SELECT p.*, c.name AS category_name 
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            ORDER BY p.created_at DESC
        ");
    }

    $stmt->execute();
    $result = $stmt->get_result();

    $products = [];
    while ($row = $result->fetch_assoc()) {
        // បន្ថែម Path រូបភាពពេញលេញ
        $row['image'] = !empty($row['image'])
            ? "http://localhost/skicare_dashboard/assets/uploads/" . $row['image']
            : "https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image";
        $products[] = $row;
    }

    echo json_encode($products);
} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>