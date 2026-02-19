<?php
// PHP Radio Proxy specifically for Hostinger environment
// Handles mixed content (HTTP stream on HTTPS site)

error_reporting(0); // Suppress errors in output to avoid breaking the stream
ini_set('display_errors', 0);

// Disable time limits for continuous streaming
@set_time_limit(0);
@ini_set('max_execution_time', 0);
@ini_set('memory_limit', '256M');

// Stream URL provided by user
$stream_url = 'http://198.50.206.239:8058/2199';

// Request headers
$request_headers = [
    'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept: */*',
];

// Open connection to the stream
$context = stream_context_create([
    'http' => [
        'method' => 'GET',
        'header' => implode("\r\n", $request_headers),
        'timeout' => 10,
        'follow_location' => 10
    ]
]);

$stream = @fopen($stream_url, 'r', false, $context);

if (!$stream) {
    // If fopen fails, try fallback or unexpected error
    // Note: cURL fallback is complex for streaming in PHP without output buffering issues, 
    // keeping it simple with fopen is usually best for radio streams.
    header($_SERVER['SERVER_PROTOCOL'] . ' 500 Internal Server Error');
    die('Error connecting to radio stream');
}

// Forward headers from the stream if possible, or set standard audio headers
$headers = [
    'Content-Type: audio/mpeg',
    'Cache-Control: no-cache',
    'Pragma: no-cache',
    'Connection: keep-alive',
    'Access-Control-Allow-Origin: *',
    'Access-Control-Allow-Methods: GET, OPTIONS',
    'X-Content-Type-Options: nosniff'
];

foreach ($headers as $header) {
    header($header);
}

// Handling OPTIONS request (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Disable output buffering to ensure real-time streaming
if (ob_get_level()) ob_end_clean();

// Pass through the stream
while (!feof($stream)) {
    // Read 8kb chunks
    $buffer = fread($stream, 8192);
    if ($buffer === false) break;
    
    echo $buffer;
    flush(); 
    
    // Stop if client disconnects
    if (connection_aborted()) break;
}

fclose($stream);
?>
