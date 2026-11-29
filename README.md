# Feeling Compass 2.2

A cute, private emotional check-in and journal that runs entirely in your web browser.

**🧭 Try it: https://chillnookstudio.github.io/feeling-compass/**

Made by Olivia · a [Chill Nook Studio](https://github.com/chillnookstudio) project.

You pick your "inner weather," tap what feels true about what happened, how you're reacting, what you're doing, and what you wish could happen, and you can write in your own words if you want (there's a little "Something else?" box under every question for when nothing fits). Feeling Compass then shows the emotions that might be underneath, why they make sense, what you may need, and a question to sit with. You can read it as cards or as a letter to yourself, try a box-breathing exercise, and save entries to a private journal with a mood history strip.

- **No accounts, no servers, no tracking.** Saved entries stay in your browser on your device. Visits are counted anonymously (see Visit counter).
- **Free to host.** It's plain HTML, CSS, and JavaScript, so it runs on GitHub Pages at no cost.
- **Not a diagnosis.** It uses simple, honest scoring: each option you tap adds points to a few emotions, and everyday words or phrases typed in a "Something else?" box (like "tired," "lowkey sad," or "burnt out") add a point too. The top feelings from your own words always show up, marked "from your words." It is not AI.

---

## What's in this folder

`LICENSE`: all rights reserved (added 2026-11-28; see Copyright).

| File | What it is |
|---|---|
| `index.html` | The page itself (header, footer, and a spot where each screen is drawn) |
| `css/styles.css` | All colors, fonts, and layout. Colors are at the top. |
| `js/data.js` | **All the words**: questions, options, emotions, safety resources |
| `js/app.js` | How the app works (you usually don't need to touch this) |
| `favicon.svg` | The little compass icon in the browser tab |
| `README.md` | This guide |

---

## Preview it on your computer

1. Open the `v2` folder.
2. Double-click `index.html`. It opens in your browser.
3. That's it. No installing anything.

> Tip: if something looks broken after you edit, press **Cmd+Shift+R** on Mac or **Ctrl+Shift+R** on Windows to reload without the old copy the browser saved.

---

## How to edit the content

Open `js/data.js` in any text editor (TextEdit in plain-text mode, Notepad, or VS Code, which is free). The file is split into numbered sections:

1. **WEATHER**: the five "inner weather" choices.
2. **Q1 – Q4**: the checkbox options for each question. The order is on purpose: happy, in-between, body, and hard options are mixed together, each list starts with a good feeling, and there are never more than 2 hard options in a row. Keep that mix if you add options (there are no "Added in" markers anymore, since the lists are mixed).
3. **EMOTION_MAP**: which emotions each option points to. Every option in Q1–Q4 needs a matching line here, spelled **exactly** the same.
4. **KEYWORDS**: about 300 everyday words and short phrases (including slang like "lowkey sad," "burnt out," "salty," or "ghosted") that count when someone types in a "Something else?" box, and the emotion each one points to. The big journal box is **not** scored with these. How they work:
   - Capital letters and apostrophes don't matter (`"cant sleep"` also matches "Can't sleep").
   - Phrases are checked before single words, and words used by a phrase don't count twice ("burnt out" is one match).
   - Add `*` to the end of a word to match the start of it (`"excit*"` matches excited and exciting).
   - Each box adds at most 3 points. A word or phrase is skipped if "not," "don't," "never," etc. comes in the 2 words before it.
   - The top 1–2 feelings from someone's own words are always shown in their results, with a small "from your words" tag. If nothing in a box matches, the results show a gentle note under it.
   - **To add one:** copy any line like `"tired": "rundown",`, change the word or phrase on the left (lowercase), and change the emotion on the right to one of the keys in PROFILES (like `"joy"`, `"calm"`, `"anxiety"`). Keep the comma after it.
   - **Watch for double meanings.** "Dead," "dying," and "kill" are left out on purpose because teens often use them for laughing ("I'm dead 😂"). Never add self-harm words here; those only go in SAFETY.
5. **PROFILES**: the writing for each emotion: `label`, `accent` (a color), `description`, `deeper`, `need`, `question`. The v2.1 ones (Happiness, Calm, Connection, Playfulness, Run-down, Boredom) are at the bottom.
6. **QUESTIONS**: the title, hint, and color theme for each question screen.
7. **WEATHER_WEIGHTS**: how much the weather nudges the results.
8. **SAFETY**: the crisis resources, plus the words that send someone **straight to the Need help page** (they can still open their reflection from there, and it shows the support card first). A second list, `gentlePhrases`, catches words that are often jokes but could be serious ("I'm dead", "dying", "I give up", "I hate my life"): those still show the reflection, with a soft "You don't have to carry this alone" banner and a Need help button on top. All of these words are checked in the journal box **and** in every "Something else?" box.

**Rules so nothing breaks:**
- Keep every quote `"`, comma `,`, and bracket `[ ] { }` where it is.
- To use an apostrophe inside text, use the same kind as the rest of the file (`'`).
- If you add an option to Q1–Q4, add the same text to EMOTION_MAP.
- If you add a keyword, use lowercase words with single spaces between them, and point it to an emotion that exists in PROFILES.
- If you add a new emotion, copy a whole profile block in PROFILES, rename it, and fill in all six fields.
- After any edit, open `index.html` and do a full test check-in.

To change colors, edit the `:root` block at the top of `css/styles.css` (light mode) and the two dark-mode blocks right below it.

---

## How it's published

Feeling Compass is hosted free on **GitHub Pages** from this repository (branch `main`, root folder). It went live on **November 28, 2026** and moved into the **Chill Nook Studio** organization the same day. It's now at:

**https://chillnookstudio.github.io/feeling-compass/**

There's no custom domain, and none is needed.

### Updating the site
- **The easy way:** ask Claude in any chat on this Mac to make the change. It edits the files, checks them, asks you, then pushes them to GitHub with the `gh` tool (at `~/.local/bin/gh`, already logged in).
- **By hand:** in this repository, open the right folder (for example `js`), click **Add file → Upload files**, drag in the changed file, and click **Commit changes**.
- Either way, the live site updates in a minute or two. If you don't see the change, hard-refresh with Cmd/Ctrl+Shift+R.

---

## Launch checklist

- [x] About story written and credited to Olivia
- [x] Crisis resources checked (988, Crisis Text Line: text HOME to 741741, findahelpline.com)
- [x] Full check-in, safety card, and journal tested (in Chrome on a computer)
- [x] Published on GitHub Pages
- [ ] **Test on your phone:** do a full check-in at the live link, in light and dark mode
- [ ] Re-check the crisis resources every few months
- [ ] Keep personal info off the site: no phone number, address, school name, or private stories about other people. This repository is public. Visitors' journal entries are never uploaded; they only live in each visitor's own browser.

### Ideas for later
- A cuter, more playful makeover of the wording and look
- A link to Olivia's other site, exhale
- A preview image for when the link is shared
- Ask friends what they would type in a "Something else?" box, and add those everyday words to KEYWORDS (visitors' typing is never sent anywhere, so this has to be asked in person)

---

## Copyright
© 2026 Olivia · Chill Nook Studio. **All rights reserved.** See `LICENSE`.
- Every page footer shows the © line, linked to the studio homepage.
- The student chose this on purpose: no "ask to reuse" note and no open license. Don't add either unless they ask.

## Visit counter (GoatCounter)
- Anonymous visit counts, with no cookies and no personal data. Dashboard: https://chillnookstudio.goatcounter.com (one counter for the homepage, Feeling Compass and Piano Coach; exhale has its own).
- Files: `js/count.js` (GoatCounter's script, self-hosted, ISC license) and `js/count-setup.js` (our settings: it counts ONLY the page name from a fixed list (home, check-in, results, journal, about, privacy, help; anything else becomes "other"), and counts again on each #/ page change. Added 2026-11-28; the privacy page explains it to visitors).
- The security lock (CSP) allows only `https://chillnookstudio.goatcounter.com` for this.
- To stop counting your own visits on a device, open the site with `#toggle-goatcounter` at the end of the address. Do it again to undo.
- Counting is switched off automatically on your own computer (localhost).

## Privacy in one paragraph

Feeling Compass has no accounts, no servers, and no tracking. Visits are counted anonymously with GoatCounter (page names only, like "#/journal"; never anything a visitor picks or types). Anything a visitor saves stays in their own browser's local storage on their own device. Clearing browser data deletes it, and anyone using the same browser could see it. The only outside service is Google Fonts, which loads the fonts, so Google can see the visitor's IP address. Nothing a visitor types is ever sent anywhere.

## Important

Feeling Compass is a reflection tool, not therapy, and not a substitute for professional care. If you or someone you know is struggling: in the US, call or text **988**, or text **HOME** to **741741**. Outside the US, visit **findahelpline.com**. If someone is in immediate danger, call local emergency services.

## Google search
Feeling Compass is listed in the studio-wide `sitemap.xml`, and covered by the `robots.txt`, in the Chill Nook homepage repo (`chillnook-home/`). Google only reads those files at the top of `chillnookstudio.github.io`, so this folder doesn't need its own. One Search Console property for `https://chillnookstudio.github.io/` covers this site. (Added 2026-11-28.)
