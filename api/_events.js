// ───────────────────────────────────────────────────────────────
//  TADBIRLAR ROʻYXATI
//
//  Yangi tadbir qoʻshish uchun shu faylga yangi blok qoʻshing va
//  GitHubʼga saqlang — Vercel oʻzi qayta joylashtiradi.
//
//  field: "ism" | "sinf" | "telefon" | "ota_ona" | "extra"
//         ("extra" — "Qoʻshimcha maʼlumot" ustuniga yoziladi)
//  check: "sinf" | "telefon" | yoʻq
//  optional: true  — oʻquvchi "-" yuborib oʻtkazib yuborishi mumkin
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
      "Muammo tanlov kuni eʼlon qilinadi. Yechim topishga — 4 soat.\n\n" +
      "🏆 Mukofot: qimmatbaho sovgʻalar, sertifikat, kitob vaucheri va coin.",
    rules: {
      file: "qoidalar-hackaton.pdf",
      caption: "📄 Hackaton qoidalari — roʻyxatdan oʻtishdan oldin oʻqib chiqing.",
    },
    steps: [
      { label: "Jamoa nomi", field: "ism", prompt: "Jamoangiz nomini yozing." },
      { label: "Kapitan", field: "extra", prompt: "Kapitanning ism familiyasini yozing." },
      { label: "Kapitan sinfi", field: "sinf", check: "sinf", prompt: "Kapitan necha-sinfda oʻqiydi? (faqat raqam: 5–11)" },
      { label: "Telefon", field: "telefon", check: "telefon", prompt: "Bogʻlanish uchun telefon raqam yuboring.\nMasalan: +998901234567" },
      {
        label: "Jamoa aʼzolari",
        field: "extra",
        prompt:
          "Jamoa aʼzolarini yozing — har birini yangi qatorda:\n" +
          "Ism Familiya — sinf\n\nMasalan:\nAli Valiyev — 8\nNodira Karimova — 9",
      },
    ],
    done:
      "Arizangiz qabul qilindi! 🏆\n\n" +
      "19-dekabr, shanba, 09:00 da kutubxonada kutamiz.\n" +
      "Noutbuk va zaryadlagich olib kelishni unutmang.\n\n" +
      "Gʻoliblarni qimmatbaho sovgʻalar kutmoqda 🏆",
  },
  {
    id: "togarak",
    title: "Musobaqa robototexnikasi toʻgaragi",
    button: "🤖 Robototexnika toʻgaragi",
    active: true,
    info:
      "🗓 Har shanba · 12:00–14:00\n" +
      "📍 Robototexnika xonasi\n" +
      "👥 5–11-sinf · 15 oʻrin\n\n" +
      "Shartlar: doimiy qatnashish, xulq-atvor bahosi yaxshi boʻlishi, " +
      "ota-ona roziligi va kirish suhbati.",
    steps: [
      { label: "Ism familiya", field: "ism", prompt: "Ism va familiyangizni yozing." },
      { label: "Sinf", field: "sinf", check: "sinf", prompt: "Necha-sinfda oʻqiysiz? (faqat raqam: 5–11)" },
      { label: "Telefon", field: "telefon", check: "telefon", prompt: "Telefon raqamingizni yuboring.\nMasalan: +998901234567" },
      { label: "Ota-ona", field: "ota_ona", prompt: "Ota-onangizning ismi va telefon raqamini yozing.\nMasalan: Valiyev Akmal — +998901234567" },
      { label: "Nima uchun", field: "extra", prompt: "Nima uchun toʻgarakka qatnashmoqchisiz? 1–2 gapda yozing." },
    ],
    done:
      "Arizangiz qabul qilindi! 🤖\n\n" +
      "Kirish suhbati vaqti haqida ustozlar siz bilan bogʻlanadi.\n" +
      "Oʻrinlar soni cheklangan — 15 kishi.",
  },
  {
    id: "smarthome",
    title: "Aqlli uy loyihalari taqdimoti",
    button: "🏠 Smart home taqdimoti",
    active: true,
    info:
      "🗓 12-dekabr, shanba · 14:00\n" +
      "📍 Robototexnika xonasi\n\n" +
      "Oʻquvchilarning aqlli uy loyihalari jonli namoyishi. " +
      "Har bir jamoa loyihasini 5 daqiqada taqdim etadi.",
    rules: {
      file: "qoidalar-smarthome.pdf",
      caption: "📄 Taqdimot qoidalari va xavfsizlik talablari — albatta oʻqib chiqing.",
    },
    steps: [
      { label: "Ism familiya", field: "ism", prompt: "Ism va familiyangizni yozing." },
      { label: "Sinf", field: "sinf", check: "sinf", prompt: "Necha-sinfda oʻqiysiz? (faqat raqam: 5–11)" },
      { label: "Telefon", field: "telefon", check: "telefon", prompt: "Telefon raqamingizni yuboring.\nMasalan: +998901234567" },
      { label: "Loyiha nomi", field: "extra", prompt: "Loyihangiz nomi va qisqacha tavsifini yozing." },
      {
        label: "Jamoa aʼzolari",
        field: "extra",
        optional: true,
        prompt: "Jamoa aʼzolari boʻlsa yozing. Yolgʻiz boʻlsangiz « - » yuboring.",
      },
    ],
    done:
      "Arizangiz qabul qilindi! 🏠\n\n" +
      "12-dekabr, shanba, 14:00 da robototexnika xonasida kutamiz.\n" +
      "Qurilmangizni va zaryadlagichni olib keling.",
  },
];

module.exports = { EVENTS };
