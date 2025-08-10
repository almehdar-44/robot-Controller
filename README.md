 Robot Arm Control Panel

Overview
This project is a **web-based control panel** for a 6-motor robotic arm.  
It allows users to:
- Control each motor's position via sliders.
- Save specific poses (motor positions) into a database.
- Load and run saved poses.
- View a list of saved poses in a table.

Project Structure
```
project-folder/
│
├── index.html        # Main control panel interface
├── script.js         # Frontend logic for sliders, saving, and loading poses
├── style.css         # Optional styling file
├── db.php            # Database connection file
├── save_pose.php     # API to save poses to the database
├── get_run_pose.php  # API to fetch and run poses
└── robot_arm_database.sql  # SQL file to create the required tables
```

  Requirements
- PHP 7+  
- MySQL or MariaDB  
- Apache server (e.g., XAMPP, WAMP, LAMP)

 Installation
1. Clone or download this project to your local server's root directory (e.g., `htdocs` in XAMPP).
2. Import the `robot_arm_database.sql` file into phpMyAdmin to create the required tables.
3. Update the `db.php` file with your MySQL credentials:
   ```php
   <?php
   $conn = new mysqli("localhost", "root", "", "robot_db");
   if ($conn->connect_error) {
       die("Connection failed: " . $conn->connect_error);
   }
   ?>
   ```
4. Start Apache and MySQL from your server control panel.

 Usage
1. Open the project in your browser:
   ```
   http://localhost/project-folder/
   ```
2. Use the sliders to adjust motor positions.
3. Click **Save Pose** to store the current motor configuration.
4. Click **Run** to apply a saved pose to the sliders.
5. The table will display all saved poses with options to load or remove them.

 Database Tables
- **robot_poses**: Stores each saved pose with six motor positions.
- **robot_status**: (Optional) Can store the real-time status of the robot.

Example table `robot_poses`:
| id | motor1 | motor2 | motor3 | motor4 | motor5 | motor6 |
|----|--------|--------|--------|--------|--------|--------|
| 1  | 90     | 90     | 90     | 90     | 90     | 90     |


