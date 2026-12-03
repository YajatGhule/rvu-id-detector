# Front end work split

RVU ID Card Detector, Web Technology (CS1309) mini project. Team of four, section GC-C, guide Dr. Kruthika SG.

**Order of difficulty:** Yajat, then Vivin, then Mallikarjuna, then Yaksha. React was given to Vivin because it is the hardest topic that is left after the advanced HTML and CSS. If the team wants to swap a topic, move its row to the other person in the tables below. The Front end map page of the website (react/index.html, route `#/frontend`) and the slides use the same list.

Every row below says where the topic is used in the code (`file:line`) and gives two short sentences to say in the viva.

## Summary

| Level | Person | Topics | Rows | Slides |
|---|---|---|---|---|
| 1 (hardest) | Yajat Vinay Ghule | Advanced HTML and CSS, and the whole back end | 14 | 1-10 |
| 2 (hard) | Vivin Premsagar K | React and ES6 | 8 | 19-25 |
| 3 (medium) | Mallikarjuna | JavaScript, the DOM and Bootstrap | 11 | 14-18 |
| 4 (easiest) | Yaksha M | HTML basics and basic CSS | 11 | 11-13 |

## Speaking order and slide allocation

The 25 slides are presented in four blocks: Yajat opens, Yaksha has the middle, then Mallikarjuna, then Vivin closes. The same numbers are on slide 24 of both decks and in the Who Did What PDF.

| Slides | Presenter | Content |
|---|---|---|
| 1-10 | Yajat | Title, agenda, abstract, existing system, proposed system, methodology, team split, CSS layout, responsive design and forms, back end |
| 11-13 | Yaksha | HTML elements, CSS basics, Figma |
| 14-18 | Mallikarjuna | JavaScript and the DOM, Bootstrap, outcome, screenshots 1 and 2 |
| 19-25 | Vivin | ES6, React, React Router, results, conclusion, who did what, references |

## Syllabus coverage

| Module | What the syllabus asks for | Where it is shown | Person |
|---|---|---|---|
| 1 | HTML syntax, document structure, semantic markup, tables, forms | all pages, about.html (tables), settings.html (forms) | Yaksha, Yajat |
| 2 | CSS syntax, selectors, text, font, background, border | web/style.css | Yaksha |
| 3 | Cascade, links, tables, forms, box model, images, layout, specificity, units | web/style.css, web/gallery.html | Yajat, Yaksha |
| 4 | JavaScript, ES6, DOM, events | web/script.js | Mallikarjuna, Vivin |
| 4 | JSX, components, props, state, hooks, React Router | web-react/src (built into web/react) | Vivin |
| 5 | Bootstrap grid, navbar, cards, forms, modal, carousel | index.html, gallery.html, settings.html | Mallikarjuna |
| 5 | Figma overview | this document (design only, no code) | Yaksha |

## Yajat Vinay Ghule: Advanced HTML and CSS, and the whole back end

Level 1 (hardest). These are the topics where one wrong rule breaks the whole layout (cascade, specificity, Flexbox, Grid, responsive images) plus the Python program that does the detection.

| Module | Topic | Where it is used | What to say in the viva |
|---|---|---|---|
| Back end | FastAPI routes: live stream and upload | `idcard/server.py:104` | The browser asks a URL and Python answers. /stream sends camera frames, /api/upload takes a file. |
| Back end | Detection pipeline (YOLO11 pose model) | `idcard/pipeline.py:31` | Finds every person in a frame, then hands each one to the tracker and the colour check. |
| Back end | Tracker, fusion and chest area | `idcard/tracker.py:46` | Gives each person a number and smooths the answer over a few frames. |
| Back end | SQLite history table | `idcard/store.py:22` | Saves a row and a photo path when a student has no card for a few seconds. |
| Module 3 | The cascade and CSS specificity | `web/style.css:206` | When two rules clash, the more specific selector wins. Same score: the later rule wins. |
| Module 3 | Box model | `web/style.css:15` | Every box is content, padding, border and margin. border-box keeps the width we set. |
| Module 3 | CSS units (px, %, rem, em, vh, ch) | `web/style.css:209` | Fixed units (px) do not scale. Relative units (rem, em, %, vh) follow the screen or the font. |
| Module 3 | CSS Flexbox layout | `web/style.css:162` | Flexbox lines items up in a row and wraps them onto the next line on a small screen. |
| Module 3 | CSS Grid layout | `web/style.css:180` | Grid makes equal columns. auto-fit and minmax add columns when there is room. |
| Module 3 | CSS variables | `web/style.css:7` | The blue colour is written once as --rvu-blue and used in many rules with var(). |
| Module 3 | Responsive design with a media query | `web/style.css:132` | Below 700px wide the title gets smaller. The same page fits laptop and phone. |
| Module 3 | Responsive images (srcset and sizes) | `web/gallery.html:102` | The browser picks the small picture on a phone and the big one on a laptop. |
| Module 1 | Forms with validation attributes | `web/settings.html:56` | type, min, max, step and required are checked by the browser before the form is sent. |
| Module 1 | Semantic aside and section | `web/index.html:94` | aside holds extra information beside the main content. section groups one topic. |

**Back end in short:** the browser asks for a URL, FastAPI answers. `/stream` sends camera frames, `/api/upload` takes a photo or video, `/api/settings` saves the form and `/fragments/history` gives the history table. YOLO11 finds people, the tracker numbers them and SQLite keeps the history.

## Vivin Premsagar K: React and ES6

