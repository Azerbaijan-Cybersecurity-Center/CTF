<?php
// required headers
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// add this php file to your web server and enter the complete url in AutoResponder (e.g. https://www.example.com/api_autoresponder.php)

// to allow only authorized requests, you need to configure your .htaccess file and set the credentials with the Basic Auth option in AutoResponder

// access a custom header added in your AutoResponder rule
// replace XXXXXX_XXXX with the name of the header in UPPERCASE (and with '-' replaced by '_')
//$myheader = $_SERVER['HTTP_XXXXXX_XXXX'];
$history = $_SERVER['HTTP_CHAT_HISTORY'];

// get posted data
$data = json_decode(file_get_contents("php://input"));

// make sure json data is not incomplete
if (
	!empty($data->query) &&
	!empty($data->appPackageName) &&
	!empty($data->messengerPackageName) &&
	!empty($data->query->sender) &&
	!empty($data->query->message)
) {

	// package name of AutoResponder to detect which AutoResponder the message comes from
	$appPackageName = $data->appPackageName;
	// package name of messenger to detect which messenger the message comes from
	$messengerPackageName = $data->messengerPackageName;
	// name/number of the message sender (like shown in the Android notification)
	$sender = $data->query->sender;
	// text of the incoming message
	$message = $data->query->message;
	// is the sender a group? true or false
	$isGroup = $data->query->isGroup;
	// name/number of the group participant who sent the message if it was sent in a group, otherwise empty
	$groupParticipant = $data->query->groupParticipant;
	// id of the AutoResponder rule which has sent the web server request
	$ruleId = $data->query->ruleId;
	// is this a test message from AutoResponder? true or false
	$isTestMessage = $data->query->isTestMessage;




	// Get the user's message from the POST request
	// $userMessage = $_POST['message'];
	$userMessage = $message;

	// Escape the user message to avoid shell injection
	$escapedMessage = escapeshellarg($userMessage);

	// Path to your Node.js script
	$nodeScriptPath = '.assistant.cjs';

	// Command to execute the Node.js script with the user's message as an argument
	$command = "node $nodeScriptPath --sender \"$sender\" --history \"$history\" --message \"$escapedMessage\"";

	// Execute the command and capture the output
	$output = shell_exec($command);

	// Return the output as the response
	//echo json_encode(['message' => $output]);

        // set response code - 200 success
	http_response_code(200);

	// send one or multiple replies to AutoResponder
	echo json_encode(array("replies" => array(
	//	array("message" => "SALAM DƏYƏRLİ, " . $sender . "!\nMÜRACİƏTİNİZ:\n\n" . $message),
		array("message" => "Dəyərli ".$sender.", " . $output.""),
//		array("message" => "ONCEKI MESAJLAR: ".$history.""),
		)));

	// or this instead for no reply:
	// echo json_encode(array("replies" => array()));
}

// tell the user json data is incomplete
else {


	// set response code - 400 bad request
	http_response_code(400);

	// send error
	echo json_encode(array("replies" => array(
		array("message" => "Error ❌"),
		array("message" => "JSON data is incomplete. Was the request sent by AutoResponder?")
	)));
}
?>
