<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

require_once __DIR__ . '/../../config.php';

function respond($arr, $code = 200){ http_response_code($code); echo json_encode($arr); exit; }

$required = ['full_name','email','phone','booking_date','booking_time','guests'];
$input = [];
foreach ($required as $key) { $input[$key] = isset($_POST[$key]) ? trim((string)$_POST[$key]) : ''; }
$input['message'] = isset($_POST['message']) ? trim((string)$_POST['message']) : '';

$errors = [];
if ($input['full_name'] === '') $errors['full_name'] = 'Full name is required.';
if ($input['email'] === '' || !filter_var($input['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Valid email is required.';
if ($input['phone'] === '' || !preg_match('/^[0-9+()\-\s]{7,20}$/', $input['phone'])) $errors['phone'] = 'Valid phone is required.';
if ($input['booking_date'] === '' || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $input['booking_date'])) $errors['booking_date'] = 'Valid date is required (YYYY-MM-DD).';
if ($input['booking_time'] === '' || !preg_match('/^\d{2}:\d{2}/', $input['booking_time'])) $errors['booking_time'] = 'Valid time is required (HH:MM).';
if ($input['guests'] === '' || !ctype_digit($input['guests']) || (int)$input['guests'] < 1) $errors['guests'] = 'Guests must be at least 1.';

if (!empty($errors)) respond(['success'=>false, 'errors'=>$errors], 422);

try {
  $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
  $pdo = new PDO($dsn, DB_USER, DB_PASS, [ PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION ]);

  $sql = 'INSERT INTO booking (full_name, email, phone, booking_date, booking_time, guests, message) VALUES (?,?,?,?,?,?,?)';
  $stmt = $pdo->prepare($sql);
  $stmt->execute([
    $input['full_name'], $input['email'], $input['phone'], $input['booking_date'], $input['booking_time'], (int)$input['guests'], $input['message']
  ]);

  respond(['success'=>true, 'message'=>'Booking confirmed']);
} catch (Throwable $e) {
  respond(['success'=>false, 'message'=>'Server error. Please try again later.'], 500);
}


