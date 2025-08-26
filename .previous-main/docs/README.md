
Biznes Avtomatlaşdırma Sistemi

Bu layihə, biznes proseslərinin avtomatlaşdırılması üçün xüsusi hazırlanmış bir sistemdir. Məqsəd müştəri müraciətlərinin analizi, çatdırılma və logistika, depo və satış idarəetməsi, ödəniş və təhlükəsizlik yoxlamaları, təmir və zəmanət xidmətlərinin vahid bir platformada idarə olunmasını təmin etməkdir.


📌 Funksionallıqlar

1️⃣ Müştəri Müraciətlərinin İdarə Edilməsi

Müraciət növləri:

Təmir müraciətləri (müştərinin cihazının qəbul edilməsi, diaqnostika, təmir prosesi, qiymətləndirmə və təhvil)

Satış müraciətləri (müştərinin məhsul sifarişi, depolar üzrə mövcudluq, qiymət və çatdırılma)


Müraciətlərin izlənilməsi: Müştəri sistem üzərindən müraciətinin statusunu izləyə bilər.

Bildirişlər: SMS / WhatsApp / Email ilə avtomatik bildirişlər.


2️⃣ Depo və Satış İdarəetməsi

Depoların real-time idarə edilməsi:

Malların hərəkətinin izlənilməsi

Stok vəziyyətinin avtomatik yenilənməsi


Məhsulun hansı depoda olduğunu avtomatik müəyyənləşdirmə

Depolara uyğun qiymət müəyyənləşdirmə


3️⃣ Çatdırılma və Logistika (Uber API inteqrasiyası)

Müştəri ünvandan asılı olaraq sistem avtomatik çatdırılma qiyməti hesablayır.

Ödəniş təsdiqləndikdən sonra sistem avtomatik kuryer təyin edir və müştəriyə bildiriş göndərir.

Kuryerlər üçün ayrıca idarəetmə paneli mövcuddur.


4️⃣ Ödəniş və Təhlükəsizlik

Müxtəlif ödəniş metodları:

Bank kartı

Elektron pulqabılar

Nağd ödənişin POS terminal üzərindən qəbul edilməsi


Ödəniş təsdiqlənmədən sifariş aktivləşdirilmir.

Təhlükəsizlik və fraud (fırıldaqçılıq) risklərini minimuma endirmək üçün yoxlama sistemi.


5️⃣ Təmir və Zəmanət Xidmətləri

Müştəri müraciəti daxil olduqda avtomatik qeydiyyat və izləmə.

Təmir prosesinin statuslarının real vaxtda yenilənməsi.

Təmir xərclərinin avtomatik hesablanması və müştəriyə təqdim olunması.

Zəmanət müddətinin idarə olunması.



---

🏢 Depolar və Lokasiyalar


---

📌 Quraşdırma və İstifadə

1️⃣ Proyekti Klon Et

git clone https://github.com/senin-github-username/proyekt-adı.git
cd proyekt-adı

2️⃣ Virtual Mühiti Aktiv Et (Python üçün)

python -m venv venv
source venv/bin/activate  # MacOS/Linux
venv\Scripts\activate  # Windows

3️⃣ Lazımi Paketləri Yüklə

pip install -r requirements.txt

4️⃣ Databazanın Qurulması

python manage.py migrate

5️⃣ Serveri Başlat

python manage.py runserver


---

📌 Kod Strukturu

proyekt-adı/
│── backend/                     # Server tərəfində işləyən kodlar
│   ├── core/                    # Əsas konfiqurasiyalar
│   ├── api/                     # REST API üçün endpointlər
│   ├── models/                   # Database modelləri
│   ├── services/                 # Biznes məntiqi və proseslər
│   ├── tests/                    # Testlər
│
│── frontend/                     # İstifadəçi interfeysi (React, Vue və s.)
│   ├── components/               # UI komponentləri
│   ├── pages/                    # Fərqli səhifələr
│
│── docs/                         # Layihə sənədləri
│── scripts/                      # Avtomatlaşdırma üçün skriptlər
│── README.md                     # Bu sənəd


---

🛠 Gelişdirmə Prosesi

Yeni bir xüsusiyyət əlavə etmək üçün:
1️⃣ Yeni bir branch yarat:

git checkout -b yeni-xususiyyet

2️⃣ Dəyişiklikləri et və commit et:

git add .
git commit -m "Yeni xüsusiyyət əlavə edildi"

3️⃣ Branchı push et və GitHub-da Pull Request aç:

