# Tigo Island — KG2 English, Bangla & Math Adventure

Prototype static website for Bangladeshi English-medium **KG2** children (age ~5–6).

Mascot: **Tigo**, a friendly Royal Bengal tiger cub.

## Subjects (prototype)
- **Phonics Forest (English)** — letter sounds, CVC blending, sight words, digraphs (sh/ch/th/ck/ng), rhyming
- **Bangla River (বাংলা)** — স্বরবর্ণ, ব্যঞ্জনবর্ণ, ছবি ও শব্দ, বাংলা সংখ্যা ১–২০
- **Number Mountain (Math)** — counting, before/after/between to 50, addition/subtraction within 20, shapes & patterns

## Features
- Today's Mission (mixed games), Treasure Hunt self-test (8 questions)
- Stars, choice stickers, sticker album, growing garden — no streaks, leaderboards, timers, ads or purchases
- Gentle failure: hint, remove a wrong choice, then "let's do it together"
- Parent area (simple gate) with Secure / Practising / Needs help per skill, export/reset progress
- Progress saved only on the device (localStorage). No account, no tracking.
- Offline-capable PWA shell (service worker) after first load.

## Prototype limits
- Voice uses the device speech voice; final version needs recorded teacher voice, especially phonics and Bangla.
- Pictures are emoji in the prototype; final version should use consistent SVG illustrations.

## Run locally
Open `index.html`, or serve the folder: `python3 -m http.server`

## Host on GitHub Pages
Put these files at the root of a public repository, then Settings → Pages → Deploy from branch `main` / `(root)`.
