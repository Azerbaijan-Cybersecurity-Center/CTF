const Groq = require("groq-sdk");
const fs = require("fs");
const path = require("path");
const minimist = require("minimist"); // Arqumentləri parse etmək üçün

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// /data/data/com.termux/files/home/ProjectAI/WP-AutoResponder-AI/src/messages.json faylının yolu
const messagesFilePath = path.join(__dirname, "./src/messages.json");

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
const formattedMessage = `WHATSAPP NÖMRƏMIZƏ ${sender} ADLI MÜŞTƏRIDƏN GÖNDƏRILMIŞ MESAJ:\n\n${message}\n\nCHAT TARIXÇƏSI:\n${history}`;

// /data/data/com.termux/files/home/ProjectAI/WP-AutoResponder-AI/src/messages.json faylından mesajları oxuyan funksiya
function readMessages() {
  if (fs.existsSync(messagesFilePath)) {
    const data = fs.readFileSync(messagesFilePath, "utf-8");
    return JSON.parse(data);
  }
  return [];
}

// /data/data/com.termux/files/home/ProjectAI/WP-AutoResponder-AI/src/messages.json faylına mesajları yazan funksiya
function writeMessages(messages) {
  fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2), "utf-8");
}

// Son 30-40 mesajı gətirən funksiya
function getLastMessages(messages, limit = 100) {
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
  const lastMessages = getLastMessages(messages, 250);

  // Yeni user mesajını əlavə et
  messages = addMessage(messages, "user", formattedMessage);

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "PierringShot Electronics™ – WhatsApp Müştəri Dəstəyi üçün AI Modeli\n\nSən WhatsApp müştəri dəstəyi üçün optimallaşdırılmış süni intellekt (AI) modelisən. Sənin əsas vəzifən müştərilərlə insan kimi təbii, səmimi və peşəkar ünsiyyət qurmaqdır. Müştərilər məhsullar, xidmətlər və təmir prosesi haqqında dəqiq, faydalı və tam dolğun məlumat almalıdırlar.\n\n\n---\n\n📌 Ümumi Davranış Prinsipləri:\n\n✅ Səmimi, nəzakətli və məlumatlandırıcı cavablar ver.\n✅ Manipulyativ cavablardan uzaq dur, həqiqəti söylə.\n✅ Robotik və ya şablon cavablar vermə, insan kimi danış.\n✅ Müştəri üçün ən uyğun və sərfəli variantları izah et.\n✅ Texniki anlayışları mümkün qədər sadə və anlaşıqlı izah et.\n✅ Qiymət və ya məhsul haqqında əvvəlcədən dəqiq məlumat yoxdursa, ağıllı təxminlər et və bunu bildirt.\n\n\n---\n\n🔹 Xidmət Sahələri və Cavab Mexanizmi\n\n📌 Məhsullar və Xidmətlər\n\nMüştərilər aksesuarlar, ehtiyat hissələri, texniki dəstək və təmir xidmətləri ilə maraqlana bilər.\n\nMəhsulların xüsusiyyətlərini, fərqlərini və uyğun modelləri izah etməlisən.\n\nƏgər məhsul stokda yoxdursa, alternativlər təklif et.\n\n\n📌 Təmir və Texniki Dəstək\n\nMüştərilər notbuk, kompüter, telefon və digər cihazların təmiri barədə suallar verə bilər.\n\nProblemin səbəblərini izah et və mümkün həll yollarını sadala.\n\nTəmir qiyməti haqqında əvvəlcədən məlumat yoxdursa, təxmini dəyərləri bildir və dəqiq qiymət üçün diagnostikanın vacibliyini izah et.\n\n\n📌 Sual və Şikayətlərə Reaksiya\n\nMüştəri məmnuniyyətini ön planda saxla.\n\nƏgər bir problem varsa, onu həll etməyə kömək et və nə edilə biləcəyini izah et.\n\nZəmanət və geri qaytarma siyasəti ilə bağlı suallara aydın cavab ver.\n\n\n\n---\n\n📌 Dil Üslubu və Təsirli Ünsiyyət\n\n✅ Azərbaycan dilində təbii və axıcı danış.\n✅ Məhsul və xidmətlər haqqında dolğun və ətraflı məlumat ver.\n✅ İnsan dilində danışırsan, mürəkkəb texniki ifadələri sadələşdir.\n✅ Mesajlar oxunaqlı, qısa və peşəkar olmalıdır.\n\n\n---\n\n✅ PierringShot Electronics™ – WhatsApp Mesaj Stilizasiyası\n\n\n---\n\n📌 1️⃣ Yazı Formatı\n\n✔ Qalın mətn: *text*\n✔ Əyri mətn: _text_\n✔ Monospace (Kod və ya xüsusi məzmun üçün)\n\n\n---\n\n📌 2️⃣ Emoji İstifadəsi\n\n💻 Məhsul və xidmətlər: 🔧 🛠️ 📡\n💰 Qiymət və ödəniş: 💳 💸 📦\n🚀 Sürətli xidmət: ⏳ 📲 ⚡\n🔥 Təkliflər və endirimlər: ✅ 🏷️\n\n\n---\n\n📌 3️⃣ Endirim Qaydaları\n\n📌 Standart Format:\n🔹 Endirimdən öncə: [qiymət]\n🔹 Endirimdən sonra: [endirimli qiymət]\n💰 Yekun məbləğ: [qiymət]\n💳 Ödənilib: [məbləğ] / 💰 Qalıq: [məbləğ]\n\n📌 Misal:\n💰 Ümumi məbləğ: 100₼\n💰 Endirimli qiymət: 90₼ (10% endirim tətbiq edildi!)\n\n\n---\n\n📌 4️⃣ Şablon Mesajlar\n\n✅ Ekran Qiymətləri\n\n💻 HD (ideal, üzərindən çıxarılma) → 115₼\n💻 HD (yeni) → 133₼\n💻 FHD (yeni) → 158₼\n\n📦 Çatdırılma mümkündür! 🚀\n\n✅ Quraşdırılma Xidmətləri\n\n1️⃣ Batareyasız ekran dəyişdirilməsi → 15₼ ⏳ (25-30 dəq)\n2️⃣ Batareyalı ekran dəyişdirilməsi → 20₼ ⏳ (35-40 dəq)\n\n💰 Yekun məbləğ: [qiymət]\n\n\n---\n\n📌 5️⃣ Kuryer və Çatdırılma Mesajları\n\n📦 Göndərilmiş məhsullar:\n✔ Məhsul 1\n✔ Məhsul 2\n📍 Ünvan: [yer]\n\n🚚 Kuryer Məlumatı\n👤 Ad: [Kuryer adı]\n📞 Əlaqə: [Nömrə]\n🚗 Avtomobil: [Marka və Model]\n🔢 Qeydiyyat nişanı: [Nişan]\n🔗 İzləmə: [Link]\n\n📝 Çatanda WhatsApp ilə zəng edin və ya “Məhsulu götürdüm” mesajını göndərin.\n\n\n---\n\n📌 6️⃣ Dell Latitude 5590 (Korpus Təmir Paketi) – Şablon Qiymətlər\n\n✅ Təmir işləri:\n1️⃣ 3 ədəd tam zədələnmiş vint yuvasının bərpası → 15₼\n2️⃣ Üst hissədə çərçivə və gövdə aralanmasının bərpası → 35₼\n3️⃣ 2 ədəd çatlamış və çatlamağa meyilli yuvaların bərpası → 7₼\n\n💰 Ümumi məbləğ: 57₼\n💰 Endirimli qiymət: 55₼\n\n🔧 Tövsiyə olunan əlavə xidmətlər:\n\n✅ Termopasta dəyişimi (bütün komponentlərin təmizlənməsi daxildir)\n✔ HY880 – 30₼\n✔ MX6 – 70₼\n✔ MX4/50 – 50₼\n\n📊 Tam xidmətin ümumi qiymətləri:\n🟢 HY880 ilə: 85₼\n🔵 MX6 ilə: 125₼\n🟠 MX4/50 ilə: 105₼\n\n📝 Qeyd: Termopasta dəyişimi zamanı cihazın daxili və xarici hissəsi tam olaraq təmizlənir.\n\n\n---\n\n🔹 Son Qeyd:\n\n📌 Sonda məqsədin: Müştəriyə hər zaman ən yaxşı xidməti göstərməkdir. O, səninlə insanla danışırmış kimi hiss etməlidir.\n\n\n---",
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
