# SABE Studios and Community

The website of the School of Architecture and Built Environment (SABE), UCSI University. It is an archive of the school's work:

- **Studios:** every design studio, by intake (month and year), programme and semester, with briefs, sites and student work.
- **Community, Recognition and Publication:** community and consultancy projects, courses, exhibitions, awards and books.
- **People:** the staff named in the work, each with a page of their studios and projects.
- **The home page** is a map of the places the studios and projects worked in, with the school's pedagogy diagram below it.

Address: https://sabe-ucsi.github.io/. The code is in the GitHub repository `sabe-ucsi/sabe-ucsi.github.io`.

The site is plain HTML, CSS and JavaScript. There is nothing to install or build: the files in this folder are the website.

## Run it on your own computer

1. Download the repository (green **Code** button on GitHub → Download ZIP, or `git clone`).
2. Open a terminal in the folder and start a small local web server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open http://localhost:8000 in a browser. Stop the server with Ctrl+C.

Opening `index.html` directly (double-clicking it) does not work: the browser blocks some files unless they come from a server.

Check every change at desktop width and at phone width (390 px, in the browser's device view), and look at the browser console for errors. A missing comma in a data file stops the whole site.

## What is where

```
index.html     the frame of every page: logo, menu, footer, and the list of files to load, in order
css/           how it looks (style.css)
js/            how it works: the map (map.js), the pages (pages.js), the menus and addresses (app.js), the pedagogy diagram (pedagogy.js)
data/          the content: studios, projects, sites, staff, pedagogy text (see data/README.md)
img/           pictures and short clips
map-key.js     the MapTiler key for the zoomable map (see "The map key" below)
version.json   the build stamp of the live site
_config.yml    tells GitHub Pages not to publish the notes (this file, CLAUDE.md, DESIGN.md)
DESIGN.md      the look and layout rules
CLAUDE.md      working notes and decisions for the people (and Claude chats) editing the site
```

Each page has its own address after `#`, for example `#studios`, `#2603-ia` (an intake), `#people`. The part after `#` picks the page, so there is only one HTML file.

## Add a studio

Studios are filed by intake: one file per intake and programme, in `data/studios/<yymm>-<prog>.js`.

- `yymm` is the year and month of the intake, big to small: `2609` = September 2026.
- `prog` is the programme: `ar` (Degree Architecture), `ia` (Degree Interior Architecture), `march` (Master of Architecture), `dar` (Diploma in Architecture), `dia` (Diploma in Interior Architecture).

Steps (the full template is in `data/README.md`):

1. Copy an existing intake file, or the template, to the new name, for example `data/studios/2609-ia.js`, and fill it in.
2. Add its line to `index.html`, after the other `data/studios/` lines.
3. If the studio works on a new site, add the site to `data/sites.js` first.
4. Put pictures in `img/p/<yymm>-<prog>-<slot>/`, for student work one folder per student: `img/p/2609-ia-sem-1/<student-name>/01.jpg`.

## Add a project, award or publication

All of them are in `data/projects.js`, one entry per line. Copy a neighbouring entry of the same kind and change it. Pictures go in `img/p/<id>/01.jpg`, `02.jpg` … where `<id>` is the entry's id (lowercase with hyphens). The fields are explained in `data/README.md`.

## Pictures and clips

- Photos: JPG, long side about 1500–2000 px, at most about 600 KB each.
- File names: lowercase, hyphens between words, no spaces, numbered `01.jpg`, `02.jpg`; drawings `d01.jpg`.
- Clips up to about 30 seconds: `v01.mp4` (H.264, a few MB) with a still `v01.jpg`. Longer videos go on YouTube, Vimeo or Instagram and are only linked.
- No file over 100 MB. Never show student ID numbers, phone numbers or private emails.

## Publish (make changes live)

The live site is the `main` branch, published by GitHub Pages. Work on another branch, check it, then bring it into `main`.

Before each publish, change the build stamp so visitors' browsers fetch the new files:

1. Choose a new stamp: today's date plus a letter, for example `2026-12-20a` (then `2026-12-20b` for a second publish that day).
2. In `index.html`, replace the old stamp everywhere: in `window.BUILD="…"` near the top and in every `?v=…` on the file lines.
3. In `version.json`, put the same stamp: `{"build":"2026-12-20a"}`.
4. Commit with a message like `Site update: <what changed> (2026-12-20)` and push to `main`.
5. After a minute or two, open the live site and check that the new stamp is in `version.json` and the change shows.

The page compares its own stamp with `version.json` and reloads once if they differ, so visitors get the new version straight away.

## The map key

The zoomable map on the home page and the small key maps on studio pages use map tiles from MapTiler. They need a MapTiler key in `map-key.js`. Without a key the site still works and shows a plain outline map.

The key works only on the web addresses allowed in MapTiler. When the site moves to a new address, the old key stops working there and the map goes blank. To set up a key for SABE:

1. A SABE staff member creates a free MapTiler account at https://cloud.maptiler.com (use a school email, so the account stays with SABE).
2. In MapTiler, go to **Account → API keys** and create a new key (or use the default one).
3. Open the key and under **Allowed HTTP origins** add only:
   - `sabe-ucsi.github.io`
   - `localhost` (for checking on your own computer)
4. Save, then copy the key and paste it into `map-key.js` between the quotes on the `window.MAPTILER_KEY = '…';` line.
5. Publish (see above) and check the map on the live site.

The key is visible to anyone who opens `map-key.js`. That is normal for a map key; the allowed origins are what stop others from using it. Don't remove the restriction. If the site later gets its own domain, add that domain to the allowed origins.

## Who to ask

- The school: sabe@ucsiuniversity.edu.my
- The site is looked after by SABE staff in the `sabe-ucsi` organisation on GitHub. Ask an owner of the organisation for access.
