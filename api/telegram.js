// Najot Taʼlim Maktabi — tadbirlarga roʻyxatdan oʻtish boti
// Vercel serverless webhook. Holat (state) alohida bazada emas —
// botning oldingi xabari matnidan oʻqiladi, shuning uchun hech narsa yoʻqolmaydi.

const { EVENTS } = require("./_events");

const API = (m) => `https://api.telegram.org/bot${process.env.BOT_TOKEN}/${m}`;
const JOTFORM_URL = "https://api.jotform.com/form-backend/submit";
const JOTFORM_KEY =
  "fb1.eyJ2ZXJzaW9uIjoxLCJmb3JtX2lkIjoiMjYzMzUwNTYzMjI4MDUyIiwidXNlcm5hbWUiOiJpbGtob21qb24yMDAxIiwid2Vic2l0ZV9pZCI6Im5ham90LXRlbGVncmFtLWJvdC1yb3l4YXQiLCJmaWVsZHMiOlt7Im5hbWUiOiJ0YWRiaXIiLCJsYWJlbCI6IlRhZGJpciIsInFpZCI6IjIiLCJ0eXBlIjoidGV4dCIsInJlcXVpcmVkIjp0cnVlfSx7Im5hbWUiOiJpc20iLCJsYWJlbCI6IklzbSBmYW1pbGl5YSBcLyBqYW1vYSBub21pIiwicWlkIjoiMyIsInR5cGUiOiJ0ZXh0IiwicmVxdWlyZWQiOnRydWV9LHsibmFtZSI6InNpbmYiLCJsYWJlbCI6IlNpbmYiLCJxaWQiOiI0IiwidHlwZSI6InRleHQiLCJyZXF1aXJlZCI6dHJ1ZX0seyJuYW1lIjoidGVsZWZvbiIsImxhYmVsIjoiVGVsZWZvbiByYXFhbSIsInFpZCI6IjUiLCJ0eXBlIjoidGV4dCIsInJlcXVpcmVkIjp0cnVlfSx7Im5hbWUiOiJxb3NoaW1jaGEiLCJsYWJlbCI6IlFvJ3NoaW1jaGEgbWEnbHVtb3QgKGphbW9hIGEnem9sYXJpIFwvIGxveWloYSBub21pIFwvIGl6b2gpIiwicWlkIjoiNiIsInR5cGUiOiJ0ZXh0YXJlYSIsInJlcXVpcmVkIjpmYWxzZX0seyJuYW1lIjoib3RhX29uYSIsImxhYmVsIjoiT3RhLW9uYSBpc21pIHZhIHRlbGVmb25pIiwicWlkIjoiNyIsInR5cGUiOiJ0ZXh0IiwicmVxdWlyZWQiOmZhbHNlfSx7Im5hbWUiOiJ0ZWxlZ3JhbSIsImxhYmVsIjoiVGVsZWdyYW0gZm95ZGFsYW51dmNoaSIsInFpZCI6IjgiLCJ0eXBlIjoidGV4dCIsInJlcXVpcmVkIjpmYWxzZX1dfQ.22c86c6f02237ccf11ba8028adc0f45a83d595ff09f8099c2711d74c5e6912bb";

const MARK = "📋";
const SEP = "━━━━━━━━━━━━━━━";

// ───────────────────────────── Telegram helpers

