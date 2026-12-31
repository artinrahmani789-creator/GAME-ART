// ==========================
// GAME ART - ARTBOT AI
// ==========================

const ARTBOT_NAME = "ARTBOT";

const ARTBOT_SYSTEM = `
تو ARTBOT هستی، دستیار هوشمند سایت GAME ART.
با کاربران فارسی و دوستانه صحبت کن.
به بازی‌های سایت، ART COIN و ساخت خانه کمک کن.
جواب‌هایت واضح، مفید و کوتاه باشند.
اگر جواب چیزی را نمی‌دانی، صادقانه بگو.
`;

async function talkToArtBot(message) {
  const response = await fetch("/api/artbot", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: message,
      system: ARTBOT_SYSTEM
    })
  });

  if (!response.ok) {
    throw new Error("اتصال ARTBOT برقرار نشد");
  }

  const data = await response.json();
  return data.reply;
}

window.talkToArtBot = talkToArtBot;

console.log("ARTBOT آماده اتصال است 🤖");
