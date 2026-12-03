<?php
ob_start();
ini_set('display_errors', 0);
error_reporting(0);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$wants_json = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function respond_json($status_code, $data) {
    http_response_code($status_code);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode($data);
    exit();
}

// Check if PHPMailer files exist in public/PHPMailer or root PHPMailer
$has_phpmailer = true;
if (
    !file_exists(__DIR__ . '/PHPMailer/src/Exception.php') ||
    !file_exists(__DIR__ . '/PHPMailer/src/PHPMailer.php') ||
    !file_exists(__DIR__ . '/PHPMailer/src/SMTP.php')
) {
    error_log('PHPMailer files not found in PHPMailer/src/.');
    $has_phpmailer = false;
} else {
    require __DIR__ . '/PHPMailer/src/Exception.php';
    require __DIR__ . '/PHPMailer/src/PHPMailer.php';
    require __DIR__ . '/PHPMailer/src/SMTP.php';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    if ($wants_json) {
        respond_json(405, ['ok' => false, 'error' => 'Method not allowed.']);
    }
    http_response_code(405);
    header('Location: index.html');
    exit();
}

// Support both form-data and JSON payloads
$input = $_POST;
if (empty($input)) {
    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $input = $decoded;
    }
}

$name         = trim(strip_tags($input['name'] ?? ''));
$email        = trim(strip_tags($input['email'] ?? ''));
$phone        = trim(strip_tags($input['phone'] ?? $input['mobile'] ?? ''));
$country_code = trim(strip_tags($input['country_code'] ?? '+91'));
$brand        = trim(strip_tags($input['brand'] ?? $input['business'] ?? 'Not Specified'));
$budget       = trim(strip_tags($input['budget'] ?? 'Not Specified'));
$source       = trim(strip_tags($input['source'] ?? 'The Growth Monks Website'));
$message_body = trim(strip_tags($input['message'] ?? 'None'));

$services_raw = $input['service'] ?? $input['services'] ?? [];
$services_str = is_array($services_raw)
    ? implode(', ', array_map(fn($v) => trim(strip_tags((string)$v)), $services_raw))
    : trim(strip_tags((string)$services_raw));
if ($services_str === '') {
    $services_str = 'Not Specified';
}

$name  = substr($name, 0, 100);
$email = substr($email, 0, 100);
$phone = substr($phone, 0, 20);

$phone_digits = preg_replace('/\D/', '', $phone);
if (strlen($phone_digits) < 7 || strlen($phone_digits) > 15) {
    if ($wants_json) {
        respond_json(400, ['ok' => false, 'error' => 'Invalid phone number.']);
    }
    http_response_code(400);
    echo 'Invalid phone number.';
    exit();
}

$full_phone = strpos($phone, '+') === 0 ? $phone : ($country_code . ' ' . $phone_digits);

$spam_patterns = [
    '/https?:\/\//i',
    '/yandex\./i',
    '/t\.me\//i',
    '/bit\.ly\//i',
    '/wa\.me\//i',
    '/poll\//i',
    '/sex/i',
    '/dating/i',
    '/casino/i',
    '/loan.*whatsapp/i',
];
foreach ($spam_patterns as $pattern) {
    if (preg_match($pattern, $name) || preg_match($pattern, $email)) {
        if ($wants_json) {
            respond_json(200, ['ok' => true]);
        }
        header('Location: index.html');
        exit();
    }
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    if ($wants_json) {
        respond_json(400, ['ok' => false, 'error' => 'Invalid email address.']);
    }
    http_response_code(400);
    echo 'Invalid email address.';
    exit();
}

if (!preg_match('/^[\p{L}\s.\-\']{2,100}$/u', $name)) {
    if ($wants_json) {
        respond_json(400, ['ok' => false, 'error' => 'Invalid name.']);
    }
    http_response_code(400);
    echo 'Invalid name.';
    exit();
}

