const LANG_NAMES = {
  auto: "Auto-Detect the source language",
  "ku-Ar": "Badini Kurdish (Behdini dialect of Duhok, Zakho, Amedi, Akre) in Kurdish Arabic script (پ، چ، ژ، ڤ، گ، ێ، ۆ، ک، ی، ە)",
  "ku-Latn": "Badini Kurdish (Behdini / Kurmanji) in Hawar Latin script (ê, î, û, ç, ş)",
  ar: "Arabic", en: "English", de: "German", tr: "Turkish", fr: "French", fa: "Persian",
  es: "Spanish", it: "Italian", nl: "Dutch", sv: "Swedish", ru: "Russian", zh: "Chinese", ja: "Japanese",
};

const UI_LANG_NAMES = {
  ku: "Badini Kurdish (Behdini dialect, Arabic script)",
  ar: "Arabic",
  en: "English",
};

const BADINI_STYLE_RULES = `
CRITICAL BADINI KURDISH (BEHDINI) RULES:
1. Write ONLY in pure, natural Badini Kurdish (Duhok/Zakho/Amedi/Akre dialect). NEVER mix in Sorani words or Sorani grammar.
2. Vocabulary (Badini vs Sorani):
   - گەلەک (NOT زۆر), چاوا (NOT چۆن), ئەڤە / ئەڤ (NOT ئەمە), دگەل (NOT لەگەڵ), نینە (NOT نییە), بەلێ (for "yes", NOT بەڵێ), لێ (for "but", NOT بەڵام), هەروەسا (NOT هەروەها), ب تنێ (NOT تەنیا/تەنها), ڤێرێ (NOT ئێرە/لێرە), وێرێ (NOT ئەوێ/لەوێ), ژ بەر کو (NOT چونکە/لەبەرئەوەی), پێدڤی (NOT پێویست/پێتڤی), سەقا (NOT کەشوهەوا/هوا), زوی (NOT زوو), باژێڕ (NOT شار), مەزن (NOT گەورە), ئێک / ئێکەم (NOT یەک/یەکەم), خانی / شقە (NOT خانوو), ژۆر (NOT ژوور), هەیڤ / هەیڤانە (for "month/monthly", NOT مەهـ/مەهانە/مانگ), هزر تێدا دکەم / هزرا خۆ تێدا دکەم (for "thinking about", NOT بیر لێ دکەم/بیر ل وێ دکەم), بەری (for "before", NOT پێش), چ (for "what", NOT چی), نێزیک (NOT نزیک), دشێم (NOT دەتوانم), دزانم (NOT دەزانم), دکەم (NOT دەکەم), دژیم (NOT دەژیم), بێ زەحمەت / هیڤی دکەم (NOT تکایە), ئەلمانی / ئەلمانیا (NOT ئەڵمانی/ئەڵمانیا), بێهنەکێ ڤەدەم (NOT پشوو/بێهۆنەکێ), شرۆڤەکرن (NOT شیکارکردن/شیکردنەوە), ژێبرن (NOT لابردن), بەرهەڤکرن (NOT ئامادەکردن), گوهۆڕین (NOT گۆڕین), نوکە (NOT ئێستا), ئەڤرۆ (NOT ئەمڕۆ), دوهی (NOT دوێنێ), سباهی (NOT سبەی), هەمی (NOT هەموو), هنارتن / فرێکرن (NOT ڤرێکرن), زیرەکییا دەستکرد (NOT ژیری دەستکرد).
3. Grammar & Ergativity:
   - Present tense prefix is ALWAYS "دـ" (NEVER Sorani "دەـ"): ئەز دژیم, ئەز دچم, ئەز دزانم.
   - Future tense uses "دێ": ئەز دێ چم, ئەو دێ هێت.
   - Present continuous uses "یێ / یا / یێن" + "دـ": ئەز یێ دچم, ئەو یا دخوینیت.
   - Subject pronouns: Intransitive verbs, copula ("to be"), and present/future ALWAYS use "ئەز" (ئەز ٢٣ سالی مە, ئەز خەلکێ ئەلمانیا مە).
   - Ergative "من": Past transitive verbs ALWAYS use "من" (من گۆت, من کر, تە دیت). "I want" = من دڤێت ... (NOT ئەز دخوازم). "I need" = من پێدڤی ب ... هەیە (NOT ئەز پێدڤی ب ... مە).
   - Indefinite singular suffix is "-ەک / -ەکێ / -ەکا" (NEVER "-ێکی"): باژێڕەکێ مەزن, شقەیەکا بچووک.
   - Reflexive & Ezafe: ناڤێ من ... یە, دگەل خێزانا خۆ, کارێ خۆ (NOT کاری خۆ).
   - Accurate compound meanings (German/English): helle Wohnung = شقەیەکا پڕ ڕۆناهی / ڕۆهن, Einbauküche = مەتبەخەکا ئامادەکری, Balkon = بالکۆن, Schmerzgrenze = دووماهی سنوورێ بهایی, Warmmiete = کرێیا دگەل خزمەتگوزارییان, fest arbeiten = ب شێوەیەکێ جێگیر کار دکەم.
   - Arabic script spelling: Use Kurdish ک (not ك), ی (not ي), ە (not ه at word ends), never Arabic ؤ, and NEVER write "ەا" together (نموونەیا, NOT نموونەا).
4. Examples of natural Badini:
   - "Hello! My name is Daniel and I am 23 years old. I am from Germany and live in Munich." -> "سلاڤ! ناڤێ من دانیێلە و ئەز ٢٣ سالی مە. ئەز خەلکێ ئەلمانیا مە و ل میونشنێ دژیم."
   - "For several months I have been thinking about moving out. I need a bright two-room apartment with a fitted kitchen and if possible a small balcony." -> "چەند هەیڤە ئەز یێ هزر دکەم ژ مال بار بکەم. من پێدڤی ب شقەیەکا دوو ژۆری یا پڕ ڕۆناهی دگەل مەتبەخەکا ئامادەکری و ئەگەر بگونجیت بالکۆنەکێ بچووک هەیە."
`.trim();

