# Orphanage website — instructions for Claude

Static site built with Eleventy, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Where things live
- `src/_data/site.json` — name, tagline, EIN, stats, donation links (Zeffy/Donorbox URLs, Zelle, check address), contact info.
- `src/_data/projects.json` — fundraising projects (`goal`, `raised`, `status: active|completed`, `urgent`).
- `src/_data/team.json` — volunteers, spending breakdown, reports/documents.
- `src/_data/gallery.json` — photos not attached to any update.
- `src/updates/*.md` — blog posts (newest first on /updates/).
- `src/images/uploads/` — uploaded photos (Pages CMS writes here too).

## Posting a new update
1. Copy photos into `src/images/uploads/` with short lowercase-hyphenated names (e.g. `2026-12-mattresses-1.jpg`). Resize large photos to ~1600px wide (`sips -Z 1600 file.jpg` on macOS).
2. Create `src/updates/YYYY-MM-DD-short-slug.md`:
   ```markdown
   ---
   title: "Headline in plain words"
   date: YYYY-MM-DD
   author: Name or "Volunteer Team"
   summary: One or two sentences shown on cards and the homepage.
   cover: /images/uploads/main-photo.jpg
   project: mattresses         # optional, must match a slug in projects.json
   images:                     # optional extra photos (also appear in the Gallery)
     - src: /images/uploads/photo-2.jpg
       caption: Short caption
   ---
   Story in short paragraphs. Say what happened, what donors made possible, and what's still needed.
   ```
3. If the update changes a project total, update `raised` in `projects.json` too.
4. Run `npm run build` to check it builds, then commit and push to `main`.

## Writing style
Warm, specific and honest. Use real numbers. Never invent facts, amounts or names: ask the user. Protect children's privacy: first names only, no surnames, no school names, no exact address.
