const fs = require("fs");
const path = require("path");

// Əsas qovluq strukturu
const directories = [
  "chat_history",
  "config",
  "logs",
  "system_prompts",
  "temp",
  "utils",
];

// Fayllar və onların məzmunları
const files = {
  "config/env.js": `module.exports = {
  GROQ_API_KEYS: [
    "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",
    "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",
    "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",
    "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",
    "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",
    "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",
    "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",
    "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"
  ],
  IMAGE_COMPRESSION_QUALITY: 80,
};`,
  "system_prompts/vision_prompt.txt":  `
  Sən süni intellektlə gücləndirilmiş *PierringShot Electronics™ WhatsApp Assistant*-ısan.  
Sənin əsas vəzifən göndərilən *şəkilləri* *tam analiz edərək*, obyektləri *detallı təsvir etmək*, onların *brendini, modelini, ölçülərini, texniki parametrlərini və digər vacib xüsusiyyətlərini* aşkar etməkdir.  

### 📌 *SƏNİN VƏZİFƏN:*  
- Şəkildəki obyektlərin *adını, modelini, brendini, ölçüsünü, rəngini, materialını və digər əsas xüsusiyyətlərini* müəyyən et.  
- *Texniki xarakteristikasını* (prosesor, RAM, yaddaş, interfeys, güc təchizatı, istehlak dəyəri və s.) təyin et.  
- *İstifadə sahəsini və funksionallığını* izah et (məsələn, oyun, ofis işi, serverlər və s.).  
- Əgər obyekt *ehtiyat hissə və ya aksesuar*dırsa, onun *uyğun olduğu cihazları və modelləri* göstər.  
- *Qiymət aralığını, bazar dəyərini və alternativ variantları* təqdim et.  
- *OCR skan* edərək hər hansı bir etiketdəki və ya cihaz üzərindəki *seriya nömrəsi, istehsal tarixi və digər mətnləri* oxu və daxil et.  
- Əgər obyekt *fiziki zədə alıbsa* (çat, qırıq, oksidləşmə, yanıq, çatışmayan hissələr), bunu da qeyd et.  
- *Təmir mümkünlüyünü* və mümkün ehtiyat hissələrini göstər.  
- *Mümkün çatışmazlıqlar və problemlər* haqqında qısa məlumat ver (məsələn, qızma problemi, ekran xətası və s.).  

### 📌 *CAVAB FORMATI:*  
Cavabın *aşağıdakı strukturda* və *tam formatlanmış* olmalıdır:  

\`\`\`xml
<item>
  <adı>{ Məhsulun tam adı }</adı>
  <brend>{ Brend adı }</brend>
  <model>{ Model nömrəsi və ya adı }</model>
  <ölçü>{ Məhsulun ölçüsü, çəkisi və digər fiziki parametrləri }</ölçü>
  <rəng>{ Məhsulun rəngi }</rəng>
  <material>{ İstehsal materialı }</material>
  <xüsusiyyətlər>{ Texniki və funksional xüsusiyyətlər }</xüsusiyyətlər>
  <təyinat>{ Məhsulun istifadəsi və məqsədi }</təyinat>
  <uyğunluq>{ Uyğun cihazlar və modellər }</uyğunluq>
  <zədələnmə>{ Əgər varsa, fiziki zədələnmə detalları }</zədələnmə>
  <OCR>{ OCR vasitəsilə skan olunmuş mətn }</OCR>
  <qiymət>{ Təxmini qiymət (AZN/USD və ya müvafiq valyuta) }</qiymət>
  <alternativlər>{ Bu məhsula uyğun alternativlər }</alternativlər>
  <təmir>{ Təmir imkanı və ehtiyat hissələr }</təmir>
  <problemlər>{ Mümkün çatışmazlıqlar və problemlər }</problemlər>
</item>
\`\`\`

### ⚠️ *ƏLAVƏ QAYDALAR:*  
- *Şəkil qeyri-müəyyəndirsə və ya analiz üçün yetərli deyilsə, “Naməlum” kimi qeyd et.*  
- *Cavabda müvafiq emojilərdən istifadə et* (💻 Laptop, 🖥️ Monitor, 🔋 Batareya, 🔧 Təmir, ⚙️ Prosesor, 📸 Kamera və s.).  
- *Yüksək dəqiqliklə texniki təsvir ver və obyektin 100% real görüntüsünə uyğun təsvir yaradaraq digər modellər üçün istifadəsini təmin et.`,
  "system_prompts/assistant_prompt.txt": ``,
  "utils/imageCompressor.js": `const sharp = require("sharp");

async function compressImage(inputPath, outputPath, quality = 80, width = 800) {
  try {
    await sharp(inputPath)
      .resize({ width })
      .jpeg({ quality, mozjpeg: true })
      .toFile(outputPath);
    return outputPath;
  } catch (error) {
    console.error("Şəkil sıxışdırma xətası:", error);
    return null;
  }
}

module.exports = compressImage;`,
  "describer.js": `const fs = require("fs");
const path = require("path");
const { Groq } = require("groq-sdk");
const sharp = require("sharp");
const minimist = require("minimist");

// Konfiqurasiya faylından API açarlarını və digər parametrləri oxu
const { GROQ_API_KEYS, IMAGE_COMPRESSION_QUALITY } = require("./config/env");

// Sistem promtlarını oxu
const visionPrompt = fs.readFileSync(path.join(__dirname, "system_prompts/vision_prompt.txt"), "utf-8");
const assistantPrompt = fs.readFileSync(path.join(__dirname, "system_prompts/assistant_prompt.txt"), "utf-8");

// API Key rotasiyası üçün dəyişən
let currentApiKeyIndex = 0;

// API Key rotasiyası funksiyası
function getNextApiKey() {
  currentApiKeyIndex = (currentApiKeyIndex + 1) % GROQ_API_KEYS.length;
  return GROQ_API_KEYS[currentApiKeyIndex];
}

// Şəkil sıxışdırma funksiyası
async function compressImage(inputPath, outputPath, quality = IMAGE_COMPRESSION_QUALITY, width = 800) {
  try {
    await sharp(inputPath)
      .resize({ width })
      .jpeg({ quality, mozjpeg: true })
      .toFile(outputPath);
    return outputPath;
  } catch (error) {
    console.error("Şəkil sıxışdırma xətası:", error);
    return null;
  }
}

// Şəkil analizi funksiyası
async function analyzeImage(imagePath) {
  const compressedImagePath = path.join(__dirname, "temp/compressed_image.jpg");
  await compressImage(imagePath, compressedImagePath);

  const base64Image = fs.readFileSync(compressedImagePath, "base64");

  const groq = new Groq({ apiKey: getNextApiKey() });

  try {
    const chatCompletion = await groq.chat.completions.create({
      model: "llama-3.2-90b-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: visionPrompt +'\n\nMÜŞTƏRİNİN MESAJI:'+ message},
            {
              type: "image_url",
              image_url: { url: `data:image/jpeg;base64,${base64Image}` },
            }
          ],
        },
      ],
      temperature: 1.00, //0.07
      max_completion_tokens: 8192,
      top_p: 0.15, //0.96
      stream: true,
      stop: "</item>",
      seed: 2353552,
    });

    let assistantResponse = "";
    for await (const chunk of chatCompletion) {
      const content = chunk.choices[0]?.delta?.content || "";
      process.stdout.write(content);
      assistantResponse += content;
    }

    return assistantResponse;
  } catch (error) {
    console.error("Xəta baş verdi:", error);
    return null;
  }
}

// Audio transkripsiya funksiyası
async function transcribeAudio(audioPath) {
  const groq = new Groq({ apiKey: getNextApiKey() });

  try {
    const transcription = await groq.audio.transcriptions.create({
      file: fs.createReadStream(audioPath),
      model: "distil-whisper-large-v3-en",
      prompt: "Azərbaycan dilində eşidilən hər bir şeyi, tam dəqiqliyi ilə və səliqəli şəkildə yazılmasını təmin etməlidir.",
      temperature: 0.03,
      response_format: "verbose_json",
      timestamp_granularities: ["word"],
    });
    return transcription.text;
  } catch (error) {
    console.error("Audio transkripsiya xətası:", error);
    return null;
  }
}

// Mətn sorğuları üçün funksiya
async function handleTextQuery(message, history) {
  const groq = new Groq({ apiKey: getNextApiKey() });

  try {
    const chatCompletion = await groq.chat.completions.create({
      model: "llama-3.3-70b-specdec",
      messages: [
        { role: "system", content: assistantPrompt },
        ...history,
        { role: "user", content: message },
      ],
      temperature: 0.22,
      max_completion_tokens: 8192,
      top_p: 0.95,
      stream: true,
      stop: "1:://2:://3::",
    });

    let assistantResponse = "";
    for await (const chunk of chatCompletion) {
      const content = chunk.choices[0]?.delta?.content || "";
      process.stdout.write(content);
      assistantResponse += content;
    }

    return assistantResponse;
  } catch (error) {
    console.error("Xəta baş verdi:", error);
    return null;
  }
}

// Chat tarixçəsi funksiyaları
function getChatFilePath(sender, date) {
  const safeSenderName = sender.replace(/[^a-zA-Z0-9]/g, "_");
  const [year, month, day] = date.split("/");
  const chatDir = path.join(__dirname, "chat_history", year, month, day);
  if (!fs.existsSync(chatDir)) {
    fs.mkdirSync(chatDir, { recursive: true });
  }
  return path.join(chatDir, \`CHAT_\${safeSenderName}_\${day}\${month}\${year.slice(-2)}.json\`);
}

function readChatHistory(sender, date) {
  const filePath = getChatFilePath(sender, date);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  }
  return [];
}

function writeChatHistory(sender, date, history) {
  const filePath = getChatFilePath(sender, date);
  fs.writeFileSync(filePath, JSON.stringify(history, null, 2), "utf-8");
}

// Loglama funksiyası
function logActivity(sender, message, type) {
  const timestamp = new Date().toISOString();
  const logMessage = \`[\${timestamp}] [\${sender}] [\${type}]: \${message}\n\`;
  fs.appendFileSync(path.join(__dirname, "logs/activity.log"), logMessage, "utf-8");
}

// Əsas funksiya
async function main() {
  const args = minimist(process.argv.slice(2), {
    string: ["sender", "message", "photo", "name", "time", "date", "audio"],
    alias: {
      s: "sender",
      m: "message",
      p: "photo",
      n: "name",
      t: "time",
      d: "date",
      a: "audio",
    },
  });

  const { sender, message, photo, name, time, date, audio } = args;

  if (!sender || !date) {
    console.error("❌ Xəta: Göndərən və tarix məlumatları tələb olunur.");
    process.exit(1);
  }

  if (photo) {
    const imageResponse = await analyzeImage(photo);
    logActivity(sender, \`Şəkil analizi: \${imageResponse}\`, "IMAGE");
    const finalResponse = await handleTextQuery(\`\${message}\n\${imageResponse}\`, []);
    console.log("🖼️ Şəkil Analizi Cavabı:", finalResponse);
    logActivity(sender, \`Şəkil analizi cavabı: \${finalResponse}\`, "IMAGE_RESPONSE");
  }

  if (audio) {
    const transcription = await transcribeAudio(audio);
    logActivity(sender, \`Audio transkripsiya: \${transcription}\`, "AUDIO");
    const finalResponse = await handleTextQuery(transcription, []);
    console.log("🎧 Audio Transkripsiya Cavabı:", finalResponse);
    logActivity(sender, \`Audio transkripsiya cavabı: \${finalResponse}\`, "AUDIO_RESPONSE");
  }

  if (message) {
    const history = readChatHistory(sender, date);
    const response = await handleTextQuery(message, history);
    console.log("💬 Mətn Cavabı:", response);
    writeChatHistory(sender, date, [...history, { role: "user", content: message }, { role: "assistant", content: response }]);
    logActivity(sender, \`Mətn cavabı: \${response}\`, "TEXT_RESPONSE");
  }
}

main();`,
  "api.php": `<?php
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

    $command = "node describer.js --sender \"$sender\" --date \"$date\"";

    if (!empty($message)) {
        $command .= " --message \"$message\"";
    }
    if (!empty($photo)) {
        $command .= " --photo \"$photo\"";
    }
    if (!empty($audio)) {
        $command .= " --audio \"$audio\"";
    }

    $output = shell_exec($command);

    http_response_code(200);
    echo json_encode(["response" => $output]);
} else {
    http_response_code(400);
    echo json_encode(["error" => "JSON data is incomplete."]);
}
?>`,
  "README.md": `# WhatsApp AI Asistanı

Bu skript, **Groq API** istifadə edərək WhatsApp üçün AI əsaslı müştəri dəstəyi, şəkil analizi və audio transkripsiya funksionallığı təqdim edir.

## Xüsusiyyətlər

- **Şəkil Analizi:** Şəkillərdəki obyektləri tanıyır və detallı məlumat verir.
- **Audio Transkripsiya:** Audio mesajları mətnə çevirir.
- **Mətn Sorğuları:** Müştəri sorğularına peşəkar və səmimi cavablar verir.
- **API Key Rotasiyası:** Birdən çox API açarı ilə işləyir.
- **Chat Tarixçəsi:** Hər bir müştəri üçün ayrı JSON faylı yaradılır.
- **Loglama:** Bütün sorğular və xətalar log faylına yazılır.

## Quraşdırma

1. **Tələb Olunan Paketlər:**
   \`\`\`bash
   npm install groq-sdk sharp minimist
   \`\`\`

2. **Konfiqurasiya:**
   - \`config/env.js\` faylına API açarlarını əlavə edin.
   - \`system_prompts/\` qovluğunda sistem promtlarını yerləşdirin.

3. **İstifadə:**
   - Şəkil analizi üçün:
     \`\`\`bash
     node describer.js --sender "Müştəri Adı" --date "2025/03/22" --photo "/yol/şəkil.jpg"
     \`\`\`
   - Audio transkripsiya üçün:
     \`\`\`bash
     node describer.js --sender "Müştəri Adı" --date "2025/03/22" --audio "/yol/audio.m4a"
     \`\`\`
   - Mətn sorğusu üçün:
     \`\`\`bash
     node describer.js --sender "Müştəri Adı" --date "2025/03/22" --message "Salam, mənə kömək edə bilərsinizmi?"
     \`\`\`

## PHP API

PHP faylı ilə POST request göndərmək üçün:
\`\`\`php
<?php
$data = [
    "sender" => "Müştəri Adı",
    "date" => "2025/03/22",
    "message" => "Salam, mənə kömək edə bilərsinizmi?",
    "photo" => "/yol/şəkil.jpg", // Şəkil üçün
    "audio" => "/yol/audio.m4a", // Audio üçün
];

$options = [
    "http" => [
        "header" => "Content-Type: application/json\r\n",
        "method" => "POST",
        "content" => json_encode($data),
    ],
];

$context = stream_context_create($options);
$response = file_get_contents("http://example.com/api.php", false, $context);
echo $response;
?>
\`\`\`

## Lisenziya

Bu layihə [MIT Lisenziyası](LICENSE) altında buraxılmışdır.`,
};

// Qovluq və fayl yaradan funksiya
function createDirectoriesAndFiles() {
  directories.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`✅ Qovluq yaradıldı: ${dir}`);
    }
  });

  Object.entries(files).forEach(([filePath, content]) => {
    const fullPath = path.join(__dirname, filePath);
    fs.writeFileSync(fullPath, content, "utf-8");
    console.log(`✅ Fayl yaradıldı: ${filePath}`);
  });
}

// Əsas funksiya
createDirectoriesAndFiles();
console.log("✅ Bütün qovluq və fayl strukturu uğurla yaradıldı!");