function buildPrompts({ mode, text, translation, from, to, style, ui, hasImage }) {
  const fromName = LANG_NAMES[from] || from;
  const toName = LANG_NAMES[to] || to;
  const isBadiniTarget = to === "ku-Ar" || to === "ku-Latn";

  if (mode === "fix") {
    const scriptHint = from === "ku-Latn"
      ? "Write in Hawar Latin script (ê, î, û, ç, ş)."
      : from === "ku-Ar"
      ? "Write in Kurdish Arabic script (پ، چ، ژ، ڤ، گ، ێ، ۆ، ک، ی، ە)."
      : "Keep the exact same script (Arabic script or Hawar Latin) that the user wrote in.";
    return {
      systemPrompt: [
        "You are a native Badini Kurdish (Behdini) language editor.",
        "Fix spelling, grammar, ergativity, word spacing, and punctuation mistakes in the user's text.",
        BADINI_STYLE_RULES,
        "- " + scriptHint,
        "- Output ONLY the corrected text with NO explanations, NO quotes, and NO markdown.",
      ].join("\n"),
      userPrompt: text,
    };
  }

  if (mode === "explain") {
    const explainLang = UI_LANG_NAMES[ui] || UI_LANG_NAMES.ku;
    return {
      systemPrompt: [
        "You are a native, clear language teacher specializing in Badini Kurdish (Behdini) and world languages.",
        `Write your entire response in ${explainLang}.`,
        ui === "ku" ? BADINI_STYLE_RULES : "",
        "Provide:",
        "1) A brief, natural explanation of the meaning and grammar (2 short lines, simple grammar terms, NO invented words).",
        "2) 2 practical example sentences with translations.",
        'Strict rules: Do NOT write any greeting (like "سلاڤ"), do NOT use markdown symbols (**, *, #), and double-check every Badini word.',
      ].filter(Boolean).join("\n"),
      userPrompt: [
        `Source language: ${fromName}`,
        `Target language: ${toName}`,
        text ? `Original: ${text}` : "",
        translation ? `Translation: ${translation}` : "",
      ].filter(Boolean).join("\n"),
    };
  }

  const styleDesc = style === "formal"
    ? "Use a formal, polite, and professional tone."
    : style === "everyday"
    ? "Use natural everyday spoken language."
    : "Use clear, accurate, and natural language.";

  return {
    systemPrompt: [
      "You are an elite native translator specializing in Badini Kurdish (Behdini) and world languages.",
      `Source language: ${fromName}.`,
      `Target language: ${toName}.`,
      `Style: ${styleDesc}`,
      isBadiniTarget ? BADINI_STYLE_RULES : "",
      "Output rules:",
      "- Output ONLY the final translation without explanations, quotes, greetings, or markdown.",
      hasImage ? "- Read all visible text in the image and translate it accurately. If there is no readable text in the image and no user text was provided, reply with exactly: __NO_TEXT__" : "",
    ].filter(Boolean).join("\n"),
    userPrompt: text || "Read the visible text in the image and translate it.",
  };
}

