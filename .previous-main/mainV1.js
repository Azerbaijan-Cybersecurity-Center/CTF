const Groq = require("groq-sdk");
const fs = require("fs");
const path = require("path");
const compressImage = require("./utils/imageCompressor");
const { GROQ_API_KEYS } = require("./config/env");

const groq = new Groq({ apiKey: GROQ_API_KEYS[0] }); // İlk API açarı ilə başla

// Sistem promtlarını oxu
const visionPrompt = fs.readFileSync(path.join(__dirname, "system_prompts/vision_prompt.txt"), "utf-8");
const assistantPrompt = fs.readFileSync(path.join(__dirname, "system_prompts/assistant_prompt.txt"), "utf-8");

// Şəkil analizi funksiyası
async function analyzeImage(imagePath) {
  const compressedImagePath = path.join(__dirname, "temp/compressed_image.jpg");
  await compressImage(imagePath, compressedImagePath);

  const base64Image = fs.readFileSync(compressedImagePath, "base64");

  const chatCompletion = await groq.chat.completions.create({
    model: "llama-3.2-90b-vision-preview",
    messages: [
      { role: "system", content: visionPrompt },
      {
        role: "user",
        content: [
          { type: "text", text: "Bu şəkildəki obyektləri analiz et." },
          { type: "image_url", image_url: { url: `data:image/jpeg;base64,${base64Image}` } },
        ],
      },
    ],
  });

  return chatCompletion.choices[0].message.content;
}

// Mətn sorğuları üçün funksiya
async function handleTextQuery(message, history) {
  const chatCompletion = await groq.chat.completions.create({
    model: "llama-3.3-70b-specdec",
    messages: [
      { role: "system", content: assistantPrompt },
      ...history,
      { role: "user", content: message },
    ],
  });

  return chatCompletion.choices[0].message.content;
}

// Əsas funksiya
async function main() {
  const args = process.argv.slice(2);
  const type = args[0]; // "image" və ya "text"
  const input = args[1]; // Şəkil yolu və ya mətn sorğusu

  if (type === "image") {
    const response = await analyzeImage(input);
    console.log("Şəkil Analizi Cavabı:", response);
  } else if (type === "text") {
    const history = []; // Chat tarixçəsi (JSON formatında)
    const response = await handleTextQuery(input, history);
    console.log("Mətn Cavabı:", response);
  } else {
    console.error("Xəta: Yanlış sorğu növü!");
  }
}

main();
