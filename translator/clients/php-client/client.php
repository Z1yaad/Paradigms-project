<?php
$text = "Hello world";
$url = "http://localhost:8080/api/translate?text=" . urlencode($text);

$options = [
    "http" => [
        "header" => "Authorization: Basic " . base64_encode("admin:password")
    ]
];
$context = stream_context_create($options);
$response = file_get_contents($url, false, $context);

echo $response;
?>
