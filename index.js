import { Highrise, Emotes } from "highrise-js";

const client = new Highrise.Client();

// ⭐ لیست VIP
let vipUsers = [];

// ⭐ وقتی کسی وارد روم می‌شود
client.on("playerJoin", async (player) => {
  client.chat("سلام خوش آمدید به قهوه خونه ما 😊 لطفا برای دنس عددی بین 1 تا 225 وارد کنید.");
});

// ⭐ چت دستورات
client.on("chatCreate", async (msg) => {
  let text = msg.content.trim();
  let user = msg.authorId;

  // ⭐ دستور دنس
  if (!isNaN(text)) {
    let num = parseInt(text);
    if (num >= 1 && num <= 225) {
      client.emote(user, num);
      client.chat(`دنس شماره ${num} فعال شد ✨`);
      return;
    }
  }

  // ⭐ توقف دنس
  if (text === "متوقف") {
    client.emote(user, Emotes.Idle);
    client.chat("دنس متوقف شد. 😌");
    return;
  }

  // ⭐ رفتن به طبقه 1
  if (text.toLowerCase() === "f1") {
    client.teleport(user, { x: 0, y: 0, z: 0 });
    client.chat("شما به طبقه اول منتقل شدید ⬆️");
    return;
  }

  // ⭐ رفتن به طبقه 2
  if (text.toLowerCase() === "f2") {
    client.teleport(user, { x: 0, y: 10, z: 0 });
    client.chat("شما به طبقه دوم منتقل شدید ⬆️⬆️");
    return;
  }

  // ⭐ اضافه کردن VIP
  if (text.startsWith("add vip ")) {
    let id = text.split(" ")[2];
    vipUsers.push(id);
    client.chat(`کاربر ${id} به لیست VIP اضافه شد 🌟`);
    return;
  }

  // ⭐ حذف VIP
  if (text.startsWith("remove vip ")) {
    let id = text.split(" ")[2];
    vipUsers = vipUsers.filter(u => u !== id);
    client.chat(`کاربر ${id} از لیست VIP حذف شد ❌`);
    return;
  }

  // ⭐ اگر یوزر VIP باشد پیام مخصوص بده
  if (vipUsers.includes(user)) {
    client.chat("🔥 خوش آمدی VIP عزیز ما 🔥");
  }

});

// ⭐ وصل‌شدن به Highrise
client.login(process.env.TOKEN);
