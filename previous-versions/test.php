<?php
// JSON məlumatını oxu
$data = json_decode(file_get_contents("php://input"));

// Əsas dəyişənlər
$message = $data->query->message ?? "";
$mediaUrl = $data->query->media->url ?? "";
$mediaType = $data->query->media->type ?? "";
$sender = $data->query->sender ?? "";
$isTestMessage = $data->query->isTestMessage ?? false;

// Stop sequence yoxlaması
if (strpos($message, "dayandır") !== false || strpos($message, "stop") !== false) {
    echo json_encode(array("replies" => array(
        array("message" => "Bot dayandırıldı. Yenidən başlamaq üçün 'start' yazın.")
    )));
    exit;
}

// Mesaj tarixçəsini saxla
session_id($sender); // İstifadəçi üçün unikal sessiya
session_start();
if (!isset($_SESSION['chat_history'])) {
    $_SESSION['chat_history'] = array();
}
$_SESSION['chat_history'][] = $message;

// Şəkil mesajını emal et
if (!empty($mediaUrl) {
    $imageData = file_get_contents($mediaUrl);
    $fileName = "uploads/" . uniqid() . ".jpg";
    file_put_contents($fileName, $imageData);

    // Şəkili analiz etmək üçün Node.js skriptinə göndər
    $escapedFileName = escapeshellarg($fileName);
    $nodeScriptPath = ".describer.cjs";
    $command = "node $nodeScriptPath $escapedFileName";
    $output = shell_exec($command);

    // Cavabı göndər
    echo json_encode(array("replies" => array(
        array("message" => "Şəkil qəbul edildi: " . $output)
    )));
    exit;
}

// Mətn mesajını emal et
$chatHistory = implode("\n", $_SESSION['chat_history']);
$escapedMessage = escapeshellarg($chatHistory);
$nodeScriptPath = ".assistant.cjs";
$command = "node $nodeScriptPath $escapedMessage";
$output = shell_exec($command);

// Çoxdilli dəstək
$language = detectLanguage($message); // Dil aşkarlama funksiyası
if ($language == "en") {
    $output = translateToEnglish($output); // Tərcümə funksiyası
}

// Test rejimi
if ($isTestMessage) {
    $logFile = "test_logs.log";
    $logEntry = date("Y-m-d H:i:s") . " - Test Mesajı: " . $message . "\n";
    file_put_contents($logFile, $logEntry, FILE_APPEND);
}

// İstifadəçi statistikası
$logFile = "user_stats.log";
$logEntry = date("Y-m-d H:i:s") . " - " . $sender . ": " . $message . "\n";
file_put_contents($logFile, $logEntry, FILE_APPEND);

// Cavabı göndər
echo json_encode(array("replies" => array(
    array("message" => $output)
)));

// Dil aşkarlama funksiyası
function detectLanguage($text) {
    if (preg_match('/[а-я]/i', $text)) {
        return "ru";
    } elseif (preg_match('/[a-z]/i', $text)) {
        return "en";
    } else {
        return "az";
    }
}

// Tərcümə funksiyası (nümunə)
function translateToEnglish($text) {
    // Burada tərcümə API istifadə edə bilərsiniz
    return $text; // Nümunə üçün eyni mətn qaytarılır
}
?>
