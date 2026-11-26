# FinQuest: SEBI booklets, chapter by chapter

A static web app (no build step, no server). Learn a chapter, check your understanding, take the quiz, get a star rating, unlock the next chapter.

Order: **Financial Education Booklet** (18 chapters) then **Securities Market Booklet** (13 chapters).

## Host on GitHub Pages
1. Create a **public** repository on github.com (e.g. `finquest`). Free GitHub Pages needs a public repo.
2. Upload everything in this folder (keep the `icons/` folder) to the repo root.
3. Repo **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**.
4. After ~1 minute your app is at `https://YOUR-USERNAME.github.io/finquest/`.

## Add to iPhone
1. Open that URL in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open it from the home-screen icon. It runs full screen and works offline after the first load.

Progress is saved on the device you use (localStorage). Start in the home-screen app: Safari and the home-screen app keep separate storage.

## Update later
Edit the files, commit, and bump `VERSION` in `sw.js` (e.g. `finquest-v2`) so phones pick up the new version.
