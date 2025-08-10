
-- إنشاء قاعدة البيانات
CREATE DATABASE IF NOT EXISTS robot_db;
USE robot_db;

-- جدول حفظ وضعيات المحركات
CREATE TABLE IF NOT EXISTS robot_poses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    motor1 INT,
    motor2 INT,
    motor3 INT,
    motor4 INT,
    motor5 INT,
    motor6 INT
);

-- جدول الحالة
CREATE TABLE IF NOT EXISTS robot_status (
    id INT PRIMARY KEY,
    status INT
);

-- إدخال قيمة ابتدائية لجدول الحالة
INSERT INTO robot_status (id, status) VALUES (1, 0)
ON DUPLICATE KEY UPDATE status = 0;
