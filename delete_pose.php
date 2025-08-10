<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
if (!isset($data['index'])) {
    http_response_code(400);
    echo "Index not provided";
    exit;
}

$index = (int)$data['index'];

// نحصل على ID الحقيقي بناءً على الترتيب
$result = $conn->query("SELECT id FROM robot_poses ORDER BY id ASC LIMIT 1 OFFSET $index");
if ($row = $result->fetch_assoc()) {
    $id = $row['id'];
    $conn->query("DELETE FROM robot_poses WHERE id = $id");
    echo "Deleted";
} else {
    http_response_code(404);
    echo "Not found";
}
?>
