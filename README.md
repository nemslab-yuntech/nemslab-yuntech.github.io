# NEMS Lab website

Source for **https://nemslab-yuntech.github.io**, the website of the NanoEnergy & Molecular Separation Lab (NEMS Lab), Department of Mechanical Engineering, National Yunlin University of Science and Technology (YunTech).

The site is plain HTML, CSS and JavaScript. There is **nothing to install and nothing to build**. You update the site by editing small JSON files in the `data/` folder. When a change reaches the `main` branch on GitHub, the live site updates within about a minute.

---

## Where things are

| What you want to change | File |
|---|---|
| Papers (Publications page) | `data/publications.json` |
| People: PI, members, affiliated researchers, alumni (Team page) | `data/people.json` |
| Research lines, projects, methods, funding, collaborators (Research page) | `data/research.json` |
| Photo albums (Group Pictures page) | `data/gallery.json` |
| News and events (News page) | `data/news.json` |
| Lab name, home-page text, group photo, stored statistics, contact details | `data/site.json` |
| Member photos | `assets/img/people/` |
| Project, news, paper and album images | `assets/img/research/`, `assets/img/news/`, `assets/img/pubs/`, `assets/img/gallery/` (create the folder the first time) |
| Menu labels, page headings, button text (both languages) | the `UI` block at the top of `assets/js/main.js` |
| Colours and layout | `assets/css/style.css` |

Most text has an English and a Traditional Chinese version, written like this:

```json
"title": { "en": "Award", "zh": "獲獎" }
```

The language button (中文 / EN) switches between them. If you leave `"zh"` empty, the English text is shown instead.

---

## How to edit on GitHub (no software needed)

1. Open the repository on GitHub and click the file, for example `data/news.json`.
2. Click the pencil icon (**Edit this file**).
3. Make your change. Copy an existing entry and edit it, so the format stays correct.
4. Click **Commit changes…**, write a short message (for example `Add news: ISME 2027 award`), and commit to `main`.
5. Wait about a minute, then refresh https://nemslab-yuntech.github.io.

To add a photo, open `assets/img/people/`, click **Add file → Upload files**, and upload it.

### JSON rules that trip people up

- Put a **comma between entries**, but **no comma after the last one** in a list.
- Use straight double quotes `"like this"`, not curly quotes `“like this”` (Word and some chat apps change them).
- If a page goes blank after your edit, the JSON is broken. Paste the file into https://jsonlint.com to find the line, or undo your commit.

---

## Add a new paper — `data/publications.json`

Add a new block at the **top** of the list:

```json
{
  "year": 2027,
  "type": "article",
  "title": "Full title of the paper",
  "authors": "A. Student, B. Coauthor, V.-P. Mai*",
  "journal": "Journal of Membrane Science",
  "volume": "750",
  "article": "125999",
  "doi": "10.1016/j.memsci.2027.125999",
  "url": "",
  "thumbnail": "/assets/img/pubs/2027-memsci.jpg",
  "abstract": "One paragraph abstract (optional).",
  "tags": ["osmotic energy", "membranes"],
  "representative": false
},
```

- `type`: `article` (shown without a label), `preprint`, `dissertation`, `conference`, `book` or `patent`.
- `url`: optional publisher or PDF link. If empty, the title links to the DOI.
- `thumbnail`: optional graphical abstract, about 400 × 300 px. Leave `""` for none.
- `abstract`: optional. It appears as a collapsible "Abstract" under the paper.
- Papers are numbered automatically ([1], [2], …), newest first.

- `doi`: the DOI on its own (`10.xxxx/...`). The site adds `https://doi.org/` itself, and a full link also works.
- `tags`: short topic words. Each tag becomes a filter button on the Publications page. Reuse existing tags where you can, so the buttons stay tidy.
- `representative`: `true` adds a "Representative work" badge.
- The page groups papers by `year`, newest first. The search box looks through the title, authors, journal, year, tags and DOI.

## Add a new member — `data/people.json`

Add a block to the `members` list:

