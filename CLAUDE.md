# Digital Dizzles website

Portfolio site for a creative agency in Mirpur. It is uploaded to shared hosting.

## Rules
- Plain HTML, CSS and JavaScript only. No frameworks, libraries, npm, build step or CDN links.
- Do not over-engineer. Use the simplest code that works. If CSS can do it, don't use JavaScript.
- Don't add features, pages or files that were not asked for.
- Never invent clients, numbers, reviews or people.
- `design/` holds the first approved pictures (layout reference only). "Version 2 direction" below wins wherever they disagree.

## Where things are
- `js/data.js`: all videos (`types`, `videos`, helpers `cloud()` for Cloudinary and `local()` for our own files) and the team.
  Most updates only need this file. Videos are vertical unless marked `wide: true`.
- There is no single-project page: clicking a video on Work plays it in a pop-up.
- `css/style.css`: all styles, with a contents list at the top.
- `js/main.js`: shared by every page. The other files in `js/` belong to the page with the same name (`home.js` is for `index.html`).
- The nav and footer are copied into each HTML page. Change them in every page.
- `videos/hero.mp4` is a 1920x1080 loop of finished client clips (no sound, under 6 MB), shown inside the D shape.
  `images/hero.jpg` is its first frame. Avoid clips with captions or large text.
- `source-videos/` holds the original downloads. It is never uploaded.

## Videos
MP4 (H.264, AAC), up to 1080p, faststart, under 40 MB. Previews go in `videos/previews/`: about 5 seconds, no sound,
under 1 MB. Covers go in `images/name.jpg`, under 250 KB.

## Before launch
- Add the team photos named in `js/data.js` to `images/team/` and the office photos to `images/office/` (office-1 to office-4.jpg). Missing team photos show `dummy.svg`.
- Search `index.html` for CONFIRM BEFORE LAUNCH.
- `upload/` holds only the files the site needs; `upload.zip` is its contents. Upload those to `public_html`.

## Version 2 direction
If this disagrees with the pictures in `design/`, this wins. The rules above still apply:
plain HTML, CSS and JavaScript, the simplest code, no over-engineering.

### 1. Look: near-black, white text, soft red fade (current design)
- Background `--bg` #0b0b0c, panels `--panel` #151516, thin borders `--line` #2a2a2c.
- Text white; secondary text `--grey` #a9a9ad.
- Red #f0241a is the accent only: buttons, active menu link, small marks.
- No full red sections. Use the soft red glow `--fade` (set once in style.css) at the top of a section instead.
- Lots of space, calm motion. No pixel art, bouncing, spinning or bright blocks of colour.
  The logo (with its squares) stays as it is.
- Square corners, no shadows.

### 2. Fonts: the same on every page
- Headings: Archivo (`fonts/archivo.woff2`), weight 700. Everything else: Inter Tight (`fonts/inter-tight.woff2`).
- All sizes are CSS variables in style.css; use only those:
  h1 clamp(44px, 6vw, 88px) · h2 clamp(34px, 4vw, 56px) · h3 clamp(22px, 2vw, 28px) weight 600 ·
  body 18px weight 400 · small text 16px.
- Bold (600): names, labels and important words only.
- Italic: client quotes only, using the real `fonts/inter-tight-italic.woff2`.
- `fonts/anybody.woff2` and the `instrument-sans` files are from the old design and are no longer used.

### 3. Layout: clear at first glance
- Every page starts with one clear heading, one short sentence and one button.
- Same page width, side padding and section spacing on every page.
- One idea per section. Short text. Similar things line up in a simple grid.
- The menu is the same on every page, sticks to the top, and shows the current page in red.
- Menu order: Home, Services, Work, Team, Contact, then "WhatsApp us".

### 4. Pages
- Home (index.html): short introduction to everything. Hero with the D, 4 featured projects, short services list,
  numbers, client quote, small team preview, contact. Each part links to its full page.
- Services (services.html): all 8 services (Video editing, Product shoots, Social media, Graphic design, Websites,
  Apps, AI automation, Marketing). Each has a picture, short explanation, what is included (marked CONFIRM until
  approved), a link to related work and a "WhatsApp us" button. Jump buttons at the top. Every Services link points here.
- Work (work.html): heading "Our work". Filter buttons for the seven video types; each video in its real shape.
- Team (team.html): who we are, a group photo, then every member with photo, name, role, short intro, skills and
  links to their work. Optional team fields in data.js: intro, skills, projects; leave out anything empty.
  Until real photos arrive, show initials on a dark panel.
- Contact (contact.html): form, WhatsApp, email, Instagram and office address.

### 5. Motion
- One main motion per page; everything else calm. Home: the D and the scroll through it. Services: the picture
  changes as you move through the services. Work: video previews. Team: photo appears on hover
  (shown normally on phones). Contact: none.
- Motion never hides text, delays the page or makes it harder to use. Respect prefers-reduced-motion.

### 6. Order of work
1. Colours, fonts, spacing and menu in style.css for all pages.
2. Home and Services, then stop for review.
3. After approval: Work, Team, then Contact.
4. Check every page on desktop and phone: same fonts, colours and spacing, no broken links, no console errors.
Never invent clients, numbers, reviews or team details. Ask.
