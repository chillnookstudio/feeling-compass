/* ═══════════════════════════════════════════════════════════════════
   FEELING COMPASS 2.2 — APP LOGIC  (js/app.js)
   You usually don't need to edit this file. Words live in js/data.js.
   Sections:
     A. Helpers (escaping, safe storage)
     B. Scoring + safety check (pure functions, tested automatically)
     C. Theme toggle
     D. Router (#/, #/check-in, #/results, #/journal, #/about, #/privacy, #/help)
     E. Pages
     F. Check-in stepper
     G. Results, letter view, breathing exercise
     H. Journal (localStorage)
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  // ─────────────────────────────── A. HELPERS ───────────────────────────────
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function escMultiline(value) {
    return esc(value).replace(/\n/g, "<br>");
  }

  // Every storage call is wrapped: private windows or blocked storage can throw.
  const store = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    },
    remove(key) {
      try { window.localStorage.removeItem(key); return true; } catch (e) { return false; }
    },
    available() {
      try {
        const k = "__fc_test__";
        window.localStorage.setItem(k, "1");
        window.localStorage.removeItem(k);
        return true;
      } catch (e) { return false; }
    }
  };

  function reducedMotion() {
    return typeof window !== "undefined" && window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function weatherFor(score) {
    return WEATHER.find(function (w) { return w.score === score; }) || null;
  }

  function listJoin(words) {
    if (words.length <= 1) return words.join("");
    if (words.length === 2) return words[0] + " and " + words[1];
    return words.slice(0, -1).join(", ") + ", and " + words[words.length - 1];
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    } catch (e) { return iso; }
  }
  function formatShortDate(iso) {
    try { return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
    catch (e) { return iso; }
  }

  // ───────────────────────── B. SCORING + SAFETY ────────────────────────────
  // Words typed in a "Something else?" box → emotion keys (from KEYWORDS).
  // Phrases ("burnt out") are matched before single words, and words used by a
  // phrase can't count again. Stems end in "*". Apostrophes are ignored.
  // Each keyword counts once per box; it's skipped if a negator ("not",
  // "don't"…) is in the 2 words before it; max 3 points per box.
  const KEYWORD_CAP = 3;
  let compiledKeywords = null;
  function stripApos(w) { return w.replace(/'/g, ""); }
  function compileKeywords() {
    const kw = (typeof KEYWORDS !== "undefined" && KEYWORDS) || {};
    compiledKeywords = Object.keys(kw).map(function (key) {
      return {
        key: key,
        emotion: kw[key],
        parts: key.trim().split(/\s+/).map(function (t) {
          const stem = t.charAt(t.length - 1) === "*";
          return { base: stripApos(stem ? t.slice(0, -1) : t), stem: stem };
        })
      };
    }).filter(function (k) { return PROFILES[k.emotion]; })
      // longest phrases first, so "burnt out" wins over a single word
      .sort(function (x, y) { return y.parts.length - x.parts.length; });
    return compiledKeywords;
  }
  // Returns the matches in the order they appear in the text (max 3).
  function keywordMatches(text) {
    const list = compiledKeywords || compileKeywords();
    const negators = ((typeof KEYWORD_NEGATORS !== "undefined" && KEYWORD_NEGATORS) || []).map(stripApos);
    // Split into chunks at punctuation, so "No. I'm happy" isn't read as "not happy".
    const tokens = [];
    normalizeText(text).split(/[.!?,;:()\n]+/).forEach(function (chunk, c) {
      (chunk.match(/[a-z0-9']+/g) || []).forEach(function (w) {
        w = stripApos(w);
        if (w) tokens.push({ w: w, chunk: c, used: false });
      });
    });
    const found = [];
    list.forEach(function (k) {
      const n = k.parts.length;
      let counted = false;
      for (let i = 0; i + n <= tokens.length; i++) {
        let ok = true;
        for (let j = 0; j < n && ok; j++) {
          const t = tokens[i + j], part = k.parts[j];
          ok = !t.used && t.chunk === tokens[i].chunk &&
            (part.stem ? t.w.indexOf(part.base) === 0 : t.w === part.base);
        }
        if (!ok) continue;
        for (let j = 0; j < n; j++) tokens[i + j].used = true;
        let negated = false;
        for (let b = 1; b <= 2; b++) {
          const prev = tokens[i - b];
          if (prev && prev.chunk === tokens[i].chunk && negators.indexOf(prev.w) !== -1) negated = true;
        }
        if (!negated && !counted) { counted = true; found.push({ key: k.key, emotion: k.emotion, at: i }); }
      }
    });
    return found.sort(function (x, y) { return x.at - y.at; }).slice(0, KEYWORD_CAP);
  }
  function keywordEmotions(text) {
    return keywordMatches(text).map(function (m) { return m.emotion; });
  }

  // Simple, honest scoring: each selected option adds 1 point to each emotion
  // it maps to. Each keyword found in a "Something else?" box adds 1 point
  // (max 3 per box). The weather adds a small nudge. Top 4 emotions are shown.
  // Typed feelings always show: the top 1–2 emotions from the write-ins are
  // guaranteed a place (they take the last slots if they'd be pushed out).
  const WRITE_IN_GUARANTEE = 2;
  function scoreDetail(selectedOptions, weatherScore, writeIns) {
    const scores = {}, order = [];
    const wordScores = {}, wordOrder = [];
    function add(emotion, points) {
      if (!PROFILES[emotion]) return;
      if (!(emotion in scores)) { scores[emotion] = 0; order.push(emotion); }
      scores[emotion] += points;
    }
    (selectedOptions || []).forEach(function (opt) {
      (EMOTION_MAP[opt] || []).forEach(function (e) { add(e, 1); });
    });
    (writeIns || []).forEach(function (t) {
      keywordEmotions(t).forEach(function (e) {
        add(e, 1);
        if (!(e in wordScores)) { wordScores[e] = 0; wordOrder.push(e); }
        wordScores[e] += 1;
      });
    });
    const weights = WEATHER_WEIGHTS[weatherScore];
    if (weights) Object.keys(weights).forEach(function (e) { add(e, weights[e]); });

    const ranked = order
      .filter(function (e) { return scores[e] > 0; })
      .sort(function (a, b) { return (scores[b] - scores[a]) || (order.indexOf(a) - order.indexOf(b)); });
    const top = ranked.slice(0, 4);
    const fromWords = wordOrder.slice().sort(function (a, b) {
      return (wordScores[b] - wordScores[a]) || (wordOrder.indexOf(a) - wordOrder.indexOf(b));
    });
    const guaranteed = fromWords.slice(0, WRITE_IN_GUARANTEE);
    guaranteed.forEach(function (g) {
      if (top.indexOf(g) !== -1) return;
      if (top.length < 4) { top.push(g); return; }
      // replace the lowest slot that isn't itself a guaranteed write-in (never slot 0)
      for (let i = top.length - 1; i > 0; i--) {
        if (guaranteed.indexOf(top[i]) === -1) { top[i] = g; return; }
      }
    });
    if (top.length === 0) top.push("confusion");
    return {
      emotions: top,
      fromWords: top.filter(function (e) { return wordScores[e] > 0; })
    };
  }
  function scoreEmotions(selectedOptions, weatherScore, writeIns) {
    return scoreDetail(selectedOptions, weatherScore, writeIns).emotions;
  }

  function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[‘’ʼ]/g, "'")
      .replace(/[‐-―]/g, "-")
      .replace(/\s+/g, " ");
  }

  // Returns true if the safety card should be shown.
  function needsSafetyCard(selectedOptions, journalText) {
    const picked = (selectedOptions || []).some(function (o) {
      return SAFETY.triggerOptions.indexOf(o) !== -1;
    });
    if (picked) return true;
    return phraseFound(SAFETY.triggerPhrases, journalText);
  }

  // True if any phrase appears as whole words in the text.
  function phraseFound(phrases, rawText) {
    const text = normalizeText(rawText);
    if (!text) return false;
    return phrases.some(function (phrase) {
      const re = new RegExp("(^|[^a-z])" + escapeRegExp(normalizeText(phrase)) + "($|[^a-z])");
      return re.test(text);
    });
  }

  // Softer check for words that are often jokes ("I'm dead") but could be serious.
  function needsGentleCheck(text) {
    return phraseFound(SAFETY.gentlePhrases || [], text);
  }

  // For the automated tests (Node). Browsers skip this.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { scoreEmotions: scoreEmotions, scoreDetail: scoreDetail, keywordMatches: keywordMatches, keywordEmotions: keywordEmotions, needsSafetyCard: needsSafetyCard, needsGentleCheck: needsGentleCheck, esc: esc };
  }
  if (typeof document === "undefined") return; // not in a browser — stop here

  // ───────────────────────────── C. THEME ───────────────────────────────────
  const THEME_KEY = "fc-theme";
  const root = document.documentElement;

  function currentTheme() {
    const forced = root.getAttribute("data-theme");
    if (forced) return forced;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const dark = theme === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      btn.querySelector(".theme-icon").textContent = dark ? "☾" : "☀";
    }
    const meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#1b1626" : "#faf8ff");
  }
  function initTheme() {
    const saved = store.get(THEME_KEY, null);
    if (saved === "light" || saved === "dark") applyTheme(saved);
    else applyTheme(currentTheme());
    // If the user never chose, keep following the system setting.
    if (!saved && window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = function (e) {
        if (!store.get(THEME_KEY, null)) applyTheme(e.matches ? "dark" : "light");
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
    }
    document.getElementById("theme-toggle").addEventListener("click", function () {
      const next = currentTheme() === "dark" ? "light" : "dark";
      store.set(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // ───────────────────────────── D. ROUTER ──────────────────────────────────
  const main = document.getElementById("main");
  const live = document.getElementById("live-region");
  let cleanup = null; // function to stop timers when leaving a page

  const ROUTES = {
    "": renderHome,
    "check-in": renderCheckIn,
    "results": renderResultsPage,
    "journal": renderJournal,
    "about": renderAbout,
    "privacy": renderPrivacy,
    "help": renderHelp
  };
  const TITLES = {
    "": "Feeling Compass", "check-in": "Check in", "results": "Your reflection",
    "journal": "My Journal", "about": "About", "privacy": "Privacy", "help": "Need help now?"
  };

  function currentRoute() {
    const h = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
    return ROUTES.hasOwnProperty(h) ? h : "";
  }
  function go(route) {
    const target = "#/" + route;
    if (window.location.hash === target) onRoute();
    else window.location.hash = target;
  }
  function onRoute() {
    if (cleanup) { cleanup(); cleanup = null; }
    const route = currentRoute();
    document.title = route ? TITLES[route] + " · Feeling Compass" : "Feeling Compass — a gentle emotional check-in";
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      const r = a.getAttribute("data-route");
      if (r === route || (r === "check-in" && route === "results")) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    ROUTES[route]();
    window.scrollTo(0, 0);
    const focusTarget = main.querySelector("[data-autofocus]") || main.querySelector("h1");
    if (focusTarget) {
      focusTarget.setAttribute("tabindex", "-1");
      focusTarget.focus({ preventScroll: true });
    }
  }

  function announce(msg) {
    live.textContent = "";
    window.setTimeout(function () { live.textContent = msg; }, 50);
  }

  // ───────────────────────────── E. PAGES ───────────────────────────────────
  function renderHome() {
    main.innerHTML =
      '<section class="hero">' +
        '<div class="orbs" aria-hidden="true"><span class="orb orb-1"></span><span class="orb orb-2"></span><span class="orb orb-3"></span><span class="orb orb-4"></span></div>' +
        '<div class="hero-inner fade-up">' +
          '<p class="eyebrow">A private space to reflect</p>' +
          '<h1 class="hero-title">Feeling <em>Compass</em></h1>' +
          '<p class="hero-tagline">Understand yourself a little better.</p>' +
          '<p class="hero-note">A quiet check-in to help you name what you\'re feeling and why — not to diagnose, just to understand.</p>' +
          '<a class="btn btn-primary btn-lg" href="#/check-in" data-action="new-checkin">Begin a check-in <span aria-hidden="true">→</span></a>' +
          '<p class="hero-time">About 3–5 minutes · nothing to sign up for</p>' +
        '</div>' +
      '</section>' +
      '<section class="container section" aria-labelledby="how-title">' +
        '<h2 id="how-title" class="section-title">How it works</h2>' +
        '<ol class="steps-grid">' +
          '<li class="step-card theme-lavender"><span class="step-num" aria-hidden="true">1</span><h3>Check in</h3><p>Pick your inner weather, then tap whatever feels true about what happened and how you\'re reacting.</p></li>' +
          '<li class="step-card theme-pink"><span class="step-num" aria-hidden="true">2</span><h3>Write it out</h3><p>If you want, put it in your own words. Messy is fine. This space is just for you.</p></li>' +
          '<li class="step-card theme-mint"><span class="step-num" aria-hidden="true">3</span><h3>Reflect</h3><p>See the feelings that might be underneath, what you may need, and a question to sit with.</p></li>' +
        '</ol>' +
      '</section>' +
      '<section class="container section">' +
        '<div class="promise-card">' +
          '<div class="promise-icon" aria-hidden="true">🔒</div>' +
          '<div><h2 class="promise-title">Everything stays on your device.</h2>' +
          '<p>No accounts, no servers, no tracking. If you save a reflection, it\'s kept only in this browser. <a href="#/privacy">Read the privacy promise</a>.</p></div>' +
        '</div>' +
      '</section>';
    main.querySelector('[data-action="new-checkin"]').addEventListener("click", function (e) {
      e.preventDefault();
      resetCheckIn();
      go("check-in");
    });
  }

  function helpResourcesHtml() {
    return '<ul class="resource-list">' + SAFETY.resources.map(function (r) {
      let links = "";
      if (r.href) links += '<a class="btn btn-soft btn-sm" href="' + esc(r.href) + '"' + (/^https?:/.test(r.href) ? ' target="_blank" rel="noopener noreferrer"' : "") + '>' + esc(r.linkText) + "</a>";
      if (r.extraHref) links += ' <a class="btn btn-soft btn-sm" href="' + esc(r.extraHref) + '">' + esc(r.extraText) + "</a>";
      return '<li class="resource"><p class="resource-name">' + esc(r.name) + '</p><p class="resource-detail">' + esc(r.detail) + "</p>" + (links ? '<p class="resource-links">' + links + "</p>" : "") + "</li>";
    }).join("") + "</ul>";
  }

  function renderHelp() {
    main.innerHTML =
      '<section class="container narrow page fade-up">' +
        '<p class="eyebrow">Need help now?</p>' +
        '<h1 class="page-title">' + esc(SAFETY.title) + '</h1>' +
        '<p class="lead">If you\'re in pain, thinking about hurting yourself, or just don\'t feel okay, please reach out to a real person. You deserve support, and these people want to hear from you.</p>' +
        '<div class="safety-card">' + helpResourcesHtml() + '</div>' +
        '<p class="muted small">Feeling Compass is a reflection tool. It can\'t respond to you, and it isn\'t a substitute for professional care.</p>' +
        (lastResult && lastResult.safety ? '<p class="small"><a href="#/results">See my reflection</a> — it will still be here.</p>' : '') +
      '</section>';
  }

  function renderAbout() {
    main.innerHTML =
      '<section class="container narrow page fade-up prose">' +
        '<p class="eyebrow">About</p>' +
        '<h1 class="page-title">What is Feeling Compass?</h1>' +
        '<p class="lead">Feeling Compass is a gentle, private check-in that helps you put a name to what you\'re feeling, understand why it makes sense, and notice what you might need.</p>' +
        '<h2>Why I made it</h2>' +
        '<p>I made Feeling Compass because sometimes I feel something and can\'t tell what it is. Not in a big, serious way, more in a "why am I like this today?" way. I wanted a cute little place to tap through what happened, find some words for it, and maybe write a bit.</p>' +
        '<p>It\'s not a wellness program or something you have to keep up with. It\'s just a soft, kind of fun corner of the internet where you can check in with yourself whenever you feel like it.</p>' +
        '<p>— Olivia</p>' +
        '<h2>How the emotion matching works</h2>' +
        '<p>Honestly? It\'s simple. Every option you can tap is linked to a few emotions. Each option you choose adds one point to those emotions, and your "inner weather" adds a small nudge. The emotions with the most points are shown as your results.</p>' +
        '<p>If you type in one of the little "Something else?" boxes, it looks for everyday words and short phrases from a list of about 300 (like "tired," "lowkey sad," "burnt out," or "can\'t sleep"). Phrases are checked first, so "burnt out" counts once, not twice. Each match adds one point to a matching emotion, up to 3 points per box. It skips a word if "not" or "don\'t" comes just before it, but it doesn\'t understand whole sentences, so it can miss things or guess wrong. If it can\'t match anything in a box, your results will say so.</p>' +
        '<p>Because you took the time to type something, the top one or two feelings from your own words always show up in your results (marked "from your words"), even if your tapped options scored higher.</p>' +
        '<p>That\'s it. It is <strong>not</strong> artificial intelligence, and it is <strong>not</strong> a diagnosis. Your longer journal writing isn\'t scored at all — it, and the little boxes, are only checked for a few words that suggest you might need support right now. The results are possibilities — you know yourself best.</p>' +
        '<p>All of the writing — the questions, the emotions, the reflections — was written and reviewed by a person, not generated on the spot.</p>' +
        '<h2>What it isn\'t</h2>' +
        '<p>Feeling Compass is not therapy and not a substitute for professional care. If you\'re struggling, please talk to someone you trust or <a href="#/help">reach out for support</a>.</p>' +
        '<h2>Credits</h2>' +
        '<p>Made by Olivia. Version 2.2.</p>' +
        '<p class="muted small">Fonts: Cormorant Garamond and Inter, via Google Fonts.</p>' +
      '</section>';
  }

  function renderPrivacy() {
    main.innerHTML =
      '<section class="container narrow page fade-up prose">' +
        '<p class="eyebrow">Privacy</p>' +
        '<h1 class="page-title">Your feelings are yours.</h1>' +
        '<p class="lead">Here\'s exactly what happens with what you share, in plain language.</p>' +
        '<ul class="check-list">' +
          '<li><strong>No accounts.</strong> You never sign up or log in.</li>' +
          '<li><strong>No servers.</strong> Your answers and writing are never sent anywhere. Everything runs inside your browser.</li>' +
          '<li><strong>No tracking.</strong> No ads, no cookies, and nothing that follows you around the web.</li>' +
          '<li><strong>Anonymous visit counts.</strong> To know if Feeling Compass is helping anyone, we count visits with <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener">GoatCounter</a>, a privacy-friendly counter. It only sees which page was opened (like "Journal"), how the visitor got here, screen size, browser type and rough country. It <strong>never</strong> sees anything you pick or write, uses no cookies, doesn\'t store IP addresses, and can\'t tell who you are. We only see totals.</li>' +
          '<li><strong>Saved entries live only in this browser.</strong> If you press "Save to my journal," the entry is stored in this browser\'s local storage on this device. It doesn\'t sync to your other devices.</li>' +
          '<li><strong>Anyone using this browser could see them.</strong> If you share a device, be mindful of what you save — or use the delete buttons in My Journal.</li>' +
          '<li><strong>Clearing your browser data deletes them.</strong> Clearing site data or history, or using a private window, will remove saved entries. There\'s no backup — use "Export all" if you want a copy.</li>' +
          '<li><strong>One outside service: Google Fonts.</strong> The fonts are loaded from Google, which means Google can see your IP address when the page loads. Nothing you type is ever sent to Google. Everything else is local.</li>' +
          '<li><strong>Theme choice.</strong> If you switch light/dark mode, that choice is remembered in this browser too.</li>' +
        '</ul>' +
        '<p>Want to wipe everything? Go to <a href="#/journal">My Journal</a> and choose "Delete everything."</p>' +
      '</section>';
  }

  // ─────────────────────────── F. CHECK-IN STEPPER ──────────────────────────
  // Steps: 0 weather · 1–4 questions · 5 journal · then "Reflecting…" → results
  const TOTAL_STEPS = 6;
  let checkIn = null;
  let lastResult = null;

  function resetCheckIn() {
    checkIn = { step: 0, weather: null, answers: { q1: [], q2: [], q3: [], q4: [] }, other: { q1: "", q2: "", q3: "", q4: "" }, text: "" };
  }

  function allSelected() {
    return [].concat(checkIn.answers.q1, checkIn.answers.q2, checkIn.answers.q3, checkIn.answers.q4);
  }

  // The "Something else?" write-ins that aren't empty, in question order.
  function allWriteIns() {
    return QUESTIONS.map(function (q) {
      return { id: q.id, title: q.title, text: String(checkIn.other[q.id] || "").trim() };
    }).filter(function (o) { return o.text; });
  }

  function renderCheckIn() {
    if (!checkIn) resetCheckIn();
    main.innerHTML =
      '<section class="container narrow checkin">' +
        '<div class="progress-wrap">' +
          '<p class="progress-label" id="progress-label"></p>' +
          '<div class="progress" role="progressbar" aria-labelledby="progress-label" aria-valuemin="1" aria-valuemax="' + TOTAL_STEPS + '"><span class="progress-fill"></span></div>' +
        '</div>' +
        '<form id="step-form" class="step" novalidate></form>' +
      '</section>';
    // Form-level listeners are attached once; each step only swaps the form's contents.
    const form = document.getElementById("step-form");
    form.addEventListener("change", onStepChange);
    form.addEventListener("submit", function (e) { e.preventDefault(); saveStep(); nextStep(); });
    renderStep();
  }

  function stepTitle(step) {
    if (step === 0) return "Overall, what's your inner weather?";
    if (step >= 1 && step <= 4) return QUESTIONS[step - 1].title;
    return "Now write what happened in your own words.";
  }

  function renderStep() {
    const s = checkIn.step;
    const form = document.getElementById("step-form");
    const bar = main.querySelector(".progress");
    bar.setAttribute("aria-valuenow", String(s + 1));
    main.querySelector(".progress-fill").style.width = ((s + 1) / TOTAL_STEPS * 100) + "%";
    document.getElementById("progress-label").textContent = "Step " + (s + 1) + " of " + TOTAL_STEPS;

    let theme = "lavender", body = "", hint = "";
    if (s === 0) {
      hint = "Choose the one that fits best. There's no wrong answer.";
      body = '<fieldset class="weather-grid"><legend class="sr-only">Inner weather</legend>' +
        WEATHER.map(function (w) {
          const id = "weather-" + w.score;
          return '<label class="choice weather" for="' + id + '">' +
            '<input class="visually-hidden-input" type="radio" name="weather" id="' + id + '" value="' + w.score + '"' + (checkIn.weather === w.score ? " checked" : "") + ">" +
            '<span class="choice-card"><span class="weather-icon" aria-hidden="true">' + esc(w.icon) + '</span>' +
            '<span class="weather-label">' + esc(w.label) + '</span><span class="weather-hint">' + esc(w.hint) + "</span></span></label>";
        }).join("") + "</fieldset>";
    } else if (s >= 1 && s <= 4) {
      const q = QUESTIONS[s - 1];
      theme = q.theme;
      hint = q.hint;
      const chosen = checkIn.answers[q.id];
      body = '<fieldset class="options-grid"><legend class="sr-only">' + esc(q.title) + "</legend>" +
        q.options.map(function (opt, i) {
          const id = q.id + "-" + i;
          return '<label class="choice option" for="' + id + '">' +
            '<input class="visually-hidden-input" type="checkbox" id="' + id + '" value="' + esc(opt) + '"' + (chosen.indexOf(opt) !== -1 ? " checked" : "") + ">" +
            '<span class="choice-card"><span class="option-dot" aria-hidden="true"></span><span>' + esc(opt) + "</span></span></label>";
        }).join("") + "</fieldset>" +
        '<div class="other-wrap">' +
          '<label class="other-label" for="' + q.id + '-other">Something else? Write it here <span class="other-optional">(optional)</span></label>' +
          '<input type="text" class="other-input" id="' + q.id + '-other" maxlength="200" autocomplete="off" enterkeyhint="next"' +
            ' placeholder="Type it in your own words" value="' + esc(checkIn.other[q.id]) + '">' +
        "</div>" +
        '<p class="selected-count muted small" aria-live="polite"></p>';
    } else {
      theme = "journal";
      hint = "Don't make it perfect. Just be honest. This part is optional.";
      body = '<label class="sr-only" for="journal-text">Your journal entry</label>' +
        '<textarea id="journal-text" class="journal-textarea" rows="9" placeholder="What happened? Who was involved? How are you feeling? Let it out — this space is just for you.">' + esc(checkIn.text) + "</textarea>" +
        '<p class="muted small">Your words stay on this device. They\'re only saved if you choose "Save to my journal" later.</p>';
    }

    form.className = "step theme-" + theme + (reducedMotion() ? "" : " step-enter");
    rendering = true; // ignore stray "change" events from the old contents while they're replaced
    form.innerHTML =
      '<div class="step-card-main">' +
        '<p class="q-number">' + (s === 0 ? "Start here" : s <= 4 ? "Question " + s + " of 4" : "Your words") + "</p>" +
        '<h1 class="q-text" data-autofocus>' + esc(stepTitle(s)) + "</h1>" +
        '<p class="q-hint">' + esc(hint) + "</p>" +
        body +
      "</div>" +
      '<div class="step-nav">' +
        '<button type="button" class="btn btn-ghost" data-nav="back"' + (s === 0 ? " disabled" : "") + '><span aria-hidden="true">←</span> Back</button>' +
        '<button type="button" class="btn btn-link" data-nav="skip">Skip</button>' +
        '<button type="submit" class="btn btn-primary" data-nav="next">' + (s === TOTAL_STEPS - 1 ? "Reflect" : "Next") + ' <span aria-hidden="true">→</span></button>' +
      "</div>";
    rendering = false;

    updateSelectedCount();
    form.querySelector('[data-nav="back"]').addEventListener("click", function () { saveStep(); prevStep(); });
    form.querySelector('[data-nav="skip"]').addEventListener("click", skipStep);
    const ta = document.getElementById("journal-text");
    if (ta) ta.addEventListener("input", function () { checkIn.text = ta.value; });
    const other = form.querySelector(".other-input");
    if (other) other.addEventListener("input", function () {
      const id = QUESTIONS[s - 1].id;
      const hadText = String(checkIn.other[id] || "").trim() !== "";
      checkIn.other[id] = other.value;
      // Only refresh the count when it actually changes, so screen readers aren't spammed.
      if (hadText !== (other.value.trim() !== "")) updateSelectedCount();
    });
  }

  let rendering = false;
  function onStepChange() { if (rendering || !checkIn) return; saveStep(); updateSelectedCount(); }

  function updateSelectedCount() {
    const el = main.querySelector(".selected-count");
    if (!el) return;
    const q = QUESTIONS[checkIn.step - 1];
    const n = checkIn.answers[q.id].length;
    const wrote = String(checkIn.other[q.id] || "").trim() !== "";
    if (n === 0) el.textContent = wrote ? "Nothing selected — your own words count too." : "Nothing selected yet — that's okay.";
    else el.textContent = n + " selected" + (wrote ? " + your own words" : "");
  }

  function saveStep() {
    if (!checkIn) return; // the check-in already finished (e.g. a late "change" event)
    const s = checkIn.step;
    const form = document.getElementById("step-form");
    if (!form) return;
    if (s === 0) {
      const r = form.querySelector('input[name="weather"]:checked');
      checkIn.weather = r ? Number(r.value) : null;
    } else if (s <= 4) {
      const q = QUESTIONS[s - 1];
      checkIn.answers[q.id] = Array.prototype.map.call(
        form.querySelectorAll('input[type="checkbox"]:checked'), function (c) { return c.value; });
      const other = form.querySelector(".other-input");
      if (other) checkIn.other[q.id] = other.value;
    } else {
      const ta = document.getElementById("journal-text");
      if (ta) checkIn.text = ta.value;
    }
  }

  function skipStep() {
    // Skipping clears this step's answers, then moves on.
    const s = checkIn.step;
    if (s === 0) checkIn.weather = null;
    else if (s <= 4) { checkIn.answers[QUESTIONS[s - 1].id] = []; checkIn.other[QUESTIONS[s - 1].id] = ""; }
    else checkIn.text = "";
    nextStep();
  }

  function moveTo(step) {
    // Answers are already saved (or cleared by Skip) at this point. Blur a focused
    // box while ignoring its "change" event, so it can't save into the wrong step.
    const form = document.getElementById("step-form");
    if (form && document.activeElement && form.contains(document.activeElement)) {
      rendering = true;
      document.activeElement.blur();
    }
    checkIn.step = step;
    renderStep();
    window.scrollTo(0, 0);
    const h = main.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    announce("Step " + (step + 1) + " of " + TOTAL_STEPS + ": " + stepTitle(step));
  }
  function nextStep() {
    if (checkIn.step < TOTAL_STEPS - 1) moveTo(checkIn.step + 1);
    else finishCheckIn();
  }
  function prevStep() { if (checkIn.step > 0) moveTo(checkIn.step - 1); }

  function finishCheckIn() {
    const selected = allSelected();
    const writeIns = allWriteIns();
    const writeInTexts = writeIns.map(function (o) { return o.text; });
    // The safety words are checked in the journal AND in every "Something else?" box.
    const allText = [checkIn.text].concat(writeInTexts).join("\n|\n");
    const safety = needsSafetyCard(selected, allText);
    const gentle = !safety && needsGentleCheck(allText);
    // If the safety card shows, don't let a sunny weather add cheerful emotions on top of it.
    const detail = scoreDetail(selected, safety ? null : checkIn.weather, writeInTexts);
    const emotions = detail.emotions;
    // Remember which boxes had words we couldn't match, for a gentle note.
    writeIns.forEach(function (o) { o.matched = keywordMatches(o.text).length > 0; });
    const primary = PROFILES[emotions[0]];
    lastResult = {
      date: new Date().toISOString(),
      weather: checkIn.weather,
      selected: selected,
      emotions: emotions,
      fromWords: detail.fromWords,
      other: writeIns,
      text: checkIn.text.trim(),
      question: primary.question,
      safety: safety,
      gentle: gentle,
      saved: false
    };
    checkIn = null; // the next visit to "Check in" starts fresh
    // Safety first: skip "Reflecting…" and open the Need help page right away.
    if (safety) { go("help"); return; }
    if (reducedMotion()) { go("results"); return; }
    main.innerHTML =
      '<section class="container narrow reflecting" aria-busy="true">' +
        '<div class="reflect-orb" aria-hidden="true"><span></span><span></span><span></span></div>' +
        '<h1 class="reflect-text" data-autofocus>Reflecting…</h1>' +
        '<p class="muted">Taking a gentle breath with what you shared.</p>' +
      "</section>";
    announce("Reflecting on what you shared");
    const t = window.setTimeout(function () { go("results"); }, 1500);
    cleanup = function () { window.clearTimeout(t); };
  }

  // ─────────────────── G. RESULTS, LETTER VIEW, BREATHING ───────────────────
  function profileList(keys) {
    return keys.map(function (k) { return PROFILES[k]; }).filter(Boolean);
  }

  function letterText(r) {
    const ps = profileList(r.emotions);
    const primary = ps[0];
    const w = weatherFor(r.weather);
    const names = ps.map(function (p) { return p.label.toLowerCase(); });
    const lines = [];
    lines.push("Dear me,");
    let opening = "Today I stopped to check in with myself.";
    if (w) opening += " The weather inside felt " + w.label.toLowerCase() + ".";
    lines.push(opening);
    if (r.other && r.other.length) lines.push("In my own words, I said:\n" + r.other.map(function (o) { return "“" + o.text + "”"; }).join("\n"));
    if (r.text) lines.push("Here's what I wrote:\n“" + r.text + "”");
    lines.push("I think I might be feeling " + listJoin(names) + ". And that makes sense. " + ps.slice(0, 2).map(function (p) { return p.description; }).join(" "));
    lines.push("Underneath it all, there might be " + primary.label.toLowerCase() + ". " + primary.deeper);
    lines.push("So here's what I want to give myself right now: " + ps.slice(0, 2).map(function (p) { return p.need; }).join(" "));
    lines.push("A question I can sit with:\n" + primary.question);
    lines.push("Be gentle with yourself. You're doing better than you think.\n\nLove,\nMe");
    return lines;
  }

  function reflectionPlainText(r) {
    const ps = profileList(r.emotions);
    const primary = ps[0];
    const w = weatherFor(r.weather);
    const out = [];
    out.push("FEELING COMPASS — REFLECTION");
    out.push(formatDate(r.date));
    if (w) out.push("Inner weather: " + w.label);
    out.push("");
    if (r.other && r.other.length) {
      out.push("IN YOUR OWN WORDS");
      r.other.forEach(function (o) { out.push("- " + o.title + " " + o.text); });
      out.push("");
    }
    if (r.text) { out.push("WHAT YOU SHARED"); out.push(r.text); out.push(""); }
    out.push("YOU MIGHT BE FEELING");
    out.push(r.emotions.filter(function (k) { return PROFILES[k]; }).map(function (k) {
      return PROFILES[k].label + ((r.fromWords || []).indexOf(k) !== -1 ? " (from your words)" : "");
    }).join(", "));
    out.push("");
    out.push("WHY THIS MAKES SENSE");
    ps.slice(0, 3).forEach(function (p) { out.push("- " + p.label + ": " + p.description); });
    out.push("");
    out.push("THE FEELING UNDERNEATH — " + primary.label);
    out.push(primary.deeper);
    out.push("");
    out.push("WHAT YOU MAY NEED RIGHT NOW");
    ps.slice(0, 2).forEach(function (p) { out.push("- " + p.need); });
    out.push("");
    out.push("A QUESTION TO SIT WITH");
    out.push(primary.question);
    out.push("");
    out.push("LETTER TO MYSELF");
    out.push(letterText(r).join("\n\n"));
    if (r.safety || r.gentle) {
      out.push("");
      out.push("SUPPORT");
      SAFETY.resources.forEach(function (res) { out.push("- " + res.name + ": " + res.detail); });
    }
    out.push("");
    out.push("This is a reflection tool, not a diagnosis, and not a substitute for professional care.");
    return out.join("\n");
  }

  // "Something else?" answers, shown with the question they belong to.
  // showNote: on the results page, add a gentle note under boxes with no matched words.
  function writeInsHtml(list, showNote) {
    return '<ul class="shared-other">' + list.map(function (o) {
      return '<li><span class="shared-other-q">' + esc(o.title) + '</span> <span class="shared-other-text">“' + esc(o.text) + "”</span>" +
        (showNote && o.matched === false ? '<span class="no-match-note">' + esc(NO_MATCH_NOTE) + "</span>" : "") + "</li>";
    }).join("") + "</ul>";
  }
  const NO_MATCH_NOTE = "We couldn't match these words to a feeling, but they still matter. Try the journal box, or pick the closest option next time.";

  // An emotion pill; feelings that came from typed words get a small tag.
  function pillHtml(p, key, fromWords, small) {
    const typed = (fromWords || []).indexOf(key) !== -1;
    return '<li class="emotion-pill' + (small ? " small" : "") + (typed ? " from-words" : "") + '" style="--accent:' + esc(p.accent) + '">' +
      '<span class="pill-dot" aria-hidden="true"></span>' + esc(p.label) +
      (typed ? '<span class="pill-tag">from your words</span>' : "") + "</li>";
  }

  function gentleCardHtml(extraClass) {
    return '<section class="gentle-card r-card ' + (extraClass || "") + '" aria-labelledby="gentle-title">' +
      '<h2 id="gentle-title" class="gentle-title">' + esc(SAFETY.gentleTitle) + "</h2>" +
      '<p class="r-body">' + esc(SAFETY.gentleIntro) + "</p>" +
      '<a class="btn btn-soft" href="#/help">Need help? See who you can talk to</a>' +
      "</section>";
  }

  function safetyCardHtml(extraClass) {
    return '<section class="safety-card r-card ' + (extraClass || "") + '" aria-labelledby="safety-title">' +
      '<p class="r-label">Before anything else</p>' +
      '<h2 id="safety-title" class="safety-title">' + esc(SAFETY.title) + "</h2>" +
      '<p class="r-body">' + esc(SAFETY.intro) + "</p>" +
      helpResourcesHtml() +
      "</section>";
  }

  function renderResultsPage() {
    if (!lastResult) { go("check-in"); return; }
    const r = lastResult;
    const ps = profileList(r.emotions);
    const primary = ps[0];
    const w = weatherFor(r.weather);

    const pills = r.emotions.filter(function (k) { return PROFILES[k]; }).map(function (k) {
      return pillHtml(PROFILES[k], k, r.fromWords, false);
    }).join("");
    const why = ps.slice(0, 3).map(function (p) {
      return '<div class="emotion-reason" style="--accent:' + esc(p.accent) + '"><strong>' + esc(p.label) + ":</strong> " + esc(p.description) + "</div>";
    }).join("");
    const needs = ps.slice(0, 2).map(function (p) { return "<li>" + esc(p.need) + "</li>"; }).join("");

    const sharedBits = [];
    if (w) sharedBits.push('<p class="shared-weather"><span aria-hidden="true">' + esc(w.icon) + "</span> Inner weather: <strong>" + esc(w.label) + "</strong></p>");
    if (r.other && r.other.length) sharedBits.push(writeInsHtml(r.other, true));
    if (r.text) sharedBits.push('<p class="journal-summary-text">' + escMultiline(r.text) + "</p>");
    else if (!w && !(r.other && r.other.length)) sharedBits.push('<p class="muted">You didn\'t write anything this time — that\'s completely okay.</p>');

    const cardsView =
      '<div id="view-cards">' +
        '<section class="r-card card-journal anim-2"><p class="r-label">What you shared</p>' + sharedBits.join("") + "</section>" +
        '<section class="r-card card-emotions anim-3"><p class="r-label">You might be feeling</p><ul class="emotion-pills">' + pills + "</ul></section>" +
        '<section class="r-card card-why anim-4"><p class="r-label">Why this makes sense</p><div class="r-body">' + why + "</div></section>" +
        '<section class="r-card card-deeper anim-4" style="--accent:' + esc(primary.accent) + '"><p class="r-label">The feeling underneath</p><h2 class="r-heading">' + esc(primary.label) + '</h2><p class="r-body">' + esc(primary.deeper) + "</p></section>" +
        '<section class="r-card card-needs anim-5"><p class="r-label">What you may need right now</p><ul class="needs-list">' + needs + "</ul></section>" +
        '<section class="r-card card-question anim-6"><p class="r-label">A question to sit with</p><p class="journal-question-text">“' + esc(primary.question) + "”</p></section>" +
      "</div>";

    const letterView =
      '<div id="view-letter" hidden>' +
        '<article class="r-card letter-card">' +
          letterText(r).map(function (para, i) {
            return '<p class="' + (i === 0 ? "letter-greeting" : "letter-para") + '">' + escMultiline(para) + "</p>";
          }).join("") +
        "</article>" +
      "</div>";

    main.innerHTML =
      '<section class="container narrow results">' +
        (r.safety ? safetyCardHtml("anim-1") : "") +
        (r.gentle ? gentleCardHtml("anim-1") : "") +
        '<header class="results-header anim-1">' +
          '<h1 class="results-title" data-autofocus>Here\'s what came through.</h1>' +
          '<p class="results-subtitle">Based on what you shared, this is what might be happening inside.</p>' +
          '<div class="view-toggle" role="group" aria-label="Choose how to view your reflection">' +
            '<button type="button" class="toggle-btn" data-view="cards" aria-pressed="true">Reflection cards</button>' +
            '<button type="button" class="toggle-btn" data-view="letter" aria-pressed="false">A letter to myself</button>' +
          "</div>" +
        "</header>" +
        cardsView + letterView +
        breathingCardHtml() +
        '<section class="r-card actions-card anim-6" aria-label="Keep or share your reflection">' +
          '<div class="action-row">' +
            '<button type="button" class="btn btn-primary" data-act="save">' + (r.saved ? "Saved to journal ✓" : "Save to my journal") + "</button>" +
            '<button type="button" class="btn btn-soft" data-act="copy">Copy reflection</button>' +
            '<button type="button" class="btn btn-soft" data-act="download">Download as .txt</button>' +
            '<button type="button" class="btn btn-ghost" data-act="new">Start a new check-in</button>' +
          "</div>" +
          '<p class="action-status muted small" role="status"></p>' +
        "</section>" +
        '<p class="disclaimer anim-6">This tool is for reflection, not diagnosis. The emotions named here are possibilities, not certainties — you know yourself best. If you feel unsafe, overwhelmed, or like you\'re not okay, please reach out to a trusted person or a mental health professional. <a href="#/help">Find support now</a>.</p>' +
      "</section>";

    if (r.saved) main.querySelector('[data-act="save"]').disabled = true;

    // View toggle
    main.querySelectorAll(".toggle-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const letter = btn.getAttribute("data-view") === "letter";
        document.getElementById("view-cards").hidden = letter;
        document.getElementById("view-letter").hidden = !letter;
        main.querySelectorAll(".toggle-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        announce(letter ? "Showing your reflection as a letter to yourself" : "Showing reflection cards");
      });
    });

    // Actions
    const status = main.querySelector(".action-status");
    main.querySelector('[data-act="save"]').addEventListener("click", function (e) {
      const ok = saveEntry(r);
      if (ok) {
        r.saved = true;
        e.currentTarget.textContent = "Saved to journal ✓";
        e.currentTarget.disabled = true;
        status.innerHTML = 'Saved on this device. <a href="#/journal">Open My Journal</a>.';
      } else {
        status.textContent = "Couldn't save — this browser is blocking storage (for example in a private window). You can still copy or download your reflection.";
      }
    });
    main.querySelector('[data-act="copy"]').addEventListener("click", function () {
      copyText(reflectionPlainText(r)).then(function (ok) {
        status.textContent = ok ? "Copied to your clipboard." : "Couldn't copy automatically — try Download instead.";
      });
    });
    main.querySelector('[data-act="download"]').addEventListener("click", function () {
      downloadText("feeling-compass-" + r.date.slice(0, 10) + ".txt", reflectionPlainText(r));
      status.textContent = "Downloaded your reflection as a text file.";
    });
    main.querySelector('[data-act="new"]').addEventListener("click", function () {
      resetCheckIn();
      lastResult = null;
      go("check-in");
    });

    cleanup = initBreathing();
  }

  function breathingCardHtml() {
    return '<section class="r-card breathing-card anim-6" aria-labelledby="breath-title">' +
      '<p class="r-label">A moment to ground yourself</p>' +
      '<h2 id="breath-title" class="r-heading">Box breathing</h2>' +
      '<p class="r-body">Breathe in for 4, hold for 4, breathe out for 4, hold for 4. Try a few rounds — or just one.</p>' +
      '<div class="breath-stage">' +
        '<div class="breath-box" aria-hidden="true"><div class="breath-square"></div><span class="breath-dot"></span></div>' +
        '<p class="breath-phase" aria-live="polite"><span class="breath-word">Ready when you are</span> <span class="breath-count"></span></p>' +
      "</div>" +
      '<button type="button" class="btn btn-soft" data-breath="toggle" aria-pressed="false">Start breathing</button>' +
      "</section>";
  }

  function initBreathing() {
    const PHASES = [
      { word: "Breathe in", cls: "phase-in" },
      { word: "Hold", cls: "phase-hold-in" },
      { word: "Breathe out", cls: "phase-out" },
      { word: "Hold", cls: "phase-hold-out" }
    ];
    const box = main.querySelector(".breath-box");
    const word = main.querySelector(".breath-word");
    const count = main.querySelector(".breath-count");
    const btn = main.querySelector('[data-breath="toggle"]');
    let timer = null, phase = 0, sec = 0;

    function paint() {
      const p = PHASES[phase];
      box.className = "breath-box running " + p.cls + (reducedMotion() ? " no-motion" : "");
      word.textContent = p.word;
      count.textContent = String(4 - sec);
    }
    function tick() {
      sec += 1;
      if (sec >= 4) { sec = 0; phase = (phase + 1) % 4; }
      paint();
    }
    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
      box.className = "breath-box";
      word.textContent = "Nice work. Come back any time.";
      count.textContent = "";
      btn.textContent = "Start breathing";
      btn.setAttribute("aria-pressed", "false");
    }
    btn.addEventListener("click", function () {
      if (timer) { stop(); return; }
      phase = 0; sec = 0;
      paint();
      timer = window.setInterval(tick, 1000);
      btn.textContent = "Stop";
      btn.setAttribute("aria-pressed", "true");
    });
    return function () { if (timer) window.clearInterval(timer); };
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function downloadText(filename, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // ───────────────────────────── H. JOURNAL ─────────────────────────────────
  const JOURNAL_KEY = "fc-journal-v2";

  function loadEntries() {
    const list = store.get(JOURNAL_KEY, []);
    return Array.isArray(list) ? list.filter(function (e) { return e && e.id && e.date; }) : [];
  }
  function saveEntries(list) { return store.set(JOURNAL_KEY, list); }

  function saveEntry(r) {
    if (!store.available()) return false;
    const list = loadEntries();
    list.push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      date: r.date,
      weather: r.weather,
      emotions: r.emotions.slice(),
      fromWords: (r.fromWords || []).slice(),
      other: (r.other || []).map(function (o) { return { id: o.id, title: o.title, text: o.text }; }),
      text: r.text,
      question: r.question,
      safety: !!r.safety,
      gentle: !!r.gentle
    });
    return saveEntries(list);
  }

  function moodChartHtml(entries) {
    const recent = entries.slice(-14); // oldest → newest
    const scored = recent.filter(function (e) { return typeof e.weather === "number"; });
    if (scored.length === 0) {
      return '<p class="muted small">Your mood strip will appear here once you save check-ins with an inner weather.</p>';
    }
    const W = 560, H = 220, padL = 52, padR = 18, padT = 18, padB = 44;
    const n = recent.length;
    const x = function (i) { return n === 1 ? (padL + (W - padL - padR) / 2) : padL + i * (W - padL - padR) / (n - 1); };
    const y = function (s) { return padT + (5 - s) * (H - padT - padB) / 4; };

    let grid = "";
    WEATHER.forEach(function (w) {
      grid += '<line class="chart-grid" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(w.score) + '" y2="' + y(w.score) + '"/>' +
        '<text class="chart-axis" x="' + (padL - 12) + '" y="' + (y(w.score) + 8) + '" text-anchor="end">' + esc(w.icon) + "</text>";
    });
    const pts = [];
    recent.forEach(function (e, i) { if (typeof e.weather === "number") pts.push([x(i), y(e.weather)]); });
    const line = pts.length > 1 ? '<polyline class="chart-line" points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>' : "";
    let dots = "";
    recent.forEach(function (e, i) {
      if (typeof e.weather !== "number") return;
      const w = weatherFor(e.weather);
      const label = formatDate(e.date) + ": " + (w ? w.label : "");
      dots += '<g class="chart-point" tabindex="0" role="img" aria-label="' + esc(label) + '">' +
        '<circle class="chart-hit" cx="' + x(i).toFixed(1) + '" cy="' + y(e.weather).toFixed(1) + '" r="14"/>' +
        '<circle class="chart-dot" cx="' + x(i).toFixed(1) + '" cy="' + y(e.weather).toFixed(1) + '" r="5"/>' +
        "<title>" + esc(label) + "</title></g>";
    });
    const first = recent[0], last = recent[recent.length - 1];
    const xLabels = '<text class="chart-axis small" x="' + x(0) + '" y="' + (H - 8) + '" text-anchor="' + (n === 1 ? "middle" : "start") + '">' + esc(formatShortDate(first.date)) + "</text>" +
      (n > 1 ? '<text class="chart-axis small" x="' + x(n - 1) + '" y="' + (H - 8) + '" text-anchor="end">' + esc(formatShortDate(last.date)) + "</text>" : "");

    const avg = scored.reduce(function (a, e) { return a + e.weather; }, 0) / scored.length;
    const avgW = weatherFor(Math.round(avg));
    const summary = "Inner weather over your last " + recent.length + " saved check-in" + (recent.length === 1 ? "" : "s") + ". Most often around " + (avgW ? avgW.label.toLowerCase() : "") + ".";

    return '<figure class="mood-chart">' +
      '<svg viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="' + esc(summary) + '" preserveAspectRatio="xMidYMid meet">' + grid + line + dots + xLabels + "</svg>" +
      '<figcaption class="muted small">' + esc(summary) + " Higher means sunnier.</figcaption></figure>";
  }

  // Old (v2.0) entries have no write-ins; ignore anything that isn't shaped right.
  function cleanWriteIns(list) {
    return Array.isArray(list) ? list.filter(function (o) {
      return o && typeof o.text === "string" && o.text.trim() && typeof o.title === "string";
    }) : [];
  }

  function entryToText(e) {
    const w = weatherFor(e.weather);
    const labels = profileList(e.emotions || []).map(function (p) { return p.label; });
    return [
      formatDate(e.date),
      "Inner weather: " + (w ? w.label : "skipped"),
      "Feelings: " + (labels.join(", ") || "—")
    ].concat(
      cleanWriteIns(e.other).map(function (o) { return "In my own words (" + o.title + ") " + o.text; }),
      ["Journal: " + (e.text || "(nothing written)"), "Question to sit with: " + (e.question || "")]
    ).join("\n");
  }

  function renderJournal() {
    const canStore = store.available();
    const entries = loadEntries();
    const newestFirst = entries.slice().reverse();

    let body;
    if (!canStore) {
      body = '<div class="r-card empty-state"><h2 class="r-heading">Saving isn\'t available here</h2><p>This browser is blocking local storage (this can happen in private windows or with strict settings), so entries can\'t be saved. You can still check in and copy or download your reflections.</p><a class="btn btn-primary" href="#/check-in">Begin a check-in</a></div>';
    } else if (entries.length === 0) {
      body = '<div class="r-card empty-state">' +
        '<div class="empty-icon" aria-hidden="true">📖</div>' +
        '<h2 class="r-heading">Your journal is waiting.</h2>' +
        '<p>When you finish a check-in, choose "Save to my journal" and it will appear here — along with a little strip showing your inner weather over time.</p>' +
        '<a class="btn btn-primary" href="#/check-in" data-action="new-checkin">Begin your first check-in <span aria-hidden="true">→</span></a></div>';
    } else {
      const items = newestFirst.map(function (e) {
        const w = weatherFor(e.weather);
        const ps = profileList(e.emotions || []);
        const fw = Array.isArray(e.fromWords) ? e.fromWords : [];
        const pills = (e.emotions || []).filter(function (k) { return PROFILES[k]; }).map(function (k) {
          return pillHtml(PROFILES[k], k, fw, true);
        }).join("");
        return '<li class="entry">' +
          "<details>" +
            "<summary>" +
              '<span class="entry-weather" aria-hidden="true">' + (w ? esc(w.icon) : "·") + "</span>" +
              '<span class="entry-meta"><span class="entry-date">' + esc(formatDate(e.date)) + "</span>" +
              '<span class="entry-feelings">' + esc(ps.map(function (p) { return p.label; }).join(" · ") || "Check-in") + (w ? " — " + esc(w.label) : "") + "</span></span>" +
              '<span class="entry-chevron" aria-hidden="true"></span>' +
            "</summary>" +
            '<div class="entry-body">' +
              '<ul class="emotion-pills">' + pills + "</ul>" +
              (cleanWriteIns(e.other).length ? writeInsHtml(cleanWriteIns(e.other)) : "") +
              (e.text ? '<p class="journal-summary-text">' + escMultiline(e.text) + "</p>" : '<p class="muted">No journal text for this check-in.</p>') +
              (e.question ? '<p class="entry-question"><span class="r-label">Question to sit with</span>“' + esc(e.question) + "”</p>" : "") +
              (e.safety || e.gentle ? '<p class="small"><a href="#/help">Support resources, if you need them</a></p>' : "") +
              '<button type="button" class="btn btn-ghost btn-sm" data-delete="' + esc(e.id) + '">Delete this entry</button>' +
            "</div>" +
          "</details></li>";
      }).join("");

      body =
        '<section class="r-card" aria-labelledby="chart-title"><h2 id="chart-title" class="r-label">Mood history</h2>' + moodChartHtml(entries) + "</section>" +
        '<div class="journal-tools">' +
          '<p class="muted small">' + entries.length + " saved entr" + (entries.length === 1 ? "y" : "ies") + "</p>" +
          '<div class="action-row"><button type="button" class="btn btn-soft btn-sm" data-act="export">Export all (.txt)</button>' +
          '<button type="button" class="btn btn-danger btn-sm" data-act="wipe">Delete everything</button></div>' +
        "</div>" +
        '<p class="journal-status muted small" role="status"></p>' +
        '<ul class="entry-list">' + items + "</ul>";
    }

    main.innerHTML =
      '<section class="container narrow page fade-up">' +
        '<p class="eyebrow">My Journal</p>' +
        '<h1 class="page-title">Your saved reflections</h1>' +
        '<p class="notice"><span aria-hidden="true">🔒</span> Entries are saved only in this browser on this device. Anyone using this browser could see them, and clearing your browser data will delete them.</p>' +
        body +
      "</section>";

    const startBtn = main.querySelector('[data-action="new-checkin"]');
    if (startBtn) startBtn.addEventListener("click", function (e) { e.preventDefault(); resetCheckIn(); go("check-in"); });

    main.querySelectorAll("[data-delete]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!window.confirm("Delete this entry? This can't be undone.")) return;
        const id = btn.getAttribute("data-delete");
        saveEntries(loadEntries().filter(function (e) { return e.id !== id; }));
        renderJournal();
        announce("Entry deleted");
      });
    });
    const exp = main.querySelector('[data-act="export"]');
    if (exp) exp.addEventListener("click", function () {
      const text = "FEELING COMPASS — MY JOURNAL\nExported " + formatDate(new Date().toISOString()) + "\n\n" +
        newestFirst.map(entryToText).join("\n\n────────────────────\n\n");
      downloadText("feeling-compass-journal-" + new Date().toISOString().slice(0, 10) + ".txt", text);
      main.querySelector(".journal-status").textContent = "Exported all entries as a text file.";
    });
    const wipe = main.querySelector('[data-act="wipe"]');
    if (wipe) wipe.addEventListener("click", function () {
      if (!window.confirm("Delete ALL saved entries from this browser? This can't be undone. (Tip: Export first if you want a copy.)")) return;
      store.remove(JOURNAL_KEY);
      renderJournal();
      announce("All entries deleted");
    });
  }

  // ───────────────────────────── START ──────────────────────────────────────
  initTheme();
  document.getElementById("year").textContent = String(new Date().getFullYear());
  window.addEventListener("hashchange", onRoute);
  onRoute();
})();
