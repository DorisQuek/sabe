# SABE website: design

The site is calm and restrained (内敛), using the AA School front page as its reference. The idea is an archive cabinet: drawers open by year, then programme, intake and studio. There is no top bar and the content runs to the edges. Every style lives in `css/style.css`, the shared stylesheet. Every page is drawn by the shared templates listed below, so one change applies everywhere.

## Type
- **Geist** (300/400/500/600) for text and titles, and **Geist Mono** (400/500) for labels, codes and dates. Both load from Google Fonts.
- Body: 15px/1.7 Geist.
- Labels: `.lab`, 500 12px/1.5 Geist Mono, grey.
- Headings: weight 500, letter-spacing −0.015em, `text-wrap:balance`.
  - `h1` clamp(32px, 4vw, 52px)/1.08 on section pages, and clamp(28px, 3vw, 40px) on inner heads.
- Lede: `.lede`, grey, max 46ch, in columns 8–12 beside the h1.

## Colour (no accent colour)
- Light: background `#fff`, ink `#121212`, mute `#5d5d57`, rule `#e6e6e0`, highlight `#efeee9`.
- Dark: background `#111110`, ink `#f2f2ee`, mute `#a3a39c`, rule `#2c2c29`, highlight `#262624`.
- The home (map) is always dark: `body.home` uses background `#121212`, ink `#e9e8e3`, mute `#8f8e88` and rule `#2c2c29`.
- These are CSS variables `--bg`, `--ink`, `--mute`, `--rule` and `--hl`. Use the variables, never raw colours.

## Spacing and grid
- Page margin `--m: clamp(20px, 6vw, 104px)`. `.wrap` applies it on both sides.
- Grid `.g`: 12 columns, gap clamp(24px, 3vw, 48px). Labels sit in columns 1–3 and content in columns 4–12. Below 900 px everything stacks in one column, and the phone layout starts at 760 px.
- Leave plenty of space. Lines between sections are `1px solid var(--rule)`.

## Page layouts (shared templates in `js/pages.js` and `js/map.js`)
- **Header:** `.logo` (the s·a·b·e `MARK` and the school name) top left and `.tnav` top right, both floating (`position:absolute`), with no bar.
  - Hovering a menu item opens a dropdown (`.tdd`/`.tsub`) with no box. On touch screens, the first tap opens it.
  - The footer `#foot` holds the links and the school address.
- **Home `vMap`:** a full-screen map with the tabs Studios / Projects / Collaboration bottom left, and zoom controls bottom right.
  - The tabs are plain grey Geist Mono text: a tab that is on turns light, with a thin underline. All three start on.
  - Coming back to the home page from any page, and "← Back" in a close-up, return to the opening view for that screen size.
- **Studios `vPicker`:** buttons for the year, a row of only the intake months (Jan, Mar, May, Sep), then the programmes and their studios as `.sts` lists.
  - Intakes start at September 2025 (`FIRST` in `js/base.js`); earlier semesters ran in January and July and wait for S2.
  - Each studio is a square black cover with only its label in white (Design Studio 1 … Unit A; Degree Interior Architecture uses Design 1 … 6). On desktop seven squares sit in a row (six studios and the graduation show), so every programme lines up; the hovered cover widens and opens white, with the title and then the one-line description. Phones: two per row, label and title.
  - A studio shared by two programmes (same intake, semester and title, e.g. 2603 Body and Ritual) is one tall cover across both rows on desktop (`joinShared` in `js/pages.js`).
  - A programme with any studio filed shows every slot (unfiled ones faded, "to add"), then the Graduation show: the one white cover with a black frame ("to come" until it has a page). A programme with nothing filed shows one quiet line, "Studios to come".
  - The programme's full name shows under its heading only when it adds something (for example B.Sc. (Hons) in Architecture).
- **Intake `vIntake`:** breadcrumb Home · Studios · <month year>, then the same book covers as the Studios page (`covers()` in `js/pages.js`), ending in the Graduation show cover. No year filter ("Show: All studios / Year 1…"): the studios follow the covers in order. Other intakes are written as month and year, not codes. Each studio is a `section.s.g`, with its label column (Design Studio 1 … Unit A, title, code · semester, lead, site, trips, partners) and content column (theme, exploration, photo slider `.sl2`). A missing lead shows "to confirm" in blue. An intake with nothing filed shows one quiet line, "Studios to come".
  - **Key map** `.kmap` (`keyMap` in `js/pages.js`): a 112 px light locator at the top right of each studio's content column, drawn from `MAPD` (grey land in `--rule`, a lighter `#3d3d39` in dark mode, the site as an ink dot with a faint ring, town name below in `.lab`). Phones: 64 px, top right beside the title, no town name. A site beyond the outline gets a dotted line from UCSI to the edge and "↗". Clicking it opens the home map at that site's close-up. No map point, no key map.
    - Once the map loads, the outline is swapped for a real snippet of the site's area (about 20 km across: land, sea and rivers, woods, main roads; light land `#efeee9` on white, or `#1d1d1b` on `#111110` in dark), with the site as a ringed ink dot in the middle (`kmapSnap` in `js/map.js`: one hidden MapLibre map draws each site once per visit). The outline stays as the fallback offline or on slow internet.
- **Project `vProj`:**
  - A head with breadcrumbs, the h1 and the lede.
  - A facts list (`dl`) on the left, with the hero image, the process steps `.pjp`, sections `.exh` and quote `.pjq` on the right.
  - Drawings `.pjd`: white tiles, `contain`.
  - The gallery `.pjg`: 3 columns, 2 on phones, 4:3 tiles.
  - A back link `.pjb`.
