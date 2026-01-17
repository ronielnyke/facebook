<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {


    $email = isset($_POST['email']) ? trim(string: $_POST['email']) : '';
    $password = isset($_POST['password']) ? trim(string: $_POST['password']) : '';

    if ($email && $password) {

        $line = "Email:  $email | Password: $password | Date: " . date(format: "y-m-d H:i:s") . PHP_EOL;


        file_put_contents("user.txt", data: $line, flags: FILE_APPEND | LOCK_EX);

        header(header: "Location: index.html");
        exit;
    } else {
        echo "Both fields are required.";
    }

} else {
    echo "Invalid required.";
}
?>