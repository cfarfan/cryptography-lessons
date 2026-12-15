# Cryptography in animated lessons

Practical cryptography for developers (hashes, MACs, password storage, key exchange, ciphers, RSA, elliptic curves,
signatures, TLS and post-quantum), one animated lesson each, with the classic ways it goes wrong. A lesson is a
diagram you step through: keys and messages travel between boxes, attackers listen and tamper, and a short quiz closes it.

Live at https://cfarfan.github.io/cryptography-lessons/, listed on the hub at https://cfarfan.github.io/. The engine
is the one behind [fde-roadmap-lessons](https://github.com/cfarfan/fde-roadmap-lessons),
[blind75-lessons](https://github.com/cfarfan/blind75-lessons) and
[system-design-lessons](https://github.com/cfarfan/system-design-lessons).

| Course | Folder | Based on |
|---|---|---|
| Cryptography | `courses/crypto/` | chapters of [Practical Cryptography for Developers](https://github.com/nakov/Practical-Cryptography-for-Developers-Book) (MIT), regrouped into 13 steps |

## Run it

Open `index.html` in a browser. There is no build step and no server, and it works offline
(only the "Go deeper" and reading-list links go online). `index.html?course=<id>` opens a given course;
without it the first course in `courses/index.js` opens.

```sh
xdg-open index.html            # or: python3 -m http.server and visit http://localhost:8000
```

- **Home:** the course home: its steps and your progress; the "All courses" link goes to the hub.
- **Sidebar:** the course's steps; the current step expands to its lessons. `/` searches.
- **Lesson:** `←` / `→` or Back / Next; the ↻ button replays the animation; the bars jump to a step.
- **Step pages:** the full reading list for that step, with checkboxes to track what you've read.
- **Themes:** `Alt+T` cycles light, dark, citrus, bubblegum, synthwave, volt and 8-bit (`Alt+Shift+T` goes back).
- **Progress** is saved in the browser's localStorage, per course. Theme and language are shared by all courses.

## Layout

```
index.html, app.js, styles.css   the engine (vanilla JS, SVG diagrams, hash routing)
layout.js                        node text layout, shared by the app and the validator
themes.css                       color themes
assets/pixel-font.css            "Field Pixel", the 8-bit theme's font, embedded (built by scripts/make_pixel_font.py)
icons.js                         the icon set and the rules that pick an icon for each node
i18n/core.js                     picks the course and language, loads the course, overlays translations
i18n/ui.js                       interface strings shared by every course
courses/index.js                 the site name and the list of courses
courses/<id>/course.js           course settings: number of lesson files, translations, landing picture, step icons
courses/<id>/ui.js               the course's own text: tab title, sidebar subtitle, landing copy
courses/<id>/roadmap.js          steps, phases, intros and reading lists
courses/<id>/lessons/stepNN.js   lessons for step NN (schema in CONTENT.md)
courses/<id>/i18n/<lang>/        translated roadmap and lessons
scripts/validate.js              check lesson files (references, bounds, overlaps, quiz answers), every course
scripts/i18n.js                  print English source for translators; check translations
scripts/shot.sh                  headless-Chrome screenshot of any route, prints console errors
scripts/shots.mjs                many screenshots (every step of given lessons) with one headless Chrome
```

## Adding or editing lessons

See [CONTENT.md](CONTENT.md) for the lesson schema, the style guide and how to add a course, then:

```sh
node scripts/validate.js                       # every course; or: node scripts/validate.js crypto
node scripts/shots.mjs /tmp/shots hash-fingerprint --course=crypto   # every step of a lesson, one browser
```

## Credits

The step topics and reading lists are adapted from
[Practical Cryptography for Developers](https://github.com/nakov/Practical-Cryptography-for-Developers-Book)
by Svetlin Nakov (https://cryptobook.nakov.com), MIT License, Copyright (c) 2018 Svetlin Nakov. Changed: the chapters
were regrouped into 13 steps, the step titles and intros were rewritten, and a few topics the book does not cover were
added. The lesson text and diagrams in `courses/crypto/lessons/` are original to this repository. This site is not
affiliated with or endorsed by the book's author. See [NOTICE](NOTICE) for the full license text.
