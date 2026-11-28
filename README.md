# Feeling Compass 2.0

A gentle, private emotional check-in and journal that runs entirely in your web browser.

You pick your "inner weather," tap what feels true about what happened, how you're reacting, what you're doing, and what you wish could happen, and you can write in your own words if you want. Feeling Compass then shows the emotions that might be underneath, why they make sense, what you may need, and a question to sit with. You can read it as cards or as a letter to yourself, try a box-breathing exercise, and save entries to a private journal with a mood history strip.

- **No accounts, no servers, no tracking.** Saved entries stay in your browser on your device.
- **Free to host.** It's plain HTML, CSS, and JavaScript, so it runs on GitHub Pages at no cost.
- **Not a diagnosis.** It uses simple, honest scoring: each option you tap adds points to a few emotions. It is not AI.

---

## What's in this folder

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
2. **Q1 – Q4**: the checkbox options for each question. New v2 options are marked `Added in v2`.
3. **EMOTION_MAP**: which emotions each option points to. Every option in Q1–Q4 needs a matching line here, spelled **exactly** the same.
4. **PROFILES**: the writing for each emotion: `label`, `accent` (a color), `description`, `deeper`, `need`, `question`.
5. **QUESTIONS**: the title, hint, and color theme for each question screen.
6. **WEATHER_WEIGHTS**: how much the weather nudges the results.
7. **SAFETY**: the crisis resources, plus the words that make the support card appear.

**Rules so nothing breaks:**
- Keep every quote `"`, comma `,`, and bracket `[ ] { }` where it is.
- To use an apostrophe inside text, use the same kind as the rest of the file (`'`).
- If you add an option to Q1–Q4, add the same text to EMOTION_MAP.
- If you add a new emotion, copy a whole profile block in PROFILES, rename it, and fill in all six fields.
- After any edit, open `index.html` and do a full test check-in.

To change colors, edit the `:root` block at the top of `css/styles.css` (light mode) and the two dark-mode blocks right below it.

---

## Publish it free on GitHub Pages (using only the website)

You don't need to install anything or use the command line.

### 1. Make a GitHub account
- Go to **https://github.com** and click **Sign up**.
- Note: **you must be at least 13 years old** to have a GitHub account (that's GitHub's rule).
- Choose your username carefully. It becomes part of your site address. Avoid using your full real name if you want to stay more private.

### 2. Create a new repository
- After signing in, click the **+** in the top-right corner, then **New repository**.
- **Repository name:** `feeling-compass`
- Choose **Public**. Free GitHub Pages needs a public repository.
- Leave the other options as they are, then click **Create repository**.

### 3. Upload the files
- On your new repository's page, click the link **uploading an existing file**. You can also click **Add file → Upload files**.
- Open the `v2` folder on your computer and select **everything inside it**: `index.html`, `favicon.svg`, `README.md`, and the `css` and `js` folders.
- Drag them all into the upload box in your browser.
  - Upload the **contents** of `v2`, not the `v2` folder itself. `index.html` must sit at the top level of the repository, not inside a folder.
  - Make sure the `css` and `js` folders came through. After uploading you should see `css/styles.css`, `js/data.js` and `js/app.js` in the repository. If the folders are missing, drag the folders in again. Chrome and Edge handle dragging folders best.
- Scroll down and click **Commit changes**.

### 4. Turn on GitHub Pages
- In your repository, click **Settings** (top tab).
- In the left sidebar, click **Pages**.
- Under **Build and deployment → Source**, choose **Deploy from a branch**.
- Under **Branch**, choose **main** and **/ (root)**, then click **Save**.

### 5. Wait a minute, then visit your site
- After about 1–2 minutes, refresh the Pages settings screen. It will show your link.
- Your site will be at: **https://USERNAME.github.io/feeling-compass/** (replace `USERNAME` with your GitHub username).
- If you see a 404 page, wait another minute and refresh. Also check that `index.html` is at the top level of the repo.

### Updating your site later
- Edit the file on your computer and test it by double-clicking `index.html`.
- In your repository, go into the right folder (for example click `js`), then click **Add file → Upload files** and drag in the changed file. It replaces the old one with the same name.
- Click **Commit changes**. The live site updates in a minute or two. If you don't see the change, hard-refresh with Cmd/Ctrl+Shift+R.

---

## Before you publish: checklist

- [ ] Open the **About** page and replace **`[Write your story here — why you made this]`** with your own words.
- [ ] Replace **`[your name]`** in the About credits. A first name or nickname is fine. You don't have to use your full name.
- [ ] Double-check the crisis resources in `js/data.js` (section 7). Make sure 988 and Crisis Text Line (text HOME to 741741) are still correct, and that findahelpline.com still works.
- [ ] Do a full check-in yourself: pick a weather, choose options, write something, and look at the results, letter view, breathing exercise, Save, Copy, and Download.
- [ ] Test the safety card: choose "Like I want to disappear" and confirm the support card appears at the top of the results.
- [ ] Open My Journal: check the mood strip, expand an entry, try Delete and Export.
- [ ] **Test on your phone** (open your GitHub Pages link). Check light and dark mode.
- [ ] **Don't put personal info** in the site: no phone number, address, school name, or private stories about other people.
- [ ] Remember that the GitHub repository is public. Anyone can see the code and files you upload. Your saved journal entries are not uploaded. They only live in each visitor's own browser.

---

## Privacy in one paragraph

Feeling Compass has no accounts, no servers, and no tracking. Anything a visitor saves stays in their own browser's local storage on their own device. Clearing browser data deletes it, and anyone using the same browser could see it. The only outside service is Google Fonts, which loads the fonts, so Google can see the visitor's IP address. Nothing a visitor types is ever sent anywhere.

## Important

Feeling Compass is a reflection tool, not therapy, and not a substitute for professional care. If you or someone you know is struggling: in the US, call or text **988**, or text **HOME** to **741741**. Outside the US, visit **findahelpline.com**. If someone is in immediate danger, call local emergency services.
