# Semester Study Quests

A single study site for the semester's courses. Choose a course from the home page and open its quiz when one is available. The quizzes run in the browser and save progress in local storage.

## Courses

| Course | Title | Status |
| --- | --- | --- |
| CSM 251 | Digital Electronics — Basic Electronics Midsem 2024 | Live |
| CSM 255 | Opensource Operating Systems — Linux Quest | Live |
| CSM 265 | Ethical and Legal Implications of Computing | Coming soon |
| CSM 273 | Linear Algebra — Linear Algebra Quest | Live |
| CSM 281 | Programming in Java | Coming soon |
| CSM 291 | Systems Design and Analysis | Coming soon |
| CSM 296 | Database Concepts and Technology — Database Quest | Live |
| ENGL 263 | Literature — Poetry Quest | Live |

## Run locally

Open [`index.html`](./index.html) in a browser. No installation, server, or build step is required.

## GitHub Pages

GitHub Pages is available at <https://attastudy7-sudo.github.io/linux-practice/>.

## Add a course quiz

1. Create a folder named for the course code, such as `csm-251/`, and put the quiz page at `csm-251/index.html`.
2. Add the course to the `courses` array in the root [`index.html`](./index.html), setting `available: true`, its path (for example `./csm-251/index.html`), quiz name, progress key if present, and course accent.
3. Load `../assets/theme.js` and `../assets/theme.css` from the quiz page's `<head>`, and set its `--accent`, `--accent-hover`, and `--on-accent` on `<body>`.
4. Add an `All courses` link to the quiz header with `href="../index.html"`.

The menu's progress indicator only reads a quiz's existing local-storage key; it does not modify quiz progress. The shared light/dark preference is saved as `courses.theme`.
