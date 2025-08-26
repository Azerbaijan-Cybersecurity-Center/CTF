const fs = require("fs");
const path = require("path");
const { Groq } = require("groq-sdk");
const sharp = require("sharp");
const minimist = require("minimist");

// Konfiqurasiya faylından API açarlarını və digər parametrləri oxu
const {
  GROQ_API_KEYS,
  IMAGE_COMPRESSION_QUALITY,
  MAX_HISTORY_MESSAGES,
} = require("./config/env");

// Sistem promtlarını oxu
const visionPrompt = fs.readFileSync(
  path.join(__dirname, "./config/system_prompts/vision_prompt.txt"),
  "utf-8",
);
const assistantPrompt = fs.readFileSync(
  path.join(__dirname, "./config/system_prompts/assistant_prompt.txt"),
  "utf-8",
);

// API Key rotasiyası üçün dəyişən
let currentApiKeyIndex = 0;

// API Key rotasiyası funksiyası
function getNextApiKey() {
  currentApiKeyIndex = (currentApiKeyIndex + 1) % GROQ_API_KEYS.length;
  return GROQ_API_KEYS[currentApiKeyIndex];
}

// Şəkil sıxışdırma funksiyası
async function compressImage(
  inputPath,
  outputPath,
  quality = IMAGE_COMPRESSION_QUALITY,
  width = 800,
) {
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
async function analyzeImage(imagePath, message) {
  const compressedImagePath = path.join(
    __dirname,
    "./temp/compressed_image.jpg",
  );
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
            {
              type: "text",
              text: `${visionPrompt} \nFoto ilə birlikdə göndərilən mesaj: \n ${message}`,
            },
            {
              type: "image_url",
              image_url: { url: `data:image/jpeg;base64,${base64Image}` },
            },
          ],
        },
      ],
      temperature: 1.0,
      max_completion_tokens: 8192,
      top_p: 0.15,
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
      model: "whisper-large-v3-turbo",
      prompt:
        "Azərbaycan dilində eşidilən hər bir şeyi, tam dəqiqliyi ilə və səliqəli şəkildə yazılmasını təmin etməlidir. Sistemin Məqsədi WhatsApp üzərindən gələn müştəri mesajlarını Azərbaycan dilində avtomatik olaraq transkript edəcək və müştəri dəstəyi üçün optimallaşdırılmış AI modeli ilə inteqrasiya ediləcək. Sistem, müştərilərin məhsul, xidmət və təmir prosesləri ilə bağlı suallarını dəqiq və səmimi şəkildə cavablandırmaq üçün nəzərdə tutulub.\n• Azərbaycan dilində yazılan və danışılan mesajları dəqiq şəkildə transkript etməlidir.\n• Regional ləhcələr və danışıq dilindəki fərqliliklərə uyğunlaşa bilməlidir.\n• Azərbaycan dilində yüksək dəqiqlik təmin etməlidir (ən azı 95% dəqiqlik)",
      temperature: 0.07,
      language: "az",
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
      messages: [
        { role: "system", content: assistantPrompt },
        ...history,
        { role: "user", content: message },
      ],
      model: "llama-3.3-70b-specdec",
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
  const chatDir = path.join(__dirname, "./temp/chat_history", year, month, day);
  if (!fs.existsSync(chatDir)) {
    fs.mkdirSync(chatDir, { recursive: true });
  }
  return path.join(
    chatDir,
    `CHAT_${safeSenderName}_${day}${month}${year.slice(-2)}.json`,
  );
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

// Keçmiş tarixçələri oxumaq üçün funksiya
function readPreviousChats(sender, date, maxMessages = MAX_HISTORY_MESSAGES) {
  const [year, month, day] = date.split("/");
  const chatDir = path.join(__dirname, "./temp/chat_history", year, month);
  const allChats = [];

  if (fs.existsSync(chatDir)) {
    const days = fs.readdirSync(chatDir);
    for (const dayDir of days) {
      const dayPath = path.join(chatDir, dayDir);
      const chatFiles = fs
        .readdirSync(dayPath)
        .filter((file) =>
          file.startsWith(`CHAT_${sender.replace(/[^a-zA-Z0-9]/g, "_")}`),
        );
      for (const file of chatFiles) {
        const filePath = path.join(dayPath, file);
        const chatHistory = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        allChats.push(...chatHistory);
      }
    }
  }

  // Son N mesajı seç
  return allChats.slice(-maxMessages);
}

// Loglama funksiyası
function logActivity(sender, message, type) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${sender}] [${type}]: ${message}
`;
  fs.appendFileSync(
    path.join(__dirname, "./temp/logs/activity.log"),
    logMessage,
    "utf-8",
  );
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
    const imageResponse = await analyzeImage(photo, message);
    logActivity(sender, `Şəkil analizi: ${imageResponse}`, "IMAGE");
    const finalResponse = await handleTextQuery(
      `${message}
${imageResponse}`,
      [],
    );
    console.log("🖼️ Şəkil Analizi Cavabı:", finalResponse);
    logActivity(
      sender,
      `Şəkil analizi cavabı: ${finalResponse}`,
      "IMAGE_RESPONSE",
    );
  }

  if (audio) {
    const transcription = await transcribeAudio(audio);
    logActivity(sender, `Audio transkripsiya: ${transcription}`, "AUDIO");
    const finalResponse = await handleTextQuery(transcription, []);
    console.log("🎧 Audio Transkripsiya Cavabı:", finalResponse);
    logActivity(
      sender,
      `Audio transkripsiya cavabı: ${finalResponse}`,
      "AUDIO_RESPONSE",
    );
  }

  if (message) {
    const history = readPreviousChats(sender, date); // Keçmiş tarixçələri oxu
    const response = await handleTextQuery(message, history);
    console.log("💬 Mətn Cavabı:", response);
    writeChatHistory(sender, date, [
      ...history,
      { role: "user", content: message },
      { role: "assistant", content: response },
    ]);
    logActivity(sender, `Mətn cavabı: ${response}`, "TEXT_RESPONSE");
  }
}

main();