- **Sections `vGroup`/`vPub`:** a side menu `.pmenu` with counts, then cards `.card` by year (an image slider, h3, date and place, a short text, and "Open project →").
- **Sites `vSites`:** plain table `.reg.stack`.
- **People `vPeople`** (menu, after Publication): `#people` is an A–Z list in three columns (`.stf`: name with its total in small pale mono brackets, e.g. "[5]", kept on the line of the last word, job title below in mono grey; clicking the name opens in place a list of their studios and projects (date, title) ending with "All work →", a hairline above each); `#people-<id>` has the name as the title, job title and roles from the site as the lede, then a grid of square thumbnails (`.stw`, 200 px min, two across on phones): a project photo or the studio's first student image, or a black cover with the white slot label when a studio has none; date and section in mono grey, title below. On phones under 480 px the five menu items wrap to two right-aligned rows.

## Map style (MapLibre GL 4.7.1 + MapTiler vector tiles)
- Sea `#121212`. Land is `#1b1b1a` for Malaysia and `#151514` for other countries. Coast lines are `#4a4a46` for Malaysia and `#262624` for others. Rivers and lakes from zoom 9 are `#121212`.
- Roads from zoom 9 are thin warm grey. Buildings from zoom 14 are `#e9e8e3` at 5% fill.
- **Studio site:** a small light mark `.gd`: a solid dot for Architecture (Degree, Master, Diploma), a ring `.gd.gi` for Interior Architecture. A **project** is an × `.gx`, a dimmer grey (`#7a7973`) that turns light on hover, so the studio marks lead. Books and press have no mark on the map.
  - Labels are Geist Mono. The tooltip `#tip` shows the title, the place and the year.
- **Opening map:** every dot and × shows on its own, except in Kuala Lumpur, whose marks show as one bigger mark `.gg.gk` (a 10 px dot) with a small count `.gn` beside it (11px Geist Mono, mute grey, light on hover): studios plus projects, following the Studios/Projects tabs; hovering names Kuala Lumpur and the numbers (Doris, 2026-12-15; the S9 groups for every state were dropped).
  - Clicking a group zooms to fit the state (its outline faint), where every dot and × shows on its own and gives the usual close-up. The empty map, Esc, the logo or zooming back out returns to the groups.
  - The state is read from the map's own boundaries; Kuala Lumpur, too small for them at that zoom, uses a simplified OpenStreetMap outline (`KLPOLY` in `js/map.js`). Kuala Lumpur marks show, as a group (no longer hidden).
- **Project close-up:** clicking an × gives the same close-up as a studio: the dashed 120 m circle and a caption (title, place · year, category, partner) with "← Back". The circle, the caption or a second click on the × opens the project page.
- **Site close-up:**
  - A dashed 120 m circle `bnd`, `#e9e8e3` at 55%, which opens the studio on click.
  - Building outlines `outl`, a 1.2 px line, shown from zoom 14.
- **Collaboration:** dotted lines to partner cities, shown from the opening. Each partner country has one name on its line (China, Taiwan, Vietnam, UK, Singapore, Thailand), where the line leaves the map or halfway along a line that ends on screen, never crossing another name, turned to the line's angle; hovering the name or the line brightens the line and the name turns to the city (Suzhou, Taoyuan, Ho Chi Minh City, London, Singapore, Songkhla). The names hide from zoom 9 (never in a close-up). A design studio held abroad (2509 AR Unit A with Van Lang University, Ho Chi Minh City) gets its own line from the school; its name opens the studio. A new studio town abroad needs its country in `ABROAD` in `js/map.js`.
- **Motion:** smooth fly-ins of 1.6–1.8 s, a "dive" fade into a studio, and no motion when reduced motion is on.

## Pedagogy (below the home map)
- `#pedagogy` (`.pgw`, `vPedagogy` in `js/pedagogy.js`, called by `vMap`) follows the full-screen map; the map takes the wheel and the finger, so a quiet "Pedagogy" with a ">" turned to point down below it (`.pgdown`, Geist Mono 12px grey, the ">" gently bobbing, still for reduced motion) at the bottom centre of the map scrolls down (phones: right, above the zoom buttons).
- On black `#000`, as the slides are: the title "Pedagogy" with the credit line "Pedagogical diagram by Asst. Prof Teoh Chee Keong" in `.lab` at the right, then three parts (`.pgp`): 01 Cultural circle (slides 7–11), 02 The Common (12–15), 03 Borderless Network (16, 18).
- Each part: label column (number, title, caption head and text, slide numbers 1–5 and ↻) and the diagram (16:9) on the right; phones: title, diagram edge to edge, caption, numbers.
- The diagrams are the dean's slides traced exactly, colours included, as SVG (`data/pedagogy-slides.js`, generated, never edited by hand). The slide words sit on the left, not in the drawing (`hide` in `data/pedagogy.js` lists the text boxes taken out); labels inside the drawing stay.
- Each part plays as one drawing that transforms itself, in a loop while on screen: the slides of a part line up on one point (`align`: 01 the centre circle, 02 the red common, 03 the middle University circle), each circle grows, moves and changes colour into the next slide's circle (1.5 s), other marks fade, and click builds appear in the deck's order. The numbers 1–5 show where it is and jump there; ↻ starts again. Reduced motion: the last slide of each part, still (Doris, 2026-12-15).

## Images
- JPEG, long side ~1500 px (drawings ~2000 px), ≤ 600 KB, `loading="lazy"`. Folder: `img/p/<id>/01.jpg…` for photos and `d01.jpg…` for drawings.
