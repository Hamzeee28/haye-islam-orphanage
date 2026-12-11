# Orphanage website

A free, fast website for the orphanage: projects with fundraising progress, a scrolling updates blog, a photo gallery, a donate page and contact details. Hosted free on GitHub Pages.

## Pages
| Page | What it shows | Edit in |
|---|---|---|
| Home | Mission, stats, current projects, latest updates, trust section | `src/_data/site.json` |
| Projects | Goals and progress bars | `src/_data/projects.json` |
| Updates | Blog, newest first, older posts load as you scroll | `src/updates/*.md` |
| Gallery | Every photo from updates, plus extra photos | automatic + `src/_data/gallery.json` |
| About | Story, volunteers, spending breakdown, documents | `src/about.njk`, `src/_data/team.json` |
| Donate | Online giving, Zelle, check, other ways | `src/_data/site.json` → `donate` |
| Contact | Email, WhatsApp, addresses | `src/_data/site.json` → `contact` |

## Three ways to post an update
1. **Ask Claude:** "Post an update about the new blankets, with these 3 photos." Claude follows `CLAUDE.md`.
2. **Volunteers use a web editor:** go to <https://app.pagescms.org>, sign in with GitHub, open this repository, then **Updates → Add**.
3. **On GitHub directly:** add a `.md` file in `src/updates/`.

The site rebuilds automatically about a minute after any change.

## One-time setup
1. Create a free GitHub account and a new repository (for example `orphanage-website`), then push this folder to it.
2. In the repository, open **Settings → Pages → Source: GitHub Actions**.
3. **Custom domain:** buy one (e.g. on Cloudflare or Namecheap, about $12/yr). Create `src/CNAME` containing just `www.yourdomain.org`, set the domain in **Settings → Pages**, and add the DNS records GitHub shows you. Then set `url` in `site.json`.
4. **Donations:** create a free Zeffy account (or Donorbox) as your 501(c)(3). Paste the donation-form link into `donate.donationUrl` and `donate.monthlyUrl`. To embed the form on the page, put Zeffy's embed link in `donate.embedUrl`.
5. **Volunteer editors:** add each volunteer as a collaborator (**Settings → Collaborators**). They then log in at pagescms.org.
6. When the real content is in, set `draftBanner` to `""` in `site.json`.

## Preview on your computer
```bash
npm install
npm start
```
Then open http://localhost:8080.
