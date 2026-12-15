# data/: the site's content

Content chats (C) work here and in `img/`. The look is in `css/` and the workings are in `js/`. Leave both alone.

| File | Holds |
|---|---|
| `programmes.js` | `PROG` (the five programmes), `YEARS`, `MON`, `PSHORT`, `GROUPS` (Community, Recognition…), `CATS` (the categories under each group), and an empty `CONTENT` that the studio files fill. |
| `sites.js` | `SITES` (every studio site: name, town code, lat/lng), `PIN0`, `PINLOC` (map labels) and `TOWNS` (town codes). |
| `studios/<yymm>-<prog>.js` | One intake: its studios, in a `{ … }` block, ending with `CONTENT["<yymm>-<prog>"]=…`. |
| `projects.js` | `COMM`: every Community, Recognition and Publication entry, and past studios. One entry per line. |
| `instagram.js` | `IGS`: Instagram posts shown on the 2603-ar studios. |
| `map-outline.js` | `MAPD`: the outline map shown before the zoomable map loads. Leave as it is. |

All files are plain JavaScript. Keep the commas, quotes and brackets exactly as in the neighbouring entries. A missing comma stops the whole site, so check the page in the browser after every edit.

## Add a new intake (one semester of one programme)

1. Copy the template below into `data/studios/<yymm>-<prog>.js`, for example `data/studios/2609-ia.js`.
   - Programme codes: `ar`, `ia`, `march`, `dar`, `dia`.
   - Months must be in that programme's intakes (`months` in `PROG`): degrees and M.Arch use 3 and 9, diplomas 1, 5 and 9.
2. Add one line to `index.html`, after the other `data/studios/` lines and before `data/projects.js`:
   `<script src="data/studios/2609-ia.js?v=2026-12-10e"></script>` (use the same `?v=` as the lines around it).
3. If a studio uses a new site, add it to `SITES` in `sites.js` first.
4. The year must be in `YEARS` in `programmes.js`.

```js
/* September 2026 intake (2609), Degree Interior Architecture. Sources: PB01–PB03 briefs */
{
const STUDIOS=[
{id:"sem-1",                       // sem-1 … sem-4, unit-a, unit-b: also the end of the page address (#2609-ia-sem-1)
 y:1,                              // year of study
 no:"Semester 1",                  // small label above the title
 name:"Design Studio 1",
 code:"BEI1015",                   // module code
 lead:"Name One and Name Two",     // studio lead(s); "" with tbc:1 if not known yet
 town:"KL",                        // a code from TOWNS in sites.js
 area:75,                          // largest floor area, in sqm (number)
 scale:"1:50 → 75 sqm",
 sites:["ucsi-bridge"],            // ids from SITES
 pins:["ucsi-bridge"],             // the map dot(s) for this studio; usually the same as sites
 title:"Studio title",
 sub:"one short line under the title",
 site:"Site name, Town",           // site as written on the page
 trips:[{t:"Site visit, what and where"},{t:"Another trip",url:"https://…"}],
 partners:"Partner A, Partner B",  // optional
 head:"One sentence that opens the studio.",
 theme:"A short paragraph on the studio's theme.",
 ex:["Project 1, in two to four sentences.",
     "Project 2 …",
     "Final project …"],
 p:[{w:20,t:"Project 1 title",site:[]},{w:30,t:"Project 2 title",site:[]},{w:50,t:"Final project title",site:["ucsi-bridge"]}]   // projects and their weight (%)
},
// next studio …
];
CONTENT["2609-ia"]=STUDIOS;
}
```

Optional studio fields seen in existing files: `tbc:1` (marks the studio as still to be confirmed), `leadTbc:1` (the lead is a placeholder, shown in blue until Doris confirms it; search for `leadTbc` to find them all), `label:"Design Studio 5 · Unit A"` and `one:1` (a single-semester unit).

## Add a project, award or publication

Add one line to `COMM` in `projects.js`, anywhere in the list; the pages sort by date. Every line except the last ends with a comma.

