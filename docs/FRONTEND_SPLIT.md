# Front end work split

RVU ID Card Detector, Web Technology (CS1309) mini project. Team of four, section GC-C, guide Dr. Kruthika SG.

**Order of difficulty:** Yajat, then Vivin, then Mallikarjuna, then Yaksha. React was given to Vivin because it is the hardest topic that is left after the advanced HTML and CSS. If the team wants to swap a topic, move its row to the other person in the tables below. The Front end map page of the website (react/index.html, route `#/frontend`) uses the same list.

Every row below says where the topic is used in the code (`file:line`) with the file and line.

## Summary

| Level | Person | Topics | Rows |
|---|---|---|---|
| 1 (hardest) | Yajat Vinay Ghule | Advanced HTML and CSS, and the whole back end | 14 |
| 2 (hard) | Vivin Premsagar K | React and ES6 | 8 |
| 3 (medium) | Mallikarjuna | JavaScript, the DOM and Bootstrap | 11 |
| 4 (easiest) | Yaksha M | HTML basics and basic CSS | 10 |

## Syllabus coverage

| Module | What the syllabus asks for | Where it is shown | Person |
|---|---|---|---|
| 1 | HTML syntax, document structure, semantic markup, tables, forms | all pages, about.html (tables), settings.html (forms) | Yaksha, Yajat |
| 2 | CSS syntax, selectors, text, font, background, border | web/style.css | Yaksha |
| 3 | Cascade, links, tables, forms, box model, images, layout, specificity, units | web/style.css, web/gallery.html | Yajat, Yaksha |
| 4 | JavaScript, ES6, DOM, events | web/script.js | Mallikarjuna, Vivin |
| 4 | JSX, components, props, state, hooks, React Router | web-react/src (built into web/react) | Vivin |
| 5 | Bootstrap grid, navbar, cards, forms, modal, carousel | index.html, gallery.html, settings.html | Mallikarjuna |

## Yajat Vinay Ghule: Advanced HTML and CSS, and the whole back end

Level 1 (hardest). These are the topics where one wrong rule breaks the whole layout (cascade, specificity, Flexbox, Grid, responsive images) plus the Python program that does the detection.

| Module | Topic | Where it is used |
|---|---|---|
| Back end | FastAPI routes: live stream and upload | `idcard/server.py:104` |
| Back end | Detection pipeline (YOLO11 pose model) | `idcard/pipeline.py:31` |
| Back end | Tracker, fusion and chest area | `idcard/tracker.py:46` |
| Back end | SQLite history table | `idcard/store.py:22` |
| Module 3 | The cascade and CSS specificity | `web/style.css:206` |
| Module 3 | Box model | `web/style.css:15` |
| Module 3 | CSS units (px, %, rem, em, vh, ch) | `web/style.css:209` |
| Module 3 | CSS Flexbox layout | `web/style.css:162` |
| Module 3 | CSS Grid layout | `web/style.css:180` |
| Module 3 | CSS variables | `web/style.css:7` |
| Module 3 | Responsive design with a media query | `web/style.css:132` |
| Module 3 | Responsive images (srcset and sizes) | `web/gallery.html:102` |
| Module 1 | Forms with validation attributes | `web/settings.html:56` |
| Module 1 | Semantic aside and section | `web/index.html:94` |

**Back end in short:** the browser asks for a URL, FastAPI answers. `/stream` sends camera frames, `/api/upload` takes a photo or video, `/api/settings` saves the form and `/fragments/history` gives the history table. YOLO11 finds people, the tracker numbers them and SQLite keeps the history.

## Vivin Premsagar K: React and ES6

Level 2 (hard). React is the newest idea in the course. It needs components, props, state, hooks and a router to work together.

| Module | Topic | Where it is used |
|---|---|---|
| Module 4 | JSX and functional components | `web-react/src/App.jsx:10` |
| Module 4 | Props | `web-react/src/components/ResultTile.jsx:2` |
| Module 4 | useState hook | `web-react/src/pages/Team.jsx:2` |
| Module 4 | useEffect hook | `web-react/src/pages/Results.jsx:11` |
| Module 4 | React Router (HashRouter, Routes, NavLink) | `web-react/src/App.jsx:15` |
| Module 4 | ES6 arrow function | `web/script.js:27` |
| Module 4 | ES6 destructuring | `web/script.js:31` |
| Module 4 | ES6 spread operator | `web/script.js:149` |

## Mallikarjuna: JavaScript, the DOM and Bootstrap

Level 3 (medium). Plain JavaScript and ready made Bootstrap parts. Each one is easy to try and to show in the browser.

| Module | Topic | Where it is used |
|---|---|---|
| Module 4 | Variables, arrays and objects | `web/script.js:5` |
| Module 4 | JavaScript functions | `web/script.js:18` |
| Module 4 | DOM manipulation | `web/script.js:143` |
| Module 4 | Event handling | `web/script.js:42` |
| Module 4 | JavaScript form validation | `web/script.js:92` |
| Module 5 | Bootstrap grid system | `web/index.html:41` |
| Module 5 | Bootstrap navbar | `web/index.html:13` |
| Module 5 | Bootstrap cards and buttons | `web/gallery.html:74` |
| Module 5 | Bootstrap modal | `web/gallery.html:141` |
| Module 5 | Bootstrap carousel | `web/gallery.html:43` |
| Module 5 | Bootstrap forms | `web/settings.html:50` |

## Yaksha M: HTML basics and basic CSS

Level 4 (easiest). Tags, lists, links, images, tables and simple style rules. These are the first things taught in the course.

| Module | Topic | Where it is used |
|---|---|---|
| Module 1 | Static vs dynamic website | `web/about.html:52` |
| Module 1 | Structure of an HTML document | `web/index.html:1` |
| Module 1 | Semantic tags header, nav, main, footer | `web/index.html:33` |
| Module 1 | Lists | `web/about.html:59` |
| Module 1 | Links | `web/index.html:21` |
| Module 1 | Images | `web/index.html:48` |
| Module 1 | HTML tables | `web/about.html:94` |
| Module 2 | CSS syntax and selectors | `web/style.css:53` |
| Module 2 | Text, font, background and border properties | `web/style.css:37` |
| Module 3 | CSS for links and tables | `web/style.css:139` |

## How to run the React page

The React page is built once and the result is stored in `web/react`, so it works on the Python server, the Node server and GitHub Pages with no extra step. Open `react/index.html` from the menu (the link named React).

To change the React code, edit the files in `web-react/src` and run `npm install` and then `npm run build` inside `web-react`. The three routes are `#/` (test results), `#/team` and `#/frontend`.

## What each part is for

- `web/*.html` and `web/style.css`: the six pages everyone sees.
- `web/script.js`: the small JavaScript file shared by all pages.
- `web-react/src`: the React source (the source, not the built file).
- `web/data/*.json`: the numbers, the team and the front end map that the React page loads with `useEffect`.
- `idcard/`: the Python back end.