const BADINI_SUBSTRING_FIXES = {
  "هەروتسا": "هەروەسا", "هەر وەتسا": "هەروەسا", "نموونەا": "نموونەیا", "پێتڤی": "پێدڤی",
  "پەیفا": "پەیڤا", "ئەفە": "ئەڤە", "بەله": "بەلێ", "بێهۆنەکێ ڤەگرتم": "بێهنەکێ ڤەدەم",
  "بێهۆنەکێ": "بێهنەکێ", "ڤرێکرن": "فرێکرن", "ڤرێدکەت": "فرێدکەت", "ڤرێبکە": "فرێبکە",
  "ژیرێن دەستکرد": "زیرەکییا دەستکرد", "ژیریی دەستکرد": "زیرەکییا دەستکرد", "ژیری دەستکرد": "زیرەکییا دەستکرد",
  "هەری زێدە": "پتر ژ", "بیر ل وێ یێ دکەم": "هزر تێدا دکەم", "بیر ل وێ دکەم": "هزر تێدا دکەم",
  "بیر ل وێ کر": "هزر تێدا کر", "بیر دکەمەوە": "هزر دکەم", "پێش هەمی تشتکی": "بەری هەمی تشتەکی",
  "پێش هەمی تشتەکی": "بەری هەمی تشتەکی", "هزرۆرامان": "هزر و ڕامان",
};

const BADINI_WORD_FIXES = [
  ["زۆر", "گەلەک"], ["زۆربەی", "پترییا"], ["زۆرتر", "پتر"], ["چۆن", "چاوا"], ["چۆنە", "چاوایە"], ["چۆنن", "چاوانن"],
  ["چونکە", "ژ بەر کو"], ["لەبەرئەوەی", "ژ بەر کو"], ["لەبەر", "ژ بەر"],
  ["لەگەڵم", "دگەل من"], ["لەگەڵت", "دگەل تە"], ["لەگەڵی", "دگەل وی"], ["لەگەڵمان", "دگەل مە"], ["لەگەڵتان", "دگەل هەوە"], ["لەگەڵیان", "دگەل وان"], ["لەگەڵ", "دگەل"],
  ["نییە", "نینە"], ["ئەمە", "ئەڤە"], ["ئەمانە", "ئەڤە"], ["ئەوەی", "ئەوا"], ["هەروەها", "هەروەسا"], ["تەنیا", "ب تنێ"], ["تەنها", "ب تنێ"],
  ["ئێرە", "ڤێرێ"], ["لێرە", "ل ڤێرێ"], ["لەوێ", "ل وێرێ"], ["پێویستم", "پێدڤی"], ["پێویستت", "پێدڤی"], ["پێویستمان", "پێدڤی"], ["پێویستە", "پێدڤییە"], ["پێویست", "پێدڤی"],
  ["تکایە", "بێ زەحمەت"], ["بەڵام", "لێ"], ["بەڵێ", "بەلێ"],
  ["دەتوانم", "دشێم"], ["دەتوانیت", "دشێی"], ["دەتوانێت", "دشێت"], ["دەتوانین", "دشێین"], ["دەتوانن", "دشێن"],
  ["دەزانم", "دزانم"], ["دەزانیت", "دزانی"], ["دەزانێت", "دزانیت"], ["دەکەم", "دکەم"], ["دەکات", "دکەت"], ["دەکەین", "دکەین"], ["دەکەن", "دکەن"],
  ["دەڵێم", "دبێژم"], ["دەڵێت", "دبێژیت"], ["زوو", "زوی"], ["هوا", "سەقا"], ["کەشوهەوا", "سەقا"], ["پشوو", "بێهنڤەدان"],
  ["ئێستا", "نوکە"], ["ئەمرۆ", "ئەڤرۆ"], ["ئەمڕۆ", "ئەڤرۆ"], ["دوێنێ", "دوهی"], ["سبەی", "سباهی"], ["سبەینێ", "سباهی"], ["هەموو", "هەمی"],
  ["چو", "چ"], ["چی", "چ"], ["چییە", "چ یە"], ["کەی", "کەنگی"], ["کوێ", "کیڤە"], ["لەکوێ", "ل کیڤە"], ["وەک", "وەکی"], ["وەکو", "وەکی"],
  ["یەکەم", "ئێکەم"], ["یەک", "ئێک"], ["خانوو", "خانی"], ["خانووی", "خانی"], ["خانوویێ", "خانیێ"], ["خانوویەک", "خانییەک"], ["خانوویەکێ", "خانییەکێ"], ["خانوویەکی", "خانییەکێ"], ["خانووان", "خانییان"],
  ["ژوور", "ژۆر"], ["ژووری", "ژۆری"], ["ژوورێ", "ژۆرێ"], ["ژوورەک", "ژۆرەک"], ["ژوورەکێ", "ژۆرەکێ"], ["ژوورێکی", "ژۆرەکێ"], ["ژوورە", "ژۆرە"], ["ژووران", "ژۆران"],
  ["نزیک", "نێزیک"], ["نزیکی", "نێزیکی"], ["نزیکە", "نێزیکە"], ["مەهـ", "هەیڤ"], ["مەهانە", "هەیڤانە"], ["مەهێن", "هەیڤێن"], ["مەهەکێ", "هەیڤەکێ"], ["مەهێ", "هەیڤێ"], ["مانگ", "هەیڤ"], ["مانگانە", "هەیڤانە"],
  ["تشتکی", "تشتەکی"], ["مالبۆرەکێ", "بالکۆنەکێ"], ["مالبۆر", "بالکۆن"], ["سنۆر", "سنوور"], ["سنۆرێ", "سنوورێ"],
  ["دەژیم", "دژیم"], ["دەژیت", "دژیت"], ["دەژین", "دژین"], ["گەورە", "مەزن"], ["شار", "باژێڕ"], ["شاری", "باژێڕێ"], ["شارێکی", "باژێڕەکێ"],
  ["ئەڵمانی", "ئەلمانی"], ["ئەڵمانیا", "ئەلمانیا"], ["ئیتاڵی", "ئیتالی"], ["هۆڵەندی", "هۆلەندی"],
];

