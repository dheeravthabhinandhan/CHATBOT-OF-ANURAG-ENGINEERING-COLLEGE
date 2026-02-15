<?php
include "db.php";

$fname = $_POST['fname'] ?? '';
$lname = $_POST['lname'] ?? '';
$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';
$dob = $_POST['dob'] ?? '';

if ($fname == "" || $lname == "" || $email == "" || $password == "" || $dob == "") {
    echo "All fields are required";
    exit;
}

if (!preg_match("/@anurag\.ac\.in$/", $email)) {
    echo "Use @anurag.ac.in email only";
    exit;
}

if (!preg_match("/^[a-zA-Z0-9@]{8,}$/", $password)) {
    echo "Password must be at least 8 characters long and contain only letters, digits, and '@'";
    exit;
}

// 🔴 NO HASHING — save exact password
$sql = "INSERT INTO users (fname, lname, email, password, dob)
VALUES ('$fname', '$lname', '$email', '$password', '$dob')";
if (mysqli_query($conn, $sql)) {
    echo "success";
} else {
    echo "Email already registered";
}
?>
