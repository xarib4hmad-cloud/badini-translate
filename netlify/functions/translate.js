const LANG_NAMES = {
  auto: "Auto-Detect the source language",
  "ku-Ar": "Badini Kurdish (Behdini dialect of Duhok, Zakho, Amedi, Akre) in Kurdish Arabic script (پ، چ، ژ، ڤ، گ، ێ، ۆ، ک، ی، ە)",
  "ku-Latn": "Badini Kurdish (Behdini / Kurmanji) in Hawar Latin script (ê, î, û, ç, ş)",
  ar: "Arabic",
  en: "English",
  de: "German",
  tr: "Turkish",
  fr: "French",
  fa: "Persian",
  es: "Spanish",
  it: "Italian",
  nl: "Dutch",
  sv: "Swedish",
  ru: "Russian",
  zh: "Chinese",
  ja: "Japanese",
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
   - گەلەک (NOT زۆر), چاوا (NOT چۆن), ئەڤە / ئەڤ (NOT ئەمە), دگەل (NOT لەگەڵ), نینە (NOT نییە), بەلێ (for "yes", NOT بەڵێ), لێ (for "but", NOT بەڵام), هەروەسا (NOT هەروەها), ب تنێ (NOT تەنیا/تەنها), ڤێرێ (NOT ئێرە/لێرە), وێرێ (NOT ئەوێ/لەوێ), ژ بەر کو (NOT چونکە/لەبەرئەوەی), پێدڤی (NOT پێویست/پێتڤی), سەقا (NOT کەشوهەوا/هوا), زوی (NOT زوو), باژێڕ (NOT شار), مەزن (NOT گەورە), ئێک (NOT یەک), ژۆر (NOT ژوور), دشێم (NOT دەتوانم), دزانم (NOT دەزانم), دکەم (NOT دەکەم), دژیم (NOT دەژیم), بێ زەحمەت / هیڤی دکەم (NOT تکایە), ئەلمانی / ئەلمانیا (NOT ئەڵمانی/ئەڵمانیا), بێهنەکێ ڤەدەم (NOT پشوو/بێهۆنەکێ), شرۆڤەکرن (NOT شیکارکردن/شیکردنەوە), ژێبرن (NOT لابردن), بەرهەڤکرن (NOT ئامادەکردن), گوهۆڕین (NOT گۆڕین), نوکە (NOT ئێستا), ئەڤرۆ (NOT ئەمڕۆ), دوهی (NOT دوێنێ), سباهی (NOT سبەی), هەمی (NOT هەموو), چ (NOT چو), هنارتن / فرێکرن (NOT ڤرێکرن), زیرەکییا دەستکرد (NOT ژیری دەستکرد).
3. Grammar:
   - Present tense prefix is ALWAYS "دـ" (NEVER Sorani "دەـ"): ئەز دژیم (I live, NOT دەژیم), ئەز دچم (I go, NOT دەچم), ئەز دزانم (I know, NOT دەزانم).
   - Future tense uses "دێ": ئەز دێ چم (I will go), ئەو دێ هێت (he/she will come).
   - Present continuous uses "یێ / یا / یێن" + "دـ": ئەز یێ دچم (I am going), ئەو یا دخوینیت (she is reading).
   - Subject pronouns ("ئەز" vs "من"): Intransitive verbs, copula ("to be"), and present/future ALWAYS use "ئەز": ئەز ٢٣ سالی مە (NOT من ٢٣ سالیەم), ئەز خەلکێ ئەلمانیا مە (NOT من ژ ئەلمانیە), ئەز دگەل خێزانا خۆ دژیم (NOT من دگەل خێزانی من). ONLY past transitive verbs use ergative "من": من گۆت, من کر, تە دیت, وی نڤیسی.
   - Indefinite singular suffix is "-ەک / -ەکێ / -ەکا" (NEVER Sorani "-ێکی"): باژێڕەکێ مەزن (a big city), خانیەکێ بچووک / شقەیەکا بچووک (a small apartment, NOT ژوورێکی بچووک).
   - Possessive & reflexive: "my name is..." -> ناڤێ من ... یە (NOT ئەز ناڤم ...). "with my family" -> دگەل خێزانا خۆ (NOT دگەل خێزانی من).
   - Arabic script spelling: Use Kurdish ک (not ك), ی (not ي), ە (not ه at word ends), never Arabic ؤ, and NEVER write "ەا" together (write نموونەیا, NOT نموونەا).
4. Examples of natural Badini:
   - "Hello! My name is Daniel and I am 23 years old. I am from Germany and live in Munich." -> "سلاڤ! ناڤێ من دانیێلە و ئەز ٢٣ سالی مە. ئەز خەلکێ ئەلمانیا مە و ل میونشنێ دژیم."
   - "Munich is a big and beautiful city. I live with my family in a small apartment." -> "میونشن باژێڕەکێ مەزن و خۆشە. ئەز دگەل خێزانا خۆ د خانیەکێ بچووک دا دژیم."
   - "I am going to the market." -> "ئەز یێ دچمە بازاری."
   - "I bought bread this morning and came home." -> "من ئەڤ سپێدێ نان کڕی و هاتمە مال."
   - "Did you see my friend yesterday?" -> "تە دوهی هەڤالێ من دیت؟"
   - "Tomorrow we will go to Duhok." -> "سباهی ئەم دێ چینە دهۆکێ."
   - "Thank you very much for helping me." -> "گەلەک سوپاس بۆ هاریکاریکرنا تە."
`.trim();

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify(body),
  };
}

function buildPrompts({ mode, text, translation, from, to, style, ui, hasImage }) {
  const fromName = LANG_NAMES[from] || from;
  const toName = LANG_NAMES[to] || to;
  const isBadiniTarget = to === "ku-Ar" || to === "ku-Latn";

  if (mode === "fix") {
    const scriptHint =
      from === "ku-Latn"
        ? "Write in Hawar Latin script (ê, î, û, ç, ş)."
        : from === "ku-Ar"
        ? "Write in Kurdish Arabic script (پ، چ، ژ، ڤ، گ، ێ، ۆ، ک، ی، ە)."
        : "Keep the exact same script (Arabic script or Hawar Latin) that the user wrote in.";
    return {
      systemPrompt: [
        `You are a native Badini Kurdish (Behdini) language editor.`,
        `Fix spelling, grammar, ergativity, word spacing, and punctuation mistakes in the user's text.`,
        BADINI_STYLE_RULES,
        `- ${scriptHint}`,
        `- Output ONLY the corrected text with NO explanations, NO quotes, and NO markdown.`,
      ].join("\n"),
      userPrompt: text,
    };
  }

  if (mode === "explain") {
    const explainLang = UI_LANG_NAMES[ui] || UI_LANG_NAMES.ku;
    return {
      systemPrompt: [
        `You are a native, clear language teacher specializing in Badini Kurdish (Behdini) and world languages.`,
        `Write your entire response in ${explainLang}.`,
        ui === "ku" ? BADINI_STYLE_RULES : "",
        `Provide:`,
        `1) A brief, natural explanation of the meaning and grammar (2 short lines, simple grammar terms, NO invented words).`,
        `2) 2 practical example sentences with translations.`,
        `Strict rules: Do NOT write any greeting (like "سلاڤ"), do NOT use markdown symbols (**, *, #), and double-check every Badini word.`,
      ]
        .filter(Boolean)
        .join("\n"),
      userPrompt: [
        `Source language: ${fromName}`,
        `Target language: ${toName}`,
        text ? `Original: ${text}` : "",
        translation ? `Translation: ${translation}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    };
  }

  const styleDesc =
    style === "formal"
      ? "Use a formal, polite, and professional tone."
      : style === "everyday"
      ? "Use natural everyday spoken language."
      : "Use clear, accurate, and natural language.";

  return {
    systemPrompt: [
      `You are an elite native translator specializing in Badini Kurdish (Behdini) and world languages.`,
      `Source language: ${fromName}.`,
      `Target language: ${toName}.`,
      `Style: ${styleDesc}`,
      isBadiniTarget ? BADINI_STYLE_RULES : "",
      `Output rules:`,
      `- Output ONLY the final translation without explanations, quotes, greetings, or markdown.`,
      hasImage
        ? `- Read all visible text in the image and translate it accurately. If there is no readable text in the image and no user text was provided, reply with exactly: __NO_TEXT__`
        : "",
    ]
      .filter(Boolean)
      .join("\n"),
    userPrompt: text || "Read the visible text in the image and translate it.",
  };
}

const BADINI_SUBSTRING_FIXES = {
  "هەروتسا": "هەروەسا",
  "هەر وەتسا": "هەروەسا",
  "نموونەا": "نموونەیا",
  "پێتڤی": "پێدڤی",
  "پەیفا": "پەیڤا",
  "ئەفە": "ئەڤە",
  "بەله": "بەلێ",
  "بێهۆنەکێ ڤەگرتم": "بێهنەکێ ڤەدەم",
  "بێهۆنەکێ": "بێهنەکێ",
  "ڤرێکرن": "فرێکرن",
  "ڤرێدکەت": "فرێدکەت",
  "ڤرێبکە": "فرێبکە",
  "ژیرێن دەستکرد": "زیرەکییا دەستکرد",
  "ژیریی دەستکرد": "زیرەکییا دەستکرد",
  "ژیری دەستکرد": "زیرەکییا دەستکرد",
  "هەری زێدە": "هەتا",
};

const BADINI_WORD_FIXES = [
  ["زۆر", "گەلەک"],
  ["زۆربەی", "پترییا"],
  ["زۆرتر", "پتر"],
  ["چۆن", "چاوا"],
  ["چۆنە", "چاوایە"],
  ["چۆنن", "چاوانن"],
  ["چونکە", "ژ بەر کو"],
  ["لەبەرئەوەی", "ژ بەر کو"],
  ["لەبەر", "ژ بەر"],
  ["لەگەڵم", "دگەل من"],
  ["لەگەڵت", "دگەل تە"],
  ["لەگەڵی", "دگەل وی"],
  ["لەگەڵمان", "دگەل مە"],
  ["لەگەڵتان", "دگەل هەوە"],
  ["لەگەڵیان", "دگەل وان"],
  ["لەگەڵ", "دگەل"],
  ["نییە", "نینە"],
  ["ئەمە", "ئەڤە"],
  ["ئەمانە", "ئەڤە"],
  ["ئەوەی", "ئەوا"],
  ["هەروەها", "هەروەسا"],
  ["تەنیا", "ب تنێ"],
  ["تەنها", "ب تنێ"],
  ["ئێرە", "ڤێرێ"],
  ["لێرە", "ل ڤێرێ"],
  ["لەوێ", "ل وێرێ"],
  ["پێویستم", "پێدڤی"],
  ["پێویستت", "پێدڤی"],
  ["پێویستمان", "پێدڤی"],
  ["پێویستە", "پێدڤییە"],
  ["پێویست", "پێدڤی"],
  ["تکایە", "بێ زەحمەت"],
  ["بەڵام", "لێ"],
  ["بەڵێ", "بەلێ"],
  ["دەتوانم", "دشێم"],
  ["دەتوانیت", "دشێی"],
  ["دەتوانێت", "دشێت"],
  ["دەتوانین", "دشێین"],
  ["دەتوانن", "دشێن"],
  ["دەزانم", "دزانم"],
  ["دەزانیت", "دزانی"],
  ["دەزانێت", "دزانیت"],
  ["دەکەم", "دکەم"],
  ["دەکات", "دکەت"],
  ["دەکەین", "دکەین"],
  ["دەکەن", "دکەن"],
  ["دەڵێم", "دبێژم"],
  ["دەڵێت", "دبێژیت"],
  ["دەژیم", "دژیم"],
  ["دەژیت", "دژیت"],
  ["دەژین", "دژین"],
  ["زوو", "زوی"],
  ["هوا", "سەقا"],
  ["کەشوهەوا", "سەقا"],
  ["پشوو", "بێهنڤەدان"],
  ["پڕ", "تژی"],
  ["قەبارە", "مەزناهی"],
  ["قەبارێ", "مەزناهییا"],
  ["جۆر", "جور"],
  ["جۆرێ", "جورێ"],
  ["لەوانەیە", "دبیت"],
  ["بەڕاستی", "ب ڕاستی"],
  ["ئێستا", "نوکە"],
  ["ئەمرۆ", "ئەڤرۆ"],
  ["ئەمڕۆ", "ئەڤرۆ"],
  ["دوێنێ", "دوهی"],
  ["سبەی", "سباهی"],
  ["سبەینێ", "سباهی"],
  ["هەموو", "هەمی"],
  ["چو", "چ"],
  ["کەی", "کەنگی"],
  ["کوێ", "کیڤە"],
  ["لەکوێ", "ل کیڤە"],
  ["سەبارەت", "دەربارەی"],
  ["شیکارکرن", "شرۆڤەکرن"],
  ["شیکردنەوە", "شرۆڤەکرن"],
  ["شیکارکردن", "شرۆڤەکرن"],
  ["لابردن", "ژێبرن"],
  ["ئامادە", "بەرهەڤ"],
  ["ئامادەکردن", "بەرهەڤکرن"],
  ["گۆڕین", "گوهۆڕین"],
  ["گەورە", "مەزن"],
  ["شار", "باژێڕ"],
  ["شاری", "باژێڕێ"],
  ["شارێکی", "باژێڕەکێ"],
  ["هەوڵ", "بزاڤ"],
  ["وەک", "وەکی"],
  ["وەکو", "وەکی"],
  ["یەکەم", "ئێکەم"],
  ["یەک", "ئێک"],
  ["ئەڵمانی", "ئەلمانی"],
  ["ئەڵمانیا", "ئەلمانیا"],
  ["ئیتاڵی", "ئیتالی"],
  ["هۆڵەندی", "هۆلەندی"],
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
    for (const [wrong, right] of Object.entries(BADINI_SUBSTRING_FIXES)) {
      out = out.split(wrong).join(right);
    }
    for (const [wrong, right] of BADINI_WORD_FIXES) {
      const re = new RegExp(`(^|[\\s،.؛؟!«»"()\\-])${wrong}(?=$|[\\s،.؛؟!«»"()\\-])`, "g");
      out = out.replace(re, `$1${right}`);
    }
  }
  return out.trim();
}

async function fetchWithTimeout(url, options, ms = 5500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function callGemini(systemPrompt, userPrompt, image, polishBadini) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("NO_KEY");

  const models = ["gemini-2.5-flash", "gemini-3.1-flash-lite"];
  const parts = [{ text: userPrompt }];
  if (image?.data && image?.mimeType) {
    parts.push({ inline_data: { mime_type: image.mimeType, data: image.data } });
  }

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
          generationConfig: { temperature: 0.15 },
        }),
      });

      if (res.status === 401 || res.status === 403) { lastErr = "api_key"; continue; }
      if (res.status === 429) { lastErr = "quota"; continue; }
      if (!res.ok) { lastErr = "server"; continue; }

      const data = await res.json();
      const out = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
      if (out) return cleanOutput(out, polishBadini);
    } catch {
      lastErr = "timeout";
    }
  }
  throw new Error(lastErr);
}

async function callGroq(systemPrompt, userPrompt, image, polishBadini) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("NO_KEY");

  const model = image ? "qwen/qwen3.8-27b" : "openai/gpt-oss-120b";
  const content = image?.data
    ? [
        { type: "text", text: userPrompt },
        { type: "image_url", image_url: { url: `data:${image.mimeType};base64,${image.data}` } },
      ]
    : userPrompt;

  const res = await fetchWithTimeout("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content },
      ],
      temperature: 0.15,
    }),
  });

  if (res.status === 401 || res.status === 403) throw new Error("api_key");
  if (res.status === 429) throw new Error("rate");
  if (!res.ok) throw new Error("server");

  const data = await res.json();
  const out = data?.choices?.[0]?.message?.content;
  if (!out) throw new Error("server");
  return cleanOutput(out, polishBadini);
}

async function callNvidia(systemPrompt, userPrompt, image, polishBadini) {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) throw new Error("NO_KEY");

  const model = "nvidia/nemotron-3.5-super-vl-120b-a12b";
  const content = image?.data
    ? [
        { type: "text", text: userPrompt },
        { type: "image_url", image_url: { url: `data:${image.mimeType};base64,${image.data}` } },
      ]
    : userPrompt;

  const res = await fetchWithTimeout("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content },
      ],
      temperature: 0.15,
      max_tokens: 1024,
    }),
  });

  if (res.status === 401 || res.status === 403) throw new Error("api_key");
  if (res.status === 429) throw new Error("rate");
  if (!res.ok) throw new Error("server");

  const data = await res.json();
  const out = data?.choices?.[0]?.message?.content;
  if (!out) throw new Error("server");
  return cleanOutput(out, polishBadini);
}

async function callOpenRouter(systemPrompt, userPrompt, image, polishBadini) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("NO_KEY");

  const model = image ? "nvidia/nemotron-3.5-super-vl:free" : "openrouter/free";
  const content = image?.data
    ? [
        { type: "text", text: userPrompt },
        { type: "image_url", image_url: { url: `data:${image.mimeType};base64,${image.data}` } },
      ]
    : userPrompt;

  const res = await fetchWithTimeout("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://badini-translate.netlify.app",
      "X-Title": "Badini Translate",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content },
      ],
      temperature: 0.15,
    }),
  });

  if (res.status === 401 || res.status === 403) throw new Error("api_key");
  if (res.status === 429) throw new Error("rate");
  if (!res.ok) throw new Error("server");

  const data = await res.json();
  const out = data?.choices?.[0]?.message?.content;
  if (!out) throw new Error("server");
  return cleanOutput(out, polishBadini);
}

async function callCloudflare(systemPrompt, userPrompt, image, polishBadini) {
  if (image?.data) throw new Error("skip_image");
  const token = process.env.CLOUDFLARE_API_TOKEN;
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  if (!token || !accountId) throw new Error("NO_KEY");

  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/moonshotai/kimi-k2.6`;
  const res = await fetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (res.status === 401 || res.status === 403) throw new Error("api_key");
  if (res.status === 429) throw new Error("rate");
  if (!res.ok) throw new Error("server");

  const data = await res.json();
  const out = data?.result?.response || data?.result?.choices?.[0]?.message?.content;
  if (!out) throw new Error("server");
  return cleanOutput(out, polishBadini);
}

async function secondPassProofread(draft, mainProvider) {
  const proofSystem = [
    `You are a strict Badini Kurdish (Behdini) proofreader.`,
    `Fix ONLY Sorani words, wrong present prefix (دەژیم -> دژیم), wrong pronouns (من ٢٣ سالیەم -> ئەز ٢٣ سالی مە), Sorani indefinites (ژوورێکی -> خانیەکێ), or spelling typos (نموونەا -> نموونەیا, پێتڤی -> پێدڤی, زۆر -> گەلەک, گەورە -> مەزن, شار -> باژێڕ, بەڵام -> لێ, ئێستا -> نوکە).`,
    `Keep the exact same meaning, language, and format. If it is already good Badini, output it unchanged.`,
    `Output ONLY the final text with NO comments, NO greetings, and NO markdown.`,
  ].join("\n");

  try {
    let edited = "";
    if (mainProvider !== "Gemini" && process.env.GEMINI_API_KEY) {
      edited = await callGemini(proofSystem, draft, null, true);
    } else if (mainProvider !== "Groq" && process.env.GROQ_API_KEY) {
      edited = await callGroq(proofSystem, draft, null, true);
    }
    if (edited && edited.length >= draft.length * 0.45 && edited.length <= draft.length * 1.55) {
      return { text: edited, reviewed: true };
    }
  } catch {}
  return { text: draft, reviewed: false };
}

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return json(200, { ok: true });
  if (event.httpMethod !== "POST") return json(405, { error: "server" });

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "bad_input" });
  }

  const mode = body.mode === "fix" || body.mode === "explain" ? body.mode : "translate";
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const translation = typeof body.translation === "string" ? body.translation.trim() : "";
  const from = body.from || "auto";
  const to = body.to || "ku-Ar";
  const style = body.style || "normal";
  const ui = body.ui || "ku";
  const image = mode === "translate" ? body.image || null : null;

  if (!text && !translation && !image?.data) return json(400, { error: "bad_input" });
  if (text.length > 3000) return json(400, { error: "too_many_words" });
  if (image?.data) {
    if (!String(image.mimeType || "").startsWith("image/") || image.mimeType === "image/svg+xml") return json(400, { error: "bad_image" });
    if (image.data.length > 2 * 1024 * 1024) return json(413, { error: "too_large" });
  }

  const polishBadini =
    mode === "fix" ||
    (mode === "explain" && ui === "ku") ||
    (mode === "translate" && to === "ku-Ar");

  const { systemPrompt, userPrompt } = buildPrompts({
    mode,
    text,
    translation,
    from,
    to,
    style,
    ui,
    hasImage: !!image?.data,
  });

  const providers = [
    ["Gemini", callGemini],
    ["Groq", callGroq],
    ["NVIDIA", callNvidia],
    ["OpenRouter", callOpenRouter],
    ["Cloudflare", callCloudflare],
  ];

  const startedAt = Date.now();
  let lastError = "server";
  let hasAnyKey = false;

  for (const [name, run] of providers) {
    if (Date.now() - startedAt > 8200) break;
    try {
      let result = await run(systemPrompt, userPrompt, image, polishBadini);
      if (result.includes("__NO_TEXT__")) {
        return json(200, { translation: "", noText: true, provider: name, reviewed: false });
      }
      let reviewed = false;
      if (polishBadini && mode !== "explain" && Date.now() - startedAt < 4800) {
        const checked = await secondPassProofread(result, name);
        result = checked.text;
        reviewed = checked.reviewed;
      }
      return json(200, { translation: result, noText: false, provider: name, reviewed });
    } catch (err) {
      if (err.message === "NO_KEY" || err.message === "skip_image") continue;
      hasAnyKey = true;
      lastError = err.name === "AbortError" ? "timeout" : err.message;
    }
  }

  if (!hasAnyKey) return json(401, { error: "api_key" });
  return json(lastError === "rate" || lastError === "quota" ? 429 : 500, { error: lastError });
};
