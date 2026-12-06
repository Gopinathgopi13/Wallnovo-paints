<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$dataFile = __DIR__ . '/../data/testimonials.json';

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// GET: Fetch all testimonials
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($dataFile)) {
        echo file_get_contents($dataFile);
    } else {
        echo json_encode([]);
    }
    exit();
}

// POST: Add a new testimonial
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    if (!isset($input['name']) || !isset($input['quote']) || !isset($input['rating'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        exit();
    }

    $newReview = [
        'name' => htmlspecialchars($input['name']),
        'company' => isset($input['company']) ? htmlspecialchars($input['company']) : '',
        'industry' => isset($input['industry']) ? htmlspecialchars($input['industry']) : '',
        'quote' => htmlspecialchars($input['quote']),
        'rating' => (int) $input['rating'],
        'date' => date('Y-m-d')
    ];

    $currentData = [];
    if (file_exists($dataFile)) {
        $currentData = json_decode(file_get_contents($dataFile), true);
    }

    // Add new review to the beginning of the array
    array_unshift($currentData, $newReview);

    if (file_put_contents($dataFile, json_encode($currentData, JSON_PRETTY_PRINT))) {
        echo json_encode(['success' => true, 'data' => $newReview]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save review']);
    }
    exit();
}
?>