```js
{"id": "cl-new-project", "cat": "colllab", "y": 2026, "date": "2026-03", "ym": "2026-03", "t": "Title", "place": "Place, State", "with": "Partners", "d": "One or two sentences for the card.", "url": "", "imgs": ["img/p/cl-new-project/01.jpg", "img/p/cl-new-project/02.jpg"], "video": false},
```

- `id`: lowercase with hyphens, and the folder name in `img/p/<id>/`. Colllab projects start with `cl-`.
- `cat`: one of the keys of `CATS` in `programmes.js` (`colllab`, `community-projects`, `consultancy`, `material-fab`, `drawing`, `cinematic`, `books`, `handbooks`, `press`, `awards`, `exhibitions`, `collaboration`, `hall-of-fame`, `past-studios`).
- `y` is the year (number), `ym` is `YYYY-MM` for sorting, and `date` is the date as shown.
- `url` and `lk`: an outside link and its label (optional; `""` for none).
- `tbc`: fields still to confirm, for example `"tbc": ["with", "d"]`. They show in blue until Doris confirms them (works for `t`, `place`, `with` and `d`). Put a generic value such as "John Doe" in the field, and search for `"tbc"` to find them all.
- `imgs`: the card's photos (a slider when there are several). `video: true` marks an Instagram reel; `mp4` gives a short clip.
- On the map: add `"pts": [{"ll": [3.1390, 101.6869]}]` (lat, lng). Add `"n": "Place"` inside a point to name it. For a partner city abroad, add `"to"` to the entry (copy the shape from an entry that has it).
- For a full project page, add `"page"`:

```js
"page": {"lede": "One paragraph under the title.", "facts": [["When", "2026"], ["Where", "Place"], ["With", "Partners"]], "sec": [["About", ["Paragraph.", "Paragraph."]], ["Process", ["Paragraph."]]], "quote": ["A short quote.", "Who said it"], "gal": ["img/p/cl-new-project/01.jpg", "img/p/cl-new-project/02.jpg"]}
```

A fact row can carry a third item `1`, `["Students", "names to confirm", 1]`, to show it in blue as still to confirm; the People page skips such rows. Credits use one `Lecturers` row (read by People as Project lecturer) and one `Students` row (full names only, never student IDs).

Optional page parts: `draw` (drawings, `img/p/<id>/d01.jpg`…) with `drawT` (their heading), and `proc` (process steps).

## Staff (the People page)

`data/staff.js` holds `STAFF`: every SABE staff member as the UCSI SABE staff directory prints them, `{id, name, role, rank}` (name with titles, job title; no emails, phones or photos). `rank` is optional and puts people on top of the People list, lowest first (1 Deputy Dean, 2 Heads of Department, 3 Head of Research and Postgraduate Studies, 4 Head of FIQA); people with no rank follow A–Z. The People page lists each one who is named in the data, with a grid of their studios and projects, found by name in studio `lead`, in project-page `facts` rows Lecturer(s), Tutor(s) and Design team, and anywhere else in a project entry. Nothing else needs adding: write the name in the directory form and the studio or project appears on that person's page. A new staff member needs one line in `STAFF`; someone not in the directory is not listed (Doris, 2026-12-15).

## Images

`img/p/<id>/01.jpg`, `02.jpg`… for photos and `d01.jpg`… for drawings. JPEG, long side ~1500 px (drawings ~2000 px), ≤ ~600 KB. Clips up to ~30 s go in as `v01.mp4`, with a still `v01.jpg`. Ask Doris before adding any new photo or text.

## Pedagogy (home page, below the map)
`data/pedagogy.js` holds `PEDAGOGY`: the title, the credit line and three parts, each a list of `{slide, head, text}` captions shown beside the diagram. Edit the words there. `data/pedagogy-slides.js` holds the dean's diagrams traced from the deck "Reframing Architectural Education through University Social Responsibility" (slides 7–16 and 18): generated, do not edit by hand. Text is provisional; Doris will send the final words (2026-12-15).
