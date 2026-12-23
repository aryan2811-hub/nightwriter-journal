# Nightwriter — Old School Journal App

**Live demo:** https://aryan2811-hub.github.io/nightwriter-journal/

A WWII-inspired typewriter journal. You sit at a vintage records-office desk,
click the typewriter, type your entry on aged paper stamped **SECRET**, then
click × — the page gets a red **FILED** stamp and lands on the archive pile.
Click the pile any time to reopen, search, download or destroy old records.

**Total cost: ₹0.** No backend, no database, no API keys, no paid hosting.
Entries are saved in the browser with `localStorage`, and the app is deployed
on a free static host (Vercel / Netlify / GitHub Pages).

## Features

- Vintage desk scene built purely with CSS — typewriter with round keys,
  green banker's lamp, war map, rotary phone, coffee mug, paper stacks
- Typewriter writing page: aged paper, `DEPARTMENT OF RECORDS`,
  Room 14 Lower Basement, auto File No. (0001, 0002, …), today's date,
  red SECRET stamp
- Real typewriter feel: key-clack sound on every key, carriage bell on
  Enter, stamp thunk when filing (Web Audio API, no audio files, mutable)
- Filing animation: page is stamped FILED and flies onto the archive pile
- Draft auto-save — close the tab mid-entry and your draft is still there
- Archive: search records, reopen them read-only, download any record as
  `.txt`, or destroy it
- Fully responsive (phone + desktop)

## Tech stack (and why)

| Layer | Choice | Why |
|---|---|---|
| UI | React 18 + Vite | Fast dev server, tiny production build, skills already on my resume |
| Styling | Plain CSS | The whole desk/typewriter/paper look is CSS shapes, gradients and shadows — no images to host |
| Storage | `localStorage` | A personal journal needs no server; free forever, works offline |
| Sound | Web Audio API | Generated clacks/bell/stamp — zero audio files, zero cost |
| Hosting | Vercel / Netlify free tier | Static site, free HTTPS, auto-deploy from GitHub |

## Run it on your computer (from zero)

You need [Node.js](https://nodejs.org) (LTS version, free) installed once.

```bash
# 1. Go into the project folder
cd nightwriter-journal

# 2. Install dependencies (one time)
npm install

# 3. Start the dev server
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Edit any file in
`src/` and the page updates instantly.

## Build for production

```bash
npm run build     # creates the dist/ folder
npm run preview   # test the production build locally
```

## Deploy free — Option A: Vercel (recommended, ~2 minutes)

1. Push this project to a free GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Nightwriter journal app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/nightwriter-journal.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → sign up free with GitHub.
3. **Add New → Project** → import `nightwriter-journal`.
4. Vercel auto-detects Vite (build: `npm run build`, output: `dist`).
   Click **Deploy**.
5. You get a free live URL like `nightwriter-journal.vercel.app` with HTTPS.
   Every future `git push` redeploys automatically.

## Deploy free — Option B: Netlify

1. Push to GitHub as above.
2. [netlify.com](https://netlify.com) → **Add new site → Import an existing
   project** → pick the repo. The included `netlify.toml` already sets the
   build command and publish folder.
3. Deploy → free URL like `nightwriter-journal.netlify.app`.

## Deploy free — Option C: no GitHub at all

Run `npm run build`, then drag the `dist` folder onto
[app.netlify.com/drop](https://app.netlify.com/drop). Live in seconds.

## Project structure

```
nightwriter-journal/
├── index.html              # entry page
├── package.json            # scripts + dependencies
├── vite.config.js
├── vercel.json             # SPA rewrite for Vercel
├── netlify.toml            # build settings for Netlify
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # view state: desk / write / archive / read
    ├── styles.css          # the entire vintage look
    ├── components/
    │   ├── Desk.jsx        # desk scene + CSS typewriter
    │   ├── WritingPage.jsx # aged paper, SECRET stamp, typing
    │   └── Archive.jsx     # record pile, search, download, delete
    └── lib/
        ├── storage.js      # localStorage read/write, file numbers, dates
        └── sound.js        # Web Audio typewriter sounds
```

## How it works (explain this in an interview)

> "Nightwriter is a React single-page app. `App.jsx` holds one `view` state —
> desk, write, archive or read — and renders the matching component, so there
> is no router and no page reload. Entries live in React state and a
> `useEffect` syncs them to `localStorage`, which acts as my database, so the
> project needs no backend and deploys free as a static site on Vercel. The
> desk, typewriter and aged paper are pure CSS. Sounds are generated with the
> Web Audio API instead of audio files. When you file a record, I play a
> stamp animation, then add the entry with an auto-incremented file number
> and today's date to the archive."

Likely follow-ups:

- **Why no backend?** A personal journal is single-user; localStorage is
  enough and keeps cost zero. To sync across devices I would add a free
  Supabase/Firebase backend with auth — the storage layer is already isolated
  in `src/lib/storage.js`, so only that file would change.
- **How does auto-save work?** Every keystroke updates state; a `useEffect`
  writes the draft to localStorage, so a refresh never loses text.
- **How is the sound made?** A short filtered noise burst for the clack, a
  sine tone for the bell, a low sine drop for the stamp — all Web Audio.
- **Deployment?** `npm run build` outputs static files in `dist/`; Vercel
  serves them free with HTTPS and redeploys on every Git push.

## Roadmap (free upgrades later)

- Login + cloud sync with Supabase free tier (entries on every device)
- Export the whole archive as one PDF
- Themes: 1940s records office / noir detective / pirate logbook
- Daily writing streak on the desk calendar