```json
{
  "name": "Wang Xiao-Ming",
  "name_zh": "王小明",
  "group": "ms",
  "country": "TW",
  "title": { "en": "M.S. Student", "zh": "碩士生" },
  "department": { "en": "Department of Mechanical Engineering, YunTech", "zh": "國立雲林科技大學 機械工程系" },
  "photo": "/assets/img/people/wang-xiao-ming.jpg",
  "start": "2027-09",
  "end": "",
  "project": { "en": "MOF membranes for osmotic energy", "zh": "MOF 薄膜滲透能" },
  "cosupervisor": "",
  "education": [],
  "courses": [],
  "links": { "email": "", "orcid": "", "scholar": "", "linkedin": "", "github": "", "website": "" }
},
```

- `group` must be one of: `pi`, `postdoc`, `phd`, `ms`, `undergrad`, `affiliated`, `alumni`. Postdocs and students appear together under **Members**, sorted by role and then start date. `affiliated` gets its own section.
- `country`: two-letter country code (`TW`, `VN`, `ID`, …). It is shown as a small flag. Leave `""` for none.
- `start` / `end`: `YYYY-MM`. Members show "Since …", and alumni show "start – end".
- `education` (mostly for the PI): a list such as `{ "en": "Ph.D., ..., 2020", "zh": "..." }`. `courses` works the same way.
- `links`: fill in only the ones the person wants to show. Empty links are hidden.
- The names you use here are also the names used in research projects (see below), which then show the person's photo.
- **Photo:** a square image about 400 × 400 px, JPG, under 200 KB, saved in `assets/img/people/`. Use lowercase file names with dashes. If there's no photo, leave `"photo": ""` and a neutral placeholder is shown.
- **Graduating:** change `"group"` to `"alumni"`, set `"end"` (for example `"2027-07"`), and update `"title"` (for example `{ "en": "M.S. 2027 · now at TSMC", "zh": "2027 碩士・現職台積電" }`). In `data/research.json`, move the name from the project's `members` list to its `alumni` list.
- Only list students who have agreed to appear on the website, and only with the details they agreed to share.

## Add a news item — `data/news.json`

Add a block at the **top** of the list:

```json
{
  "date": "2027-03-15",
  "type": "award",
  "title": { "en": "Best Poster Award at ICMFM 2027", "zh": "ICMFM 2027 最佳海報獎" },
  "location": { "en": "Da Nang, Vietnam", "zh": "越南峴港" },
  "text": {
    "en": "Wang Xiao-Ming won the Best Poster Award at ICMFM 2027.",
    "zh": "王小明同學榮獲 ICMFM 2027 最佳海報獎。"
  },
  "image": "/assets/img/news/2027-icmfm.jpg",
  "link": ""
},
```

- `date`: `YYYY-MM-DD`. Use `YYYY-MM` or `YYYY` if you don't know the exact day. News is sorted newest first automatically.
- `type`: one of `award`, `grant`, `publication`, `talk`, `event`, `vacancy`, `editorial`, `people`, `other`. Each type gets its own label and filter button.
- `title`, `location` and `image` are optional. The home page shows the title, or the text if there's no title.
- An item with a full future date (`YYYY-MM-DD`) appears under **Upcoming events**. Once that date passes, it moves to **Past events** by itself. Past news is grouped by year.
- `link`: optional. Use a full URL (`https://...`) or a page on this site (`/publications.html`).

The home page shows the 3 newest items.

## Research page — `data/research.json`

The Research page shows a bilingual `headline` and `intro`, topic links, projects grouped by research line, the `closing` text, then methods, funding and collaborators. Each line has an anchor, including lines without projects.

- `headline`: bilingual page headline. A newline splits it into two display lines.
- `lines`: the research directions. Optional bilingual `navLabel` gives each topic link a short label. Each has an `id` (short, no spaces), an `icon` (`membrane`, `nano`, `bolt`, `h2` or `flow`), a `title` and a `summary`.
- `overviewImage`: optional path to one overview figure (for example `/assets/img/research/overview.png`). If empty, the topic links lead straight to each research direction.
- `graphicalAbstract`: optional on a project or its research line. Supply the paper DOI and bilingual caption. The paper link appears immediately. Once the figure is available, add its local path in `src` and describe the artwork in both `alt.en` and `alt.zh`. Project figures sit beside project text on desktop and below it on mobile. Line figures follow the projects in that line. Set `width` and `height` to the image’s pixel dimensions to reserve space during loading. Each figure links to the full-size local image.
- `projects`: add one block per project:

```json
{
  "line": "porous-membranes",
  "status": "current",
  "title": { "en": "Project title", "zh": "計畫名稱" },
  "tag": "NSTC 115-2221-E-224-083-MY2",
  "images": ["/assets/img/research/project-1.jpg"],
  "members": ["Wang Xiao-Ming"],
  "alumni": [],
  "details": [
    { "en": "First paragraph.", "zh": "第一段。" },
    { "en": "Second paragraph (optional).", "zh": "第二段（選填）。" }
  ]
},
```

  - `line` must match one of the line `id`s. `status` is `current` or `past`.
  - `tag`: optional label, such as a funder or partner.
  - `images`: one image is shown wide. Several are shown as a row of squares.
  - `members` / `alumni`: names exactly as written in `data/people.json`. Their photos appear as small avatars.
- `methods`, `funding` and `collaborators`: simple lists, as in the file.

## Add photos — `data/gallery.json`

```json
{
  "albums": [
    {
      "title": { "en": "Lab dinner 2026", "zh": "2026 歲末聚餐" },
      "date": "2026-12-18",
      "location": { "en": "Douliu", "zh": "斗六" },
      "images": [
        { "src": "/assets/img/gallery/2026-dinner-1.jpg", "caption": { "en": "", "zh": "" } }
      ]
    }
  ]
}
```

Albums are sorted newest first. Resize photos to about 1600 px wide (JPG, under 400 KB) before uploading to `assets/img/gallery/`. Only post photos everyone in them is happy to share.

---

## Preview your changes on your own computer (optional)

The pages load the JSON files, so open them through a small local web server, not by double-clicking the HTML file. Python is already installed on macOS:

```bash
cd nemslab-yuntech.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000. Press `Ctrl + C` in the terminal to stop the server.

---

## How the site works

- `data/site.json → homepagePhoto` sets the homepage group photo, pixel dimensions, bilingual alt text and caption. The end-year party photo replaces the visible metrics panel. Stored statistics remain in `site.json` for reference. Publish student photographs only with written consent.

- A seasonal holiday module in `assets/js/main.js` (and `.holiday-snow` / `.holiday-dock` in `assets/css/style.css`) adds falling snow (`<canvas>`) and a Web Audio API music-box rendition of "We Wish You a Merry Christmas" with bilingual play/pause and snow toggle buttons in the bottom-right corner. It uses no external files and respects `prefers-reduced-motion`.

- All pages share an Apple-inspired design with the existing system sans fonts, light/dark palettes, generous spacing and a responsive navigation menu. The menu collapses at 1024 px. Keep content in the JSON files and UI/layout in `assets/js/main.js` and `assets/css/style.css`. Publication topic labels are translated in the UI while their stored tag keys remain stable.

- Every page (`index.html`, `team.html`, `research.html`, `publications.html`, `gallery.html`, `news.html`, `contact.html`) is a thin shell. `assets/js/main.js` reads the JSON files and builds the content, in English or Traditional Chinese.
- The visitor's language and light/dark choice are remembered in their browser. On a first visit, the site follows the browser's language and the system's dark-mode setting.
- `404.html` is shown for missing pages. `.nojekyll` tells GitHub Pages to serve the files as they are.
- `assets/img/logo.png` (header), `favicon-32.png`, `favicon-48.png` and `apple-touch-icon.png` are made from the Blender logo (`Lab Website/Logo/NanoEnergy_Logo.blend`; full-size renders `NanoEnergy_Logo.png` and `NanoEnergy_Logo_1024.png` sit beside it). If the logo changes, re-export and replace these files at the same sizes.
- `assets/img/og-image.png` is the preview image shown when the site is shared on LINE, Facebook and similar apps. `sitemap.xml` and `robots.txt` help search engines.
- If you add a new page, copy an existing HTML file, change its `<title>`, description and `data-page`, add it to `NAV` and `PAGES` in `main.js`, and add it to `sitemap.xml`.