git push origin yeni-xususiyyet


---

📌 Texnologiyalar və API-lər


---

📌 Yol Xəritəsi

✅ 1.0 Versiyası - Əsas funksionallıq işləyir
🔄 2.0 Versiyası - AI əsaslı ödəniş təhlükəsizlik yoxlaması
🚀 Gələcəkdə - AI ilə avtomatik müraciət və mesaj cavablandırma






#nodejs npm və digər qurulmali olan paketler
	apt-get update && apt-get install php nodejs npm 

#groq sdk ve diger npm paketlerin8 yuklemek
	npm install -g groq-sdk @groq/cli && npm install -D @types/express @types/node && npm install express body-parser cors lodash axios mongoose winston nodemon prettier && npm fund && npm audit

#groq api key export edilmelidir env deyiseni kimi
	GROQ_API_KEY='gh_****'

#pretty formayla 
	npm install -g prettier && prettier --write models/llama-3.2-90b-vision-preview/.v1.js
	

#php serveri ise salmaq ucun
	php -S localhost:7777 


╰─⠠⠵ node .assistant.cjs --sender "jsjsjjsj" --history "jdjsjjsjd histoyshsb here" --message "sjsjnsalama isndns"
Salam! 😊

Nə istəyirsiz? Yardıma ehtiyacınız var mı? 🤔

Xahiş edirəm, sualınızı yazın, mən sizə kömək edəcəyəm! 💬%     ╭─u0_a1130 at localhost in ~/ProjectAI/WP-AutoResponder-AI
 







🔷EDILENLER YENI API ILE ISLEMESI UCUN API MODULUNUN "npm i whatsapp-web.js" ILƏ ƏLAVƏ OLUNMASİDİR 

 




Aşağıda, sizin təqdim etdiyiniz kodu əsas alaraq, son 30-40 mesajı dinamik şəkildə saxlaya bilən və Groq API ilə inteqrasiya olunan bir JavaScript skripti təqdim edirəm. Bu skript, **messages.json** faylından mesajları oxuyur, son 30-40 mesajı kontekst kimi istifadə edir və yeni mesajları əlavə edir.

### Skript: `assistant.js`

```javascript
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
const formattedMessage = `WHATSAPP NÖMRƏMIZƏ ${sender} ADLI MÜŞTƏRIDƏN GÖNDƏRILMIŞ MESAJ:\n\n${message}\n\nCHAT TARIXÇƏSI:\n${history}`;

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
function getLastMessages(messages, limit = 40) {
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
  const lastMessages = getLastMessages(messages, 40);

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
```

---

### İzləmə:
1. **messages.json** faylı yaradın və içərisinə boş bir array (`[]`) əlavə edin.
2. **assistant.js** faylını yaradın və yuxarıdakı kodu içərisinə yapışdırın.
3. Terminalda aşağıdakı əmrləri işlədin:

```bash
node assistant.js --sender "Müştəri Adı" --message "Salam, mənə kömək edə bilərsinizmi?"
```

---

### Nəticə:
- Skript, **messages.json** faylından son 30-40 mesajı oxuyur və yeni mesajı əlavə edir.
- Yeni mesaj əlavə edildikdən sonra, assistant cavab verir və bu cavab da **messages.json** faylına yazılır.
- Hər dəfə skript işə düşəndə, son 30-40 mesajı kontekst kimi istifadə edir və yeni mesajlaşma tarixini yeniləyir.

---

### Nümunə `messages.json` faylı:

```json
[
  {
    "role": "user",
    "content": "WHATSAPP NÖMRƏMIZƏ Müştəri Adı ADLI MÜŞTƏRIDƏN GÖNDƏRILMIŞ MESAJ:\n\nSalam, mənə kömək edə bilərsinizmi?\n\nCHAT TARIXÇƏSI:\n"
  },
  {
    "role": "assistant",
    "content": "Salam, əlbəttə! Sizə necə kömək edə bilərəm?"
  }
]
```

---

### Əlavə Qeydlər:
- Bu skript, Groq API ilə inteqrasiya olunub və dinamik şəkildə son 30-40 mesajı saxlamaq qabiliyyətinə malikdir.
- Əgər daha çox mesaj saxlamaq istəyirsinizsə, `getLastMessages` funksiyasında `limit` parametrini artıra bilərsiniz.
- Skripti inkişaf etdirərək, daha mürəkkəb funksionallıq əlavə edə bilərsiniz (məsələn, mesajların vaxtı, istifadəçi adı və s.).