Level 2 (hard). React is the newest idea in the course. It needs components, props, state, hooks and a router to work together.

| Module | Topic | Where it is used | What to say in the viva |
|---|---|---|---|
| Module 4 | JSX and functional components | `web-react/src/App.jsx:10` | A component is a function that returns JSX, which looks like HTML inside JavaScript. |
| Module 4 | Props | `web-react/src/components/ResultTile.jsx:2` | Props are the inputs of a component. The tile only shows what it is given. |
| Module 4 | useState hook | `web-react/src/pages/Team.jsx:2` | State is a value React remembers. Changing it draws the component again. |
| Module 4 | useEffect hook | `web-react/src/pages/Results.jsx:11` | useEffect runs code after the page is drawn. Here it loads results.json once. |
| Module 4 | React Router (HashRouter, Routes, NavLink) | `web-react/src/App.jsx:15` | Each route shows a different component without loading a new page. |
| Module 4 | ES6 arrow function | `web/script.js:27` | A short way to write a function: (name) => name.split(".").pop(). |
| Module 4 | ES6 destructuring | `web/script.js:31` | Takes the fields name and key out of an object in one line. |
| Module 4 | ES6 spread operator | `web/script.js:149` | The three dots copy the items of one array into a new array. |

## Mallikarjuna: JavaScript, the DOM and Bootstrap

Level 3 (medium). Plain JavaScript and ready made Bootstrap parts. Each one is easy to try and to show in the browser.

| Module | Topic | Where it is used | What to say in the viva |
|---|---|---|---|
| Module 4 | Variables, arrays and objects | `web/script.js:5` | pages is an array of objects. Each object has a file, a key and a name. |
| Module 4 | JavaScript functions | `web/script.js:18` | One function shows the red or green message box on every page. |
| Module 4 | DOM manipulation | `web/script.js:143` | JavaScript finds an element and changes it: hide the table, change the button text. |
| Module 4 | Event handling | `web/script.js:42` | An event listener waits for a click, a key or a submit and then runs a function. |
| Module 4 | JavaScript form validation | `web/script.js:92` | On submit it checks the numbers and stops the form with preventDefault if they are wrong. |
| Module 5 | Bootstrap grid system | `web/index.html:41` | A row has 12 columns. col-lg-8 and col-lg-4 sit side by side and stack on a phone. |
| Module 5 | Bootstrap navbar | `web/index.html:13` | The menu bar folds into a button on a phone. |
| Module 5 | Bootstrap cards and buttons | `web/gallery.html:74` | A card is a box with a title and text. Buttons use btn classes. |
| Module 5 | Bootstrap modal | `web/gallery.html:141` | A pop up box opened by a button with data-bs-toggle="modal". |
| Module 5 | Bootstrap carousel | `web/gallery.html:43` | A slide show of pictures with previous and next buttons. |
| Module 5 | Bootstrap forms | `web/settings.html:50` | form-control and form-label give every field the same look. |

## Yaksha M: HTML basics and basic CSS

Level 4 (easiest). Tags, lists, links, images, tables and simple style rules. These are the first things taught in the course.

| Module | Topic | Where it is used | What to say in the viva |
|---|---|---|---|
| Module 1 | Static vs dynamic website | `web/about.html:52` | Static pages are the same for everyone. Dynamic pages change with data from Python. |
| Module 1 | Structure of an HTML document | `web/index.html:1` | doctype, html, head (title, links) and body. |
| Module 1 | Semantic tags header, nav, main, footer | `web/index.html:33` | Tags that say what a part is, so the page makes sense without the CSS. |
| Module 1 | Lists | `web/about.html:59` | ol is a numbered list and ul is a bullet list. Each item is an li. |
| Module 1 | Links | `web/index.html:21` | The a tag with href takes the user to another page. |
| Module 1 | Images | `web/index.html:48` | The img tag needs src and alt text for people who cannot see the picture. |
| Module 1 | HTML tables | `web/about.html:94` | table, tr, th and td make rows and columns for the team and technology lists. |
| Module 2 | CSS syntax and selectors | `web/style.css:53` | A selector picks the tags and curly brackets hold the property and its value. Element, class and id selectors are used. |
| Module 2 | Text, font, background and border properties | `web/style.css:37` | color, font-size, background-color and border change how text and boxes look. |
| Module 3 | CSS for links and tables | `web/style.css:139` | Links have four states. Tables get stripes with tr:nth-child(even). |
| Module 5 | Figma overview (design before code) | `docs/FRONTEND_SPLIT.md:28` | Figma is where the page layout is drawn first. Doc only, no code in the site. |

**Figma:** the Figma overview is a design topic only. The page layout (navbar on top, camera card on the left, count and colour key on the right) is drawn first as a frame in Figma and then built with the Bootstrap grid. Add the link to the real Figma file here when it is made: _link to be added_.

## How to run the React page

The React page is built once and the result is stored in `web/react`, so it works on the Python server, the Node server and GitHub Pages with no extra step. Open `react/index.html` from the menu (the link named React).

To change the React code, edit the files in `web-react/src` and run `npm install` and then `npm run build` inside `web-react`. The three routes are `#/` (test results), `#/team` and `#/frontend`.

## What each part is for

- `web/*.html` and `web/style.css`: the six pages everyone sees.
- `web/script.js`: the small JavaScript file shared by all pages.
- `web-react/src`: the React source (explain this one in the viva, not the built file).
- `web/data/*.json`: the numbers, the team and the front end map that the React page loads with `useEffect`.
- `idcard/`: the Python back end.
