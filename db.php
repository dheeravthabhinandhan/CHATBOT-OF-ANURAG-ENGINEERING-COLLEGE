<?php
$conn = mysqli_connect("localhost", "root", "", "anrk_db");

if (!$conn) {
    die("Database connection failed: " . mysqli_connect_error());
}
?>
