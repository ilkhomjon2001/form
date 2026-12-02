# Telegram bot — tadbirlarga ro'yxatdan o'tish

**Bot: [@nt_events_bot](https://t.me/nt_events_bot)** — ishga tushirilgan.

Najot Ta'lim Maktabi tadbirlariga o'quvchilar Telegram orqali ro'yxatdan o'tadi.
Arizalar Jotform jadvaliga tushadi.

## Fayllar

| Fayl | Nima qiladi |
|---|---|
| `api/telegram.js` | Botning asosiy kodi (webhook) |
| `api/_events.js` | **Tadbirlar ro'yxati — faqat shu faylni tahrirlaysiz** |

## Sozlash (bajarilgan)

1. Telegramda **@BotFather** ga `/newbot` yuboring, bot nomini bering.
   BotFather sizga **token** beradi (uzun matn). Uni hech kimga bermang.
2. Vercel → loyiha → **Settings → Environment Variables** bo'limiga kiring va qo'shing:
   - `BOT_TOKEN` = BotFather bergan token
   - `WEBHOOK_SECRET` = o'zingiz o'ylab topgan parol (ixtiyoriy, lekin tavsiya etiladi)
   - `ADMIN_CHAT_ID` = ustozlar guruhining ID raqami (ixtiyoriy — har bir ariza
     o'sha guruhga xabar bo'lib tushadi)
3. **Redeploy** tugmasini bosing.
4. Brauzerda quyidagi manzilni oching (TOKEN va SECRET o'rniga o'zingiznikini qo'ying):

```
https://api.telegram.org/botTOKEN/setWebhook?url=https://SAYT.vercel.app/api/telegram&secret_token=SECRET
```

`{"ok":true}` javobi kelsa — bot ishga tushdi.

5. Telegramda botga `/start` yuboring va sinab ko'ring.

## Yangi tadbir qo'shish

`api/_events.js` faylini oching va yangi blok qo'shing:

```js
{
  id: "yangi",                        // lotin harflari, probelsiz
  title: "Tadbir to'liq nomi",        // jadvalda shu nom ko'rinadi
  button: "🎯 Tugma matni",
  active: true,                        // false qilsangiz, botda ko'rinmaydi
  info: "🗓 Sana · vaqt\n📍 Joy\n\nQisqacha tavsif.",
  steps: [
    { label: "Ism familiya", field: "ism",     prompt: "Ism va familiyangizni yozing." },
    { label: "Sinf",         field: "sinf",    check: "sinf",    prompt: "Necha-sinfda o'qiysiz?" },
    { label: "Telefon",      field: "telefon", check: "telefon", prompt: "Telefon raqamingiz?" },
    { label: "Izoh",         field: "extra",   optional: true,   prompt: "Qo'shimcha izoh. Bo'lmasa « - » yuboring." }
  ],
  done: "Arizangiz qabul qilindi!"
}
```

`field` qiymatlari: `ism`, `sinf`, `telefon`, `ota_ona`, `extra`
(`extra` — "Qo'shimcha ma'lumot" ustuniga yoziladi).

Faylni GitHub'ga saqlashingiz bilan Vercel o'zi qayta joylashtiradi.

## Tadbirni yopish

Tadbir tugagach `active: true` ni `active: false` ga o'zgartiring —
bot menyusidan yo'qoladi, lekin eski arizalar saqlanib qoladi.

## To'g'ridan-to'g'ri havola

Har bir tadbirga alohida havola ishlaydi — posterdagi QR kodga shuni qo'ysa bo'ladi:

```
https://t.me/nt_events_bot?start=hackaton
https://t.me/nt_events_bot?start=togarak
https://t.me/nt_events_bot?start=smarthome
```

Bu havolani ochgan o'quvchi to'g'ridan-to'g'ri o'sha tadbir anketasiga tushadi.
