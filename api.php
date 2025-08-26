<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

$data = json_decode(file_get_contents("php://input"));

if (
    !empty($data->sender) &&
    !empty($data->date) &&
    (!empty($data->message) || !empty($data->photo) || !empty($data->audio))
) {
    $sender = $data->sender;
    $message = $data->message ?? "";
    $photo = $data->photo ?? "";
    $audio = $data->audio ?? "";
    $date = $data->date;

    $command = "node describer.js --sender "$sender" --date "$date"";

    if (!empty($message)) {
        $command .= " --message "$message"";
    }
    if (!empty($photo)) {
        $command .= " --photo "$photo"";
    }
    if (!empty($audio)) {
        $command .= " --audio "$audio"";
    }

    $output = shell_exec($command);

    http_response_code(200);
    echo json_encode(["response" => $output]);
} else {
    http_response_code(400);
    echo json_encode(["error" => "JSON data is incomplete."]);
}
?>