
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

 
