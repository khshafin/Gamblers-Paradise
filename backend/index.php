<?php
// Get the request URI
$request = $_SERVER['REQUEST_URI'];

// If it's an API request, route to the appropriate file
if (strpos($request, '/api/') === 0) {
    // Remove '/api/' from the beginning
    $api_path = substr($request, 5);
    $file = __DIR__ . '/api/' . $api_path;
    
    if (file_exists($file)) {
        require $file;
        exit;
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'API endpoint not found']);
        exit;
    }
}

// If not an API request, serve the frontend
$frontend_dist = realpath(__DIR__ . '/../frontend/dist');

if ($frontend_dist && is_dir($frontend_dist)) {
    // Remove query string and decode URL
    $path = parse_url($request, PHP_URL_PATH);
    $path = urldecode($path);
    error_log("Frontend request path: " . $path);
    
    // Remove leading slash
    $path = ltrim($path, '/');
    
    // If path is empty or just '/', serve index.html
    if (empty($path) || $path === '/') {
        $file = $frontend_dist . '/index.html';
    } else {
        $file = $frontend_dist . '/' . $path;
    }
    
    // Check if file exists and is within the dist directory
    $real_file = realpath($file);
    if ($real_file && strpos($real_file, $frontend_dist) === 0 && file_exists($real_file)) {
        $extension = pathinfo($real_file, PATHINFO_EXTENSION);
        
        // Only serve HTML and JS files
        if ($extension === 'html') {
            header('Content-Type: text/html');
            readfile($real_file);
            exit;
        } elseif ($extension === 'js') {
            header('Content-Type: application/javascript');
            readfile($real_file);
            exit;
        } elseif ($extension === 'css') {
            header('Content-Type: text/css');
            readfile($real_file);
            exit;
        }
    }
    
    // For SPA routing, serve index.html for any non-existent files
    $index_file = $frontend_dist . '/index.html';
    if (file_exists($index_file)) {
        header('Content-Type: text/html');
        readfile($index_file);
        exit;
    }
}

// Fallback if dist directory doesn't exist
http_response_code(200);
echo "<h2>React build not found</h2>";
echo "<p>Run <code>cd frontend && npm run build</code> to generate <code>frontend/dist</code>.</p>";
echo "<p>For dev, open the Vite dev URL (e.g. http://localhost:5173) and keep PHP for APIs at http://localhost:8000.</p>";
