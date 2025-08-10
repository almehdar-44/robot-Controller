
<?php
include 'db.php';
$conn->query("UPDATE robot_status SET status = 0");
echo "Status updated";
?>
