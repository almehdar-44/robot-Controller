<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);
if (!$data || !isset($data["motors"])) {
    http_response_code(400);
    echo "بيانات غير صالحة";
    exit;
}

$motors = $data["motors"];
if (count($motors) != 6) {
    http_response_code(400);
    echo "عدد المحركات غير صحيح";
    exit;
}

$sql = "INSERT INTO robot_poses (motor1, motor2, motor3, motor4, motor5, motor6)
        VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
if (!$stmt) {
    http_response_code(500);
    echo "فشل التحضير: " . $conn->error;
    exit;
}

$stmt->bind_param("iiiiii", ...$motors);
if (!$stmt->execute()) {
    http_response_code(500);
    echo "فشل التنفيذ: " . $stmt->error;
    exit;
}

echo "Pose saved";
?>