function cleanOutput(raw, polishBadini) {
  let out = (raw || "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/<think>[\s\S]*$/gi, "")
    .replace(/\*\*/g, "")
    .replace(/^#{1,4}\s+/gm, "")
    .trim();

  if (polishBadini) {
    out = out.replace(/ك/g, "ک").replace(/ي/g, "ی");
    for (const [wrong, right] of Object.entries(BADINI_SUBSTRING_FIXES)) out = out.split(wrong).join(right);
    for (const [wrong, right] of BADINI_WORD_FIXES) {
      const re = new RegExp(`(^|[\\s،.؛؟!«»"()\\[\\]\\-:ـ])${wrong}(?=$|[\\s،.؛؟!«»"()\\[\\]\\-:ـ])`, "g");
      out = out.replace(re, `$1${right}`);
    }
  }
  return out.trim();
}

async function fetchWithTimeout(url, options, ms = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try { return await fetch(url, { ...options, signal: controller.signal }); }
  finally { clearTimeout(timer); }
}

async function callGemini(systemPrompt, userPrompt, image, polishBadini, timeoutMs = 8000) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("NO_KEY");

  const models = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"];
  const parts = [{ text: userPrompt }];
  if (image?.data && image?.mimeType) parts.push({ inline_data: { mime_type: image.mimeType, data: image.data } });

  let lastErr = "server";
  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetchWithTimeout(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts }],
        }),
      }, timeoutMs);

      if (res.status === 401 || res.status === 403) { lastErr = "api_key"; continue; }
      if (res.status === 429) { lastErr = "quota"; continue; }
      if (!res.ok) { lastErr = "server"; continue; }

      const data = await res.json();
      const out = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
      if (out) return cleanOutput(out, polishBadini);
    } catch { lastErr = "timeout"; }
  }
  throw new Error(lastErr);
}

async function callGroq(systemPrompt, userPrompt, image, polishBadini, timeoutMs = 5500) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("NO_KEY");
  const model = image ? "qwen/qwen3.8-27b" : "openai/gpt-oss-120b";
  const content = image?.data
    ? [{ type: "text", text: userPrompt }, { type: "image_url", image_url: { url: `data:${image.mimeType};base64,${image.data}` } }]
    : userPrompt;

  const res = await fetchWithTimeout("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model, messages: [{ role: "system", content: systemPrompt }, { role: "user", content }], temperature: 0.15 }),
  }, timeoutMs);

  if (res.status === 401 || res.status === 403) throw new Error("api_key");
  if (res.status === 429) throw new Error("rate");
  if (!res.ok) throw new Error("server");
  const data = await res.json();
  const out = data?.choices?.[0]?.message?.content;
  if (!out) throw new Error("server");
  return cleanOutput(out, polishBadini);
}

