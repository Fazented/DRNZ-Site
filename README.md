# Drone Racing NZ Website

A website for the New Zealand drone racing community, built with Astro and Tailwind CSS.

## Quick edits (no coding required)

Most everyday updates use a Markdown file (`.md`), not a code file. To edit one in GitHub:

1. Open the file listed below.
2. Select the pencil icon to edit it.
3. Make the change and use **Commit changes** to save it.

| What you want to change | File to edit |
| --- | --- |
| Home page words, buttons and section headings | [`src/content/pages/home.md`](src/content/pages/home.md) |
| Club directory heading and introduction | [`src/content/pages/clubs.md`](src/content/pages/clubs.md) |
| A club's name, description, links or images | The matching file in [`src/content/clubs/`](src/content/clubs/) |
| Events page heading and introduction | [`src/content/pages/events.md`](src/content/pages/events.md) |
| An event's text, dates, links, sponsors or images | The matching file in [`src/content/events/`](src/content/events/) |
| New Zealand Open placing data | [`src/data/nz-open-results.csv`](src/data/nz-open-results.csv) |
| Main menu links and footer text/links | [`src/content/pages/site-links.md`](src/content/pages/site-links.md) |

### Editing a content file

In the page settings files (`home.md`, `clubs.md`, `events.md` and `site-links.md`), change the text after a colon. Leave the setting names and the `---` lines in place. In a club or event file, the text below the second `---` is the longer description; it can use plain text, `##` headings, `-` bullet points and `[link text](https://example.com)` links. For links in a list, copy an existing entry and change its label and address. Avoid renaming files or changing an event's `id`; those names connect the content to its page.

These updates can all be made in GitHub's web editor. Its **Preview** tab previews Markdown, not the finished website.

### Updating New Zealand Open results

Add race placings to [`src/data/nz-open-results.csv`](src/data/nz-open-results.csv). Use one row per pilot:

```csv
year,position,name,tied
2027,1,Example Pilot,
2027,2,Another Pilot,
2027,15,First Tied Pilot,true
2027,15,Second Tied Pilot,true
```

Set the matching event file's `status` to `past` in [`src/content/events/`](src/content/events/) when the event has finished. The event page will read the matching `year` rows automatically, and each pilot name will link to an automatically generated `/pilot/{pilot-name}` page showing all appearances and placings.

To replace an image, open [`public/uploads/`](public/uploads/) (club photos and logos go in [`public/uploads/clubs/`](public/uploads/clubs/)), choose **Add file → Upload files** in GitHub, and commit the upload. Then change the matching image path in the content file. Image paths start with `/uploads/`, for example `/uploads/clubs/rzdr-logo.png`.

## Tech Stack

- [Astro](https://astro.build/) - Static site generator
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- JavaScript and Astro components

## Getting Started

### Requirements

- Node.js 18 or later
- npm

### Run the site locally

From the project folder, install dependencies and start Astro:

```bash
npm install
npm run dev
```

Open the local address printed in the terminal, usually `http://localhost:4321`.

### Build and preview

Build the static site into `dist/`:

```bash
npm run build
```

Preview that build locally:

```bash
npm run preview
```

## Site map

Page layout files are in `src/pages/`. The matching editable copy is in `src/content/pages/`. Event detail pages have one clearly named file per event rather than a catch-all `[slug]` file.

- `index.astro` — home page (`/`)
- `clubs.astro` — club directory (`/clubs`)
- `clubs/rzdr.astro` — Red Zone Drone Racing (`/clubs/rzdr`)
- `clubs/drw.astro` — Drone Racing Wellington (`/clubs/drw`)
- `clubs/mach1.astro` — Mach1 FPV Club (`/clubs/mach1`)
- `events/index.astro` — New Zealand Open and past event archive (`/events`)
- `events/nz-open-2027.astro` — 2027 event page (`/events/nz-open-2027`)
- `events/nz-open-2026.astro` — 2026 event page (`/events/nz-open-2026`)
- `events/nz-open-2025.astro` — 2025 event page (`/events/nz-open-2025`)
- `events/nz-open-2024.astro` — 2024 event page (`/events/nz-open-2024`)

The shared event page layout is `src/components/Events/EventDetail.astro`. The shared site layout is `src/layouts/BaseLayout.astro`. Header, navigation and footer live in `src/components/Global/`. Main styling is in `src/assets/styles/global.css`.

## Editing club pages

Each club has a Markdown file in `src/content/clubs/`:

- `rzdr.md`
- `drw.md`
- `mach1.md`

The frontmatter at the top controls the club name, short name, region, card description, image paths and external links. The Markdown body below the second `---` is the full club description. Use normal Markdown for headings, links, lists and emphasis.

The home page club cards, `/clubs` directory and each club page read from these Markdown files. Edit a club once and the shared details update everywhere.

For example, a club file looks like this:

```md
---
name: Example FPV Club
short: Example Club
region: Wellington
shortDescription: A short sentence shown on cards.
url: /clubs/example/
logo: /uploads/clubs/example-logo.png
membersPhoto: /uploads/clubs/example-members.jpg
links:
  - label: Club website
    url: https://example.com
---

Write the longer club description here. It supports **Markdown formatting**.
```

## Images

Put shared site images in `public/uploads/`. Club logos and member photos go in `public/uploads/clubs/`. Use the image paths in each club Markdown file to select the right files.

The current site uses these shared image files:

- `public/uploads/drnz.png` — DRNZ logo
- `public/uploads/clubs.webp` — club directory hero image
- `public/uploads/events.webp` — events page hero image

## Navigation and footer

Edit the links and footer text in [`src/content/pages/site-links.md`](src/content/pages/site-links.md).

## Deployment

Run `npm run build` and deploy the contents of `dist/` to a static hosting service. The Astro site is configured with `https://droneracing.nz` as its canonical site URL.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support or questions, please contact us at info@droneracing.nz
