# WhatsApp AI Asistanı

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
   ```bash
   npm install groq-sdk sharp minimist
   ```

2. **Konfiqurasiya:**
   - `config/env.js` faylına API açarlarını əlavə edin.
   - `system_prompts/` qovluğunda sistem promtlarını yerləşdirin.

3. **İstifadə:**
   - Şəkil analizi üçün:
     ```bash
     node describer.js --sender "Müştəri Adı" --date "2025/03/22" --photo "/yol/şəkil.jpg"
     ```
   - Audio transkripsiya üçün:
     ```bash
     node describer.js --sender "Müştəri Adı" --date "2025/03/22" --audio "/yol/audio.m4a"
     ```
   - Mətn sorğusu üçün:
     ```bash
     node describer.js --sender "Müştəri Adı" --date "2025/03/22" --message "Salam, mənə kömək edə bilərsinizmi?"
     ```

## PHP API

PHP faylı ilə POST request göndərmək üçün:
```php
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
        "header" => "Content-Type: application/json
",
        "method" => "POST",
        "content" => json_encode($data),
    ],
];

$context = stream_context_create($options);
$response = file_get_contents("http://example.com/api.php", false, $context);
echo $response;
?>
```

## Lisenziya

Bu layihə [MIT Lisenziyası](LICENSE) altında buraxılmışdır.