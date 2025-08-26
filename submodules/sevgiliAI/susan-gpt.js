const fs = require('fs');
const path = require('path');

// messages.json faylının yolu
const messagesFilePath = path.join(__dirname, 'messages.json');

// messages.json faylından mesajları oxuyan funksiya
function readMessages() {
  if (fs.existsSync(messagesFilePath)) {
    const data = fs.readFileSync(messagesFilePath, 'utf-8');
    return JSON.parse(data);
  }
  return [];
}

// messages.json faylına mesajları yazan funksiya
function writeMessages(messages) {
  fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2), 'utf-8');
}

// Son 10 mesajı gətirən funksiya
function getLast10Messages(messages) {
  return messages.slice(-10);
}

// Yeni mesaj əlavə edən funksiya
function addMessage(messages, role, content) {
  messages.push({ role, content });
  return messages;
}

// Əsas funksiya
function main() {
  const userMessage = process.argv.slice(2).join(' ');

  if (!userMessage) {
    console.error('Zəhmət olmasa bir mesaj yazın.');
    process.exit(1);
  }

  // Mesajları oxu
  let messages = readMessages();

  // Son 10 mesajı götür
  const last10Messages = getLast10Messages(messages);

  // Yeni user mesajını əlavə et
  messages = addMessage(messages, 'user', userMessage);

  // Assistant cavabını hazırla (burada sadəcə nümunə cavab)
  const assistantResponse = `Salam balam, necəsən? Sənin mesajın: "${userMessage}"`;
  messages = addMessage(messages, 'assistant', assistantResponse);

  // Mesajları fayla yaz
  writeMessages(messages);

  // Son 10 mesajı göstər
  console.log('Son 10 mesaj:');
  console.log(last10Messages);

  // Assistant cavabını göstər
  console.log(`Assistant: ${assistantResponse}`);
}

// Skripti işə sal
main();