$safe_name     = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safe_email    = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$safe_phone    = htmlspecialchars($full_phone, ENT_QUOTES, 'UTF-8');
$safe_brand    = htmlspecialchars($brand, ENT_QUOTES, 'UTF-8');
$safe_budget   = htmlspecialchars($budget, ENT_QUOTES, 'UTF-8');
$safe_services = htmlspecialchars($services_str, ENT_QUOTES, 'UTF-8');
$safe_source   = htmlspecialchars($source, ENT_QUOTES, 'UTF-8');
$safe_message  = htmlspecialchars($message_body, ENT_QUOTES, 'UTF-8');

// 1. Send to The Growth Monks Google Sheet
$webhook_url = 'https://script.google.com/macros/s/AKfycbzXA-yTRXP74SIUPUfh30a7mHBF61lyA9HiCt3Qvt5YyAXbriqGlkTWethgKXkIH6hnsA/exec';
$payload = json_encode([
    'name'         => $safe_name,
    'email'        => $safe_email,
    'phone'        => "'" . $safe_phone,
    'source'       => $safe_source,
    'project'      => 'The Growth Monks Website',
    'brand'        => $safe_brand,
    'budget'       => $safe_budget,
    'services'     => $safe_services,
    'message'      => $safe_message,
    'submitted_at' => date('Y-m-d H:i:s'),
]);

if (strpos($webhook_url, 'https://script.google.com/') === 0 && function_exists('curl_init')) {
    $ch = curl_init($webhook_url);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 5);
    curl_exec($ch);
    $webhook_error = curl_error($ch);
    curl_close($ch);
    if ($webhook_error) {
        error_log("The Growth Monks webhook failed: $webhook_error");
    }
}

// 2. Send email ONLY to thegrowthmonks@gmail.com and tgmshravan@gmail.com
$email_body = "
    <h2>New Growth Enquiry — The Growth Monks</h2>
    <p><strong>Name:</strong> {$safe_name}</p>
    <p><strong>Phone / WhatsApp:</strong> {$safe_phone}</p>
    <p><strong>Email:</strong> {$safe_email}</p>
    <p><strong>Business / Brand:</strong> {$safe_brand}</p>
    <p><strong>Budget:</strong> {$safe_budget}</p>
    <p><strong>Capabilities:</strong> {$safe_services}</p>
    <p><strong>Source:</strong> {$safe_source}</p>
    <p><strong>Goal / Message:</strong> {$safe_message}</p>
";

$email_sent = false;

if ($has_phpmailer) {
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'tgmshravan@gmail.com';
        $mail->Password   = 'xbbbderjvewnzrlw';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom('tgmshravan@gmail.com', 'The Growth Monks Website');
        $mail->addAddress('thegrowthmonks@gmail.com');
        $mail->addAddress('tgmshravan@gmail.com');

        if ($email !== '') {
            $mail->addReplyTo($email, $name);
        }

        $mail->isHTML(true);
        $mail->Subject = 'New Lead - The Growth Monks';
        $mail->Body    = $email_body;

        $mail->send();
        $email_sent = true;
    } catch (Exception $e) {
        error_log('PHPMailer Error: ' . $mail->ErrorInfo);
    }
}

if (!$email_sent) {
    $to       = 'thegrowthmonks@gmail.com, tgmshravan@gmail.com';
    $subject  = 'New Lead - The Growth Monks';
    $host     = $_SERVER['HTTP_HOST'] ?? 'thegrowthmonks.com';
    $headers  = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8\r\n";
    $headers .= "From: The Growth Monks <noreply@{$host}>\r\n";

    $email_sent = @mail($to, $subject, $email_body, $headers);
    if (!$email_sent) {
        error_log('PHP mail() fallback failed for lead submission.');
    }
}

if ($wants_json) {
    respond_json(200, ['ok' => true, 'emailed' => $email_sent]);
}

header('Location: index.html');
exit();
