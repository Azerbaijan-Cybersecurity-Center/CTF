const Groq = require("groq-sdk");
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const readline = require("readline");
const { GROQ_API_KEYS } = require("./config/env");

const groq = new Groq({ apiKey: GROQ_API_KEYS[0] });
const chatHistoryPath = path.join(__dirname, "chat_history");
const logFilePath = path.join(__dirname, "logs/activity.log");

// Sistem promtlarını oxu
const visionPrompt = fs.readFileSync(path.join(__dirname, "system_prompts/vision_prompt.txt"), "utf-8");
const assistantPrompt = fs.readFileSync(path.join(__dirname, "system_prompts/assistant_prompt.txt"), "utf-8");

// Şəkil sıxışdırma funksiyası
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

// API Key rotasiyası
let currentApiKeyIndex = 0;
function getNextApiKey() {
  currentApiKeyIndex = (currentApiKeyIndex + 1) % GROQ_API_KEYS.length;
  return GROQ_API_KEYS[currentApiKeyIndex];
}

// API çağırışı
async function callGroqAPI(messages, model) {
  let retries = GROQ_API_KEYS.length;
  while (retries > 0) {
    try {
      const groq = new Groq({ apiKey: getNextApiKey() });
      const response = await groq.chat.completions.create({ messages, model });
      return response;
    } catch (error) {
      console.error(`API Xətası (Qalan cəhdlər: ${retries - 1}):`, error.message);
      retries--;
    }
  }
  throw new Error("Bütün API açarları uğursuz oldu.");
}

// Şəkil analizi
async function analyzeImage(imagePath) {
  const compressedImagePath = path.join(__dirname, "temp/compressed_image.jpg");
  await compressImage(imagePath, compressedImagePath);
  const base64Image = fs.readFileSync(compressedImagePath, "base64");

  const response = await callGroqAPI(
    [
      { role: "system", content: visionPrompt },
      {
        role: "user",
        content: [
          { type: "text", text: "Bu şəkildəki obyektləri analiz et." },
          { type: "image_url", image_url: { url: `data:image/jpeg;base64,${base64Image}` } },
        ],
      },
    ],
    "llama-3.2-90b-vision-preview"
  );
  return response.choices[0].message.content;
}

// Mətn sorğuları
async function handleTextQuery(message, history) {
  const response = await callGroqAPI(
    [
      { role: "system", content: assistantPrompt },
      ...history,
      { role: "user", content: message },
    ],
    "llama-3.3-70b-specdec"
  );
  return response.choices[0].message.content;
}

// Chat tarixçəsi funksiyaları
function getChatFilePath(sender) {
  const safeSenderName = sender.replace(/[^a-zA-Z0-9]/g, "_");
  return path.join(chatHistoryPath, `${safeSenderName}.json`);
}

function readChatHistory(sender) {
  const filePath = getChatFilePath(sender);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  }
  return [];
}

function writeChatHistory(sender, history) {
  const filePath = getChatFilePath(sender);
  fs.writeFileSync(filePath, JSON.stringify(history, null, 2), "utf-8");
}

// Loglama funksiyası
function logActivity(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\n`;
  fs.appendFileSync(logFilePath, logMessage, "utf-8");
}

// Interaktiv rejim
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

async function interactiveMode() {
  console.log("📱 WhatsApp AI Asistanına xoş gəlmisiniz!");
  const type = await askQuestion("Növ seçin (şəkil/text): ");
  const input = await askQuestion(type === "şəkil" ? "Şəkil yolunu daxil edin: " : "Mətn sorğusunu daxil edin: ");

  if (type === "şəkil") {
    const response = await analyzeImage(input);
    console.log("🖼️ Şəkil Analizi Cavabı:", response);
  } else if (type === "text") {
    const sender = await askQuestion("Göndərən adı: ");
    const history = readChatHistory(sender);
    const response = await handleTextQuery(input, history);
    console.log("💬 Mətn Cavabı:", response);
    writeChatHistory(sender, [...history, { role: "user", content: input }, { role: "assistant", content: response }]);
  } else {
    console.error("❌ Xəta: Yanlış növ seçildi!");
  }

  rl.close();
}

interactiveMode();