async function secondPassProofread(draft, mainProvider) {
  const proofSystem = [
    "You are a strict Badini Kurdish (Behdini, Duhok/Zakho) proofreader.",
    "Fix ONLY typos (نموونەا -> نموونەیا, پێتڤی -> پێدڤی, مالبۆر -> بالکۆن, ك/ي -> ک/ی), Sorani words (زۆر -> گەلەک, چۆن -> چاوا, نییە -> نینە, لەگەڵ -> دگەل, بەڵام -> لێ, بەڵێ -> بەلێ, ئێستا -> نوکە, یەکەم -> ئێکەم, خانوو -> خانی/شقە, ژوور -> ژۆر, بیر لێ/وێ -> هزر تێدا, پێش هەمی -> بەری هەمی, چی -> چ, نزیک -> نێزیک, مەهـ/مەهانە/مانگ -> هەیڤ/هەیڤانە), and ergative grammar (کردم -> من کر, ئەز دخوازم -> من دڤێت, ئەز پێدڤی ب ... مە -> من پێدڤی ب ... هەیە).",
    "Keep the exact same meaning, language, and format. Output ONLY the final text with NO comments or markdown.",
  ].join("\n");

  try {
    let edited = "";
    if (process.env.GEMINI_API_KEY && mainProvider === "Gemini") {
      edited = await callGemini(proofSystem, draft, null, true, 3800);
    } else if (process.env.GROQ_API_KEY) {
      edited = await callGroq(proofSystem, draft, null, true, 3200);
    }
    if (edited && edited.length >= draft.length * 0.45 && edited.length <= draft.length * 1.55) {
      return edited;
    }
  } catch {}
  return draft;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).json({ ok: true });
  if (req.method !== "POST") return res.status(405).json({ error: "server" });

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  } catch {
    return res.status(400).json({ error: "bad_input" });
  }

  const mode = body.mode === "fix" || body.mode === "explain" ? body.mode : "translate";
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const translation = typeof body.translation === "string" ? body.translation.trim() : "";
  const from = body.from || "auto";
  const to = body.to || "ku-Ar";
  const style = body.style || "normal";
  const ui = body.ui || "ku";
  const image = mode === "translate" ? body.image || null : null;

  if (!text && !translation && !image?.data) return res.status(400).json({ error: "bad_input" });
  if (text.length > 3000) return res.status(400).json({ error: "too_many_words" });
  if (image?.data) {
    if (!String(image.mimeType || "").startsWith("image/")) return res.status(400).json({ error: "bad_image" });
    if (image.data.length > 2 * 1024 * 1024) return res.status(413).json({ error: "too_large" });
  }

  const polishBadini = mode === "fix" || (mode === "explain" && ui === "ku") || (mode === "translate" && to === "ku-Ar");
  const { systemPrompt, userPrompt } = buildPrompts({ mode, text, translation, from, to, style, ui, hasImage: !!image?.data });

  const providers = [["Gemini", callGemini], ["Groq", callGroq]];
  const startedAt = Date.now();
  let lastError = "server", hasAnyKey = false;

  for (const [name, run] of providers) {
    if (Date.now() - startedAt > 8500) break;
    try {
      let result = await run(systemPrompt, userPrompt, image, polishBadini);
      if (result.includes("__NO_TEXT__")) return res.status(200).json({ translation: "", noText: true });
      if (polishBadini && mode !== "explain" && Date.now() - startedAt < 5200) {
        result = await secondPassProofread(result, name);
      }
      return res.status(200).json({ translation: result, noText: false });
    } catch (err) {
      if (err.message === "NO_KEY") continue;
      hasAnyKey = true;
      lastError = err.name === "AbortError" ? "timeout" : err.message;
    }
  }

  if (!hasAnyKey) return res.status(401).json({ error: "api_key" });
  return res.status(lastError === "rate" || lastError === "quota" ? 429 : lastError === "timeout" ? 504 : 500).json({ error: lastError });
};
