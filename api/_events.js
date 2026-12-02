// ───────────────────────────────────────────────────────────────
//  TADBIRLAR RO'YXATI
//
//  Yangi tadbir qo'shish uchun shu faylga yangi blok qo'shing va
//  GitHub'ga saqlang — Vercel o'zi qayta joylashtiradi.
//
//  field: "ism" | "sinf" | "telefon" | "ota_ona" | "extra"
//         ("extra" — "Qo'shimcha ma'lumot" ustuniga yoziladi)
//  check: "sinf" | "telefon" | yo'q
//  optional: true  — o'quvchi "-" yuborib o'tkazib yuborishi mumkin
// ───────────────────────────────────────────────────────────────

const EVENTS = [
  {
    id: "hackaton",
    title: "4 soatlik hackaton — 19-dekabr",
    button: "🏆 Hackaton — 19-dekabr",
    active: true,
    info:
      "🗓 19-dekabr, shanba · 09:00–13:00\n" +
      "📍 Kutubxona\n" +
      "👥 Jamoa: 2–4 kishi, 5–11-sinf\n\n" +
      "Muammo tanlov kuni e'lon qilinadi. Yechim topishga — 4 soat.\n\n" +
      "🏆 Mukofot: qimmatbaho sovg'alar, sertifikat, kitob vaucheri va coin.",
    steps: [
      { label: "Jamoa nomi", field: "ism", prompt: "Jamoangiz nomini yozing." },
      { label: "Kapitan", field: "extra", prompt: "Kapitanning ism familiyasini yozing." },
      { label: "Kapitan sinfi", field: "sinf", check: "sinf", prompt: "Kapitan necha-sinfda o'qiydi? (faqat raqam: 5–11)" },
      { label: "Telefon", field: "telefon", check: "telefon", prompt: "Bog'lanish uchun telefon raqam yuboring.\nMasalan: +998901234567" },
      {
        label: "Jamoa a'zolari",
        field: "extra",
        prompt:
          "Jamoa a'zolarini yozing — har birini yangi qatorda:\n" +
          "Ism Familiya — sinf\n\nMasalan:\nAli Valiyev — 8\nNodira Karimova — 9",
      },
    ],
    done:
      "Arizangiz qabul qilindi! 🏆\n\n" +
      "19-dekabr, shanba, 09:00 da kutubxonada kutamiz.\n" +
      "Noutbuk va zaryadlagich olib kelishni unutmang.\n\n" +
      "G'oliblarni qimmatbaho sovg'alar kutmoqda 🏆",
  },
  {
    id: "togarak",
    title: "Musobaqa robototexnikasi to'garagi",
    button: "🤖 Robototexnika to'garagi",
    active: true,
    info:
      "🗓 Har shanba · 12:00–14:00\n" +
      "📍 Robototexnika xonasi\n" +
      "👥 5–11-sinf · 15 o'rin\n\n" +
      "Shartlar: doimiy qatnashish, fanlardan qarzdorlik bo'lmasligi, " +
      "xulq-atvor bahosi yaxshi bo'lishi, ota-ona roziligi va kirish suhbati.",
    steps: [
      { label: "Ism familiya", field: "ism", prompt: "Ism va familiyangizni yozing." },
      { label: "Sinf", field: "sinf", check: "sinf", prompt: "Necha-sinfda o'qiysiz? (faqat raqam: 5–11)" },
      { label: "Telefon", field: "telefon", check: "telefon", prompt: "Telefon raqamingizni yuboring.\nMasalan: +998901234567" },
      { label: "Ota-ona", field: "ota_ona", prompt: "Ota-onangizning ismi va telefon raqamini yozing.\nMasalan: Valiyev Akmal — +998901234567" },
      { label: "Nima uchun", field: "extra", prompt: "Nima uchun to'garakka qatnashmoqchisiz? 1–2 gapda yozing." },
    ],
    done:
      "Arizangiz qabul qilindi! 🤖\n\n" +
      "Kirish suhbati vaqti haqida ustozlar siz bilan bog'lanadi.\n" +
      "O'rinlar soni cheklangan — 15 kishi.",
  },
  {
    id: "smarthome",
    title: "Aqlli uy loyihalari taqdimoti",
    button: "🏠 Smart home taqdimoti",
    active: true,
    info:
      "🗓 12-dekabr, shanba · 14:00\n" +
      "📍 Robototexnika xonasi\n\n" +
      "O'quvchilarning aqlli uy loyihalari jonli namoyishi. " +
      "Har bir jamoa loyihasini 5 daqiqada taqdim etadi.",
    steps: [
      { label: "Ism familiya", field: "ism", prompt: "Ism va familiyangizni yozing." },
      { label: "Sinf", field: "sinf", check: "sinf", prompt: "Necha-sinfda o'qiysiz? (faqat raqam: 5–11)" },
      { label: "Telefon", field: "telefon", check: "telefon", prompt: "Telefon raqamingizni yuboring.\nMasalan: +998901234567" },
      { label: "Loyiha nomi", field: "extra", prompt: "Loyihangiz nomi va qisqacha tavsifini yozing." },
      {
        label: "Jamoa a'zolari",
        field: "extra",
        optional: true,
        prompt: "Jamoa a'zolari bo'lsa yozing. Yolg'iz bo'lsangiz « - » yuboring.",
      },
    ],
    done:
      "Arizangiz qabul qilindi! 🏠\n\n" +
      "12-dekabr, shanba, 14:00 da robototexnika xonasida kutamiz.\n" +
      "Qurilmangizni va zaryadlagichni olib keling.",
  },
];

module.exports = { EVENTS };
