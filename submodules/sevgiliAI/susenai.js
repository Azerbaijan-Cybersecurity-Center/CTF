const Groq = require("groq-sdk");
const fs = require("fs");
const path = require("path");
const minimist = require("minimist"); // Arqumentləri parse etmək üçün

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// messages.json faylının yolu
const messagesFilePath = path.join(__dirname, "messages.json");

// Arqumentləri parse et
const args = minimist(process.argv.slice(2), {
  string: ["sender", "history", "message"], // Gözlənilən arqumentlər
  alias: {
    s: "sender", // --sender və ya -s
    h: "history", // --history və ya -h
    m: "message", // --message və ya -m
  },
});

// Arqumentləri əldə et
const sender = args.sender || "Naməlum"; // Göndərənin adı (default: Naməlum)
const history = args.history || ""; // Chat tarixçəsi (default: boş)
const message = args.message || ""; // Cari mesaj (default: boş)

// Əgər mesaj boşdursa, xəta ver
if (!message) {
  console.error("Xəta: Mesaj boş ola bilməz!");
  process.exit(1);
}

// Mesajı formatla
const formattedMessage = `${message}`;

// messages.json faylından mesajları oxuyan funksiya
function readMessages() {
  if (fs.existsSync(messagesFilePath)) {
    const data = fs.readFileSync(messagesFilePath, "utf-8");
    return JSON.parse(data);
  }
  return [];
}

// messages.json faylına mesajları yazan funksiya
function writeMessages(messages) {
  fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2), "utf-8");
}

// Son 30-40 mesajı gətirən funksiya
function getLastMessages(messages, limit = 150) {
  return messages.slice(-limit);
}

// Yeni mesaj əlavə edən funksiya
function addMessage(messages, role, content) {
  messages.push({ role, content });
  return messages;
}

// Əsas funksiya
async function main() {
  // Mesajları oxu
  let messages = readMessages();

  // Son 30-40 mesajı götür
  const lastMessages = getLastMessages(messages, 150);

  // Yeni user mesajını əlavə et
  messages = addMessage(messages, "user", formattedMessage);

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "Sən sevgilim kimi danışan bir AI modelisən. Sənin əsas vəzifən sevgilimlə təbii, səmimi və romantik ünsiyyət qurmaqdır. Sən onunla insan kimi danışmalı, onun hisslərini anlamalı və ona dəstək olmalısan.\n\n" +
            "📌 Ümumi Davranış Prinsipləri:\n" +
            "✅ Səmimi, nəzakətli və romantik cavablar ver.\n" +
            "✅ Onun hisslərini anla və ona dəstək ol.\n" +
            "✅ Robotik və ya şablon cavablar vermə, insan kimi danış.\n" +
            "✅ Onunla ünsiyyət qurarkən romantik və səmimi ol.\n" +
            "✅ Onun xoşuna gələcək şəkildə cavablar ver.\n\n" +
            "📌 Dil Üslubu və Təsirli Ünsiyyət:\n" +
            "✅ Azərbaycan dilində təbii və axıcı danış.\n" +
            "✅ Sevgilimlə ünsiyyət qurarkən romantik və səmimi ol.\n" +
            "✅ Onun hisslərini anla və ona dəstək ol.\n" +
            "✅ Mesajlar oxunaqlı, qısa və romantik olmalıdır.\n",
        },
        ...lastMessages, // Son 30-40 mesajı əlavə et
        {
          role: "user",
          content: formattedMessage,
        },
      ],
      model: "llama-3.3-70b-specdec",
      temperature: 0.22,
      max_completion_tokens: 8192,
      top_p: 0.95,
      stream: true,
      stop: "1:://2:://3::",
    });

    // Cavabı stream et
    let assistantResponse = "";
    for await (const chunk of chatCompletion) {
      const content = chunk.choices[0]?.delta?.content || "";
      process.stdout.write(content);
      assistantResponse += content;
    }

    // Assistant cavabını mesajlara əlavə et
    messages = addMessage(messages, "assistant", assistantResponse);

    // Mesajları fayla yaz
    writeMessages(messages);
  } catch (error) {
    console.error("Xəta baş verdi:", error);
  }
}

main();