async function tg(method, payload) {
  const r = await fetch(API(method), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json();
}

const send = (chat_id, text, extra = {}) =>
  tg("sendMessage", { chat_id, text, disable_web_page_preview: true, ...extra });

// ───────────────────────────── holat: xabar matnidan oʻqish

function activeEvents() {
  return EVENTS.filter((e) => e.active !== false);
}

function render(ev, answers, prompt, hint) {
  let t = `${MARK} ${ev.title}\n${SEP}`;
  for (const [label, value] of answers) t += `\n• ${label}: ${value}`;
  if (answers.length) t += `\n${SEP}`;
  t += `\n\n❓ ${prompt}`;
  if (hint) t += `\n\n${hint}`;
  return t;
}

function parseState(text) {
  if (!text || !text.startsWith(MARK)) return null;
  const lines = text.split("\n");
  const title = lines[0].slice(MARK.length).trim();
  const ev = EVENTS.find((e) => e.title === title);
  if (!ev) return null;

  const answers = [];
  for (const line of lines.slice(1)) {
    if (line.startsWith("❓")) break;
    if (line.startsWith("• ")) {
      const rest = line.slice(2);
      const i = rest.indexOf(": ");
      if (i > 0) answers.push([rest.slice(0, i), rest.slice(i + 2)]);
    } else if (answers.length && line !== SEP && line.trim() !== "") {
      answers[answers.length - 1][1] += "\n" + line;
    }
  }
  return { ev, answers };
}

function nextStep(ev, answers) {
  const done = new Set(answers.map(([l]) => l));
  return ev.steps.find((s) => !done.has(s.label)) || null;
}

// ───────────────────────────── tekshiruvlar

function validate(step, value) {
  const v = value.trim();
  if (step.optional && (v === "-" || v === "—")) return { ok: true, value: "—" };

  if (step.check === "sinf") {
    const n = parseInt(v.replace(/\D/g, ""), 10);
    if (!n || n < 5 || n > 11)
      return { ok: false, msg: "Sinf 5 dan 11 gacha boʻlishi kerak. Faqat raqam yuboring." };
    return { ok: true, value: String(n) };
  }

  if (step.check === "telefon") {
    const d = v.replace(/\D/g, "");
    if (d.length < 9)
      return { ok: false, msg: "Telefon raqam toʻliq emas. Masalan: +998901234567" };
    return { ok: true, value: d.length === 9 ? "+998" + d : "+" + d.replace(/^\+/, "") };
  }

  if (v.length < 2) return { ok: false, msg: "Juda qisqa. Iltimos, toʻliqroq yozing." };
  return { ok: true, value: v };
}

// ───────────────────────────── ekranlar

function menu() {
  return {
    reply_markup: {
      inline_keyboard: activeEvents().map((e) => [
        { text: e.button, callback_data: "ev:" + e.id },
      ]),
    },
  };
}

const WELCOME =
  "Assalomu alaykum! 👋\n\n" +
  "Bu — Najot Taʼlim Maktabi tadbirlariga roʻyxatdan oʻtish boti.\n" +
  "Quyidagi tadbirlardan birini tanlang:";

const SITE = process.env.SITE_URL || "https://hackaton-form-lilac.vercel.app";

async function startEvent(chat_id, ev) {
  await send(chat_id, `${ev.button}\n\n${ev.info}`);
  if (ev.rules && ev.rules.file) {
    await tg("sendDocument", {
      chat_id,
      document: `${SITE}/${ev.rules.file}`,
      caption: ev.rules.caption || "📄 Qoidalar",
    });
  }
  const step = ev.steps[0];
  return send(chat_id, render(ev, [], step.prompt), {
    reply_markup: { force_reply: true },
  });
}

// ───────────────────────────── yuborish

async function submit(ev, answers, from) {
  const get = (f) =>
    answers
      .filter((_, i) => ev.steps[i] && ev.steps[i].field === f)
      .map(([l, v]) => v)
      .join(" | ");

  const extra = answers
    .filter((_, i) => ev.steps[i] && ev.steps[i].field === "extra")
    .map(([l, v]) => `${l}: ${v}`)
    .join("\n");

  const data = {
    tadbir: ev.title,
    ism: get("ism") || "—",
    sinf: get("sinf") || "—",
    telefon: get("telefon") || "—",
    qoshimcha: extra || "—",
    ota_ona: get("ota_ona") || "—",
    telegram:
      (from.username ? "@" + from.username : from.first_name || "") + " (id " + from.id + ")",
  };

  const r = await fetch(JOTFORM_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ submission_key: JOTFORM_KEY, data }),
  });
  const j = await r.json().catch(() => ({}));
  const ok = r.status === 200 && j && j.content && j.content.success;
  return { ok, data };
}

