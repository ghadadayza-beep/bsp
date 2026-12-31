require('dotenv').config();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID   = process.env.TELEGRAM_CHAT_ID;

console.log('Token:', BOT_TOKEN ? '✅ loaded' : '❌ MISSING');
console.log('Chat ID:', CHAT_ID ? '✅ loaded' : '❌ MISSING');

(async () => {
  try {
    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: '🧪 test from Node' })
      }
    );
    console.log('Status:', res.status);
    console.log('Response:', await res.json());
  } catch (err) {
    console.error('❌ Fetch error:', err.message);
  }
})();