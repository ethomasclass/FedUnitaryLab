# The Centralization Dial

A 25-minute digital simulation lab for **AP Human Geography Topic 4.7: Unitary vs. Federal States**.

Each student is assigned a real country (France, Japan, Germany, India, Nigeria, Belgium, Spain, or Indonesia), reads a short dossier on its size, makeup, history, and regional tensions, then handles six crises by turning a 5-position **Centralization Dial**:

| Dial | Meaning |
|---|---|
| 1 | National decree: the capital decides, every region does the same thing |
| 2 | National rules, regional enforcement |
| 3 | National framework, regional choices |
| 4 | Regional lead, national support |
| 5 | Every region on its own |

For every decision students must **cite a fact from their dossier** as evidence. Each choice moves two meters: **National Unity** (do regions feel heard?) and **Effectiveness** (is the response fast and coordinated?). After each crisis, students see a "real-world check" describing what their country actually does.

At the end, students see their average dial setting on a unitary-to-federal spectrum, get the reveal of their country's real system alongside all eight lab countries, answer three multiple-choice questions plus a short explanation, and save a certificate as a PDF.

## Pacing (25 min)

| Time | Step |
|---|---|
| 2 min | Enter name, get assigned a country |
| 3 min | Read the dossier |
| ~14 min | Six crises: pandemic, school language, remote disaster, border invasion, resource revenue, regional criminal laws |
| ~6 min | Results, reveal, check questions, certificate |

## Files

- `index.html`, `app.js`, `styles.css`: the student lab
- `data.js`: **all content** (countries, facts, best-fit ranges, real-world notes, crisis cards, check questions). Edit here.
- `teacher.html`: answer key with best-fit ranges, per-country assignment links, and check-question answers

## Running it

No build step. Turn on **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root) and share the link. Progress saves in the student's browser, so a refresh does not lose work.

- Assign a country: `index.html?country=nigeria`
- Clear saved progress on a device: `index.html?reset=1`

## Connection to the 4.7 COVID scenarios

Several fictional countries in the existing COVID scenarios activity are real ones in this lab: West Aeroland = France, Caraway = Nigeria, Zamunda = Germany. The real-world notes point this out.

## Art

The images in `assets/` (title background, six crisis scenes, eight country banners) were generated in Google Flow and converted to WebP (about 1.6 MB total). To swap one, replace the file with the same name, for example `assets/pandemic.webp` or `assets/france.webp`.
