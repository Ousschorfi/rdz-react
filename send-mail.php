<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://rdz-aerosol.com'); 
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

// Sanitize inputs
$name    = htmlspecialchars(trim($data['name']    ?? ''));
$email   = htmlspecialchars(trim($data['email']   ?? ''));
$phone   = htmlspecialchars(trim($data['phone']   ?? ''));
$product = htmlspecialchars(trim($data['product'] ?? '—'));
$role    = htmlspecialchars(trim($data['role']    ?? ''));
$message = htmlspecialchars(trim($data['message'] ?? ''));

if (!$name || !$email || !$message) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

$to      = 'info@rdz-aerosol.com';
$subject = "New Contact Form Message from $name";

$body = "
New message from your website contact form:

Name:    $name
Email:   $email
Phone:   $phone
Product: $product
Role:    $role

Message:
$message
";

$headers  = "From: no-reply@rdz-aerosol.com\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

$sent = mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Mail server error']);
}
?>