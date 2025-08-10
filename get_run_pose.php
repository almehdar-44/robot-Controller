<?php
include 'db.php';

if (isset($_GET['all'])) {
    $result = $conn->query("SELECT motor1, motor2, motor3, motor4, motor5, motor6 FROM robot_poses ORDER BY id ASC");
    $rows = [];
    while ($row = $result->fetch_assoc()) {
        $rows[] = array_values($row);  // إرجاع القيم فقط بدون المفاتيح
    }
    echo json_encode($rows);
} else {
    $result = $conn->query("SELECT motor1, motor2, motor3, motor4, motor5, motor6 FROM robot_poses ORDER BY id DESC LIMIT 1");
    $row = $result->fetch_assoc();
    echo json_encode(array_values($row));
}
?>
