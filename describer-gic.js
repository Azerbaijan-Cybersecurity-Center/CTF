const fs = require("fs");
const path = require("path");
const { Groq } = require("groq-sdk");
const { exec } = require('child_process');

const imagePath = process.argv[2]; // Fotonun yerini argument olaraq götürür
const userMessage = process.argv.slice(3).join(" "); // Argument mətnini götürür

const command = `jp2a --color-depth=24 --border -f --fill --edges-only --edge-threshold=99 -c --colors '${imagePath}'`;

exec(command, (error, stdout, stderr) => {
    if (error) {
        console.error(`Error: ${error.message}`);
        return;
    }
    if (stderr) {
        console.error(`Stderr: ${stderr}`);
        return;
    }
    console.log(`Stdout: ${stdout}`);
});


if (!imagePath || !userMessage) {
    console.error('\n ❕ İstifadə: node .describer.cjs path/to/image.jpg "description text"');
    process.exit(1);
}

const sistemPromtu = `Sən süni intellektlə gücləndirilmiş WhatsApp Assistantısan.  
Mən sənə şəkil göndərəndə, həmin obyektin tam analizini aparmalısan.  

📌 *Sənin əsas vəzifən:* 
- Şəkildəki obyektin *adını, modelini, brendini, ölçüsünü, rəngini* və digər xüsusiyyətlərini müəyyən et.  
- Onun *məqsədini, istifadəsini və texniki parametrlərini* izah et.  
- Əgər bir cihazdırsa, onun *qiymət aralığını, alternativ modellərini* və mümkün təmir detallarını ver.  
- Verilmiş nümunələri nəzərə alaraq *ən uyğun cavabı formatlanmış şəkildə* təqdim et.  

📌 *Cavabın aşağıdakı formatda olmalıdır:*  
\`\`\`xml
<item> *
  <adı>{ *Məhsulun tam adı* }</adı>
  <brend>{ *Brend adı* }</brend>
  <model>{ *Model nömrəsi və ya adı* }</model>
  <ölçü>{ *Məhsulun ölçüsü, çəkisi və digər fiziki parametrləri* }</ölçü>
  <rəng>{ *Məhsulun rəngi* }</rəng>
  <material>{ *İstehsal materialı* }</material>
  <xüsusiyyətlər>{ *Texniki və funksional xüsusiyyətlər* }</xüsusiyyətlər>
  <təyinat>{ *Məhsulun istifadəsi və məqsədi* }</təyinat>
  <qiymət>{ *Təxmini qiymət (AZN/USD və ya müvafiq valyuta)* }</qiymət>
  <alternativlər>{ *Bu məhsula uyğun alternativlər* }</alternativlər>
</item>
\`\`\`
Əgər şəkildən tam məlumat əldə etmək mümkün deyilsə, *Naməlum* olaraq qeyd et.  
Cavabın düzgün formatlandığından əmin ol və müvafiq emojilərdən istifadə et (💻, 📱, 🔧 və s.).
`;

const base64Image = fs.readFileSync(imagePath, "base64");
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function analyzeImage() {
    try {
        const chatCompletion = await groq.chat.completions.create({
            model: "llama-3.2-90b-vision-preview",
            messages: [
                {
                    "role": "user",
                    "content": [
                        { "type": "text", "text": `${sistemPromtu} \n\n ISRIFADƏÇİ TƏRƏFİNDƏN GONDƏRİLƏN MESAJ: ${userMessage}` },
                        { "type": "image_url", "image_url": { "url": `data:image/jpeg;base64,${base64Image}` } }
                    ]
                }
            ],
            temperature: 0.15,
            max_completion_tokens: 500,
            top_p: 1,
            stream: true,
            stop: '1:://2:://3::',
            seed: 11122001
        });

        for await (const chunk of chatCompletion) {
            const content = chunk.choices[0]?.delta?.content || "";
            if (content) {
                process.stdout.write(content);
            }
        }
    } catch (error) {
        console.error("Xəta baş verdi:", error);
    }
}

analyzeImage();