// ───────────────────────────── webhook

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(200).send("Najot bot ishlayapti.");

  const secret = process.env.WEBHOOK_SECRET;
  if (secret && req.headers["x-telegram-bot-api-secret-token"] !== secret)
    return res.status(401).send("no");

  const u = req.body || {};
  try {
    // ---- tugma bosilgan
    if (u.callback_query) {
      const q = u.callback_query;
      await tg("answerCallbackQuery", { callback_query_id: q.id });
      const id = (q.data || "").replace("ev:", "");
      const ev = EVENTS.find((e) => e.id === id);
      if (ev) await startEvent(q.message.chat.id, ev);
      return res.status(200).send("ok");
    }

    const m = u.message;
    if (!m || !m.text) return res.status(200).send("ok");
    const chat = m.chat.id;
    const text = m.text.trim();

    // ---- buyruqlar
    if (text.startsWith("/start")) {
      const arg = text.split(" ")[1];
      const ev = arg && EVENTS.find((e) => e.id === arg && e.active !== false);
      if (ev) await startEvent(chat, ev);
      else await send(chat, WELCOME, menu());
      return res.status(200).send("ok");
    }
    if (text.startsWith("/tadbirlar") || text.startsWith("/royxat")) {
      await send(chat, "Tadbirni tanlang:", menu());
      return res.status(200).send("ok");
    }
    if (text.startsWith("/bekor")) {
      await send(chat, "Bekor qilindi. Qaytadan boshlash uchun /start yuboring.");
      return res.status(200).send("ok");
    }
    if (text.startsWith("/yordam") || text.startsWith("/help")) {
      await send(
        chat,
        "Buyruqlar:\n" +
          "/start — tadbirlar roʻyxati\n" +
          "/tadbirlar — qaytadan tanlash\n" +
          "/bekor — toʻldirishni toʻxtatish\n\n" +
          "Savollar boʻlsa IT, AI yoki robototexnika ustozlariga murojaat qiling."
      );
      return res.status(200).send("ok");
    }

    // ---- anketa javobi
    const st = parseState(m.reply_to_message && m.reply_to_message.text);
    if (!st) {
      await send(chat, "Tadbirni tanlang:", menu());
      return res.status(200).send("ok");
    }

    const { ev, answers } = st;
    const step = nextStep(ev, answers);
    if (!step) {
      await send(chat, "Bu ariza allaqachon yakunlangan. Yangisi uchun /start yuboring.");
      return res.status(200).send("ok");
    }

    const v = validate(step, text);
    if (!v.ok) {
      await send(chat, render(ev, answers, step.prompt, "⚠️ " + v.msg), {
        reply_markup: { force_reply: true },
      });
      return res.status(200).send("ok");
    }

    answers.push([step.label, v.value]);
    const after = nextStep(ev, answers);

    if (after) {
      await send(chat, render(ev, answers, after.prompt), {
        reply_markup: { force_reply: true },
      });
      return res.status(200).send("ok");
    }

    // ---- yakuniy yuborish
    const { ok, data } = await submit(ev, answers, m.from);
    if (!ok) {
      await send(
        chat,
        "❌ Arizani saqlashda xatolik boʻldi. Biroz kutib, /start orqali qaytadan urinib koʻring."
      );
      return res.status(200).send("ok");
    }

    const summary = answers.map(([l, val]) => `• ${l}: ${val}`).join("\n");
    await send(chat, `✅ ${ev.done}\n\n${SEP}\n${summary}`);

    if (process.env.ADMIN_CHAT_ID) {
      await send(
        process.env.ADMIN_CHAT_ID,
        `🆕 Yangi ariza — ${ev.title}\n${SEP}\n${summary}\n\nTelegram: ${data.telegram}`
      ).catch(() => {});
    }
    return res.status(200).send("ok");
  } catch (e) {
    console.error(e);
    return res.status(200).send("ok");
  }
};
