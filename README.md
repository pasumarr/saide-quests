# Sai Pasumarthi — Personal Website

A handcrafted, zero-framework personal website showcasing who I am as a first-year **Math/BBA double degree** student at the **University of Waterloo & Wilfrid Laurier University**—built with plain HTML, CSS, and vanilla JavaScript.

> *"Let's see how this works out."*

## What's Inside

- **`SAI-01 // PORTABLE` (Hero Showcase):** An interactive 3D-tilting handheld console right next to the hero title with two switchable screens:
  - **3D Earth Globe:** Real Natural Earth coastlines rendered offline onto a sunlit 3D orthographic sphere with drifting clouds, animated flight arcs, and 14 latitude/longitude pins across Canada, the USA, Mexico, and India. Drag to spin, hover pins for coordinates, or use the D-Pad to fly between regions.
  - **Project Cartridges:** Press **`A` (`MODE`)** to flip to an interactive preview of all 4 projects, use the D-Pad to cycle, and press **`B`** to fly home or open project notes.
- **Part 01 — The Resume (`Academic & Technical Profile`):**
  - **01 — About:** Background, headshot profile card, philosophy, Starbucks Iced Caramel Latte daily fuel, and a clickable greeting switcher.
  - **02 — Skills & Toolkit:** Core languages, AI/ML & math foundations, web/graphics/tools, and business & communication skills.
  - **03 — Projects:** Cards + modal breakdowns for **ISai Bhajan Studio (BhajamISai)**, **Pokémon Match Predictor**, **StudyHub** *(Coming Up)*, and **Some Godot Game** *(Coming Up)*.
- **Part 02 — Beyond the Resume (`Interests, Habits & Travel`):**
  - **04 — Worlds:** The games, anime, and stories I love—Zelda, Persona 5, Smash Bros (interactive Joker / Pikachu switcher), One Piece, Frieren, Avatar, and accents/languages.
  - **05 — Off the Clock:** Favorite foods (Pani Puri at #1, Starbucks Iced Caramel Latte at #2) plus an interactive top-down animated swimming pool lane with a live lap counter.
  - **06 — Places I've Been:** 14 destinations (including **Pin 00 Waterloo**) with region filters (`All`, `Canada`, `USA`, `India`, `Mexico`).
- **07 — Contact & Extras:** Direct **Email** (`sathyasaipasumarthi@gmail.com` with one-click copy), LinkedIn, GitHub (`pasumarr`), Instagram (`@pasumar.sai`), **9 theme combinations** (`Dark / Beige / Light` × `Hyrule / Phantom / Volt`), and an opt-in **Play Mode** toggle in the header (clean recruiter-ready view by default; toggle `Play` to unleash roaming **Pikachu**, **Aang**, and the companion dock with Charmander, Squirtle, Bulbasaur, and Aang).

## Project Structure

```text
personal-website/
├── index.html          Page structure, copy, console markup & inline SVG art
├── styles.css          Theme variables, layout, responsive design & keyframe animations
├── world-land.js       Simplified Natural Earth 110m land polygons (offline, ~66 KB)
├── script.js           3D Earth renderer, console controls, roaming loop & Easter eggs
├── assets/portrait.jpg Personal headshot in 01 — About
└── assets/places/      Destination photos (14 .jpg images)
```

## Tech Stack

- **Plain HTML5, CSS3 & Vanilla JavaScript** — no build step, no frameworks, zero runtime dependencies.
- **HTML5 Canvas 2D** — real-time orthographic Earth projection from `world-land.js`.
- **Google Fonts** — Space Grotesk, Instrument Serif, and JetBrains Mono.
- **Browser APIs** — `localStorage`, `IntersectionObserver`, `requestAnimationFrame`, View Transitions, and native `<dialog>`.

## Run Locally

```bash
python3 -m http.server 8090
```

Then open `http://localhost:8090/`.

## Credits

- Starter destination photographs in `assets/places/` are Creative Commons / public domain images from Wikimedia Commons (swappable with personal travel photos using the same filenames).
- Coastline geometry in `world-land.js` is derived from public-domain [Natural Earth](https://www.naturalearthdata.com/) 110m land vectors.
