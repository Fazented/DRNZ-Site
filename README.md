# Drone Racing NZ Website

Warning: vibe coded garbage below


A modern, responsive website for the New Zealand drone racing community. Built with Astro and Tailwind CSS.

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

Pages are regular `.astro` files in `src/pages/`. The filename determines the page URL.

- `index.astro` — home page (`/`)
- `clubs.astro` — club directory (`/clubs`)
- `rzdr.astro` — Red Zone Drone Racing (`/rzdr`)
- `drw.astro` — Drone Racing Wellington (`/drw`)
- `mach1.astro` — Mach1 FPV Club (`/mach1`)
- `events/index.astro` — New Zealand Open and past event archive (`/events`)
- `events/[slug].astro` — shared detail-page template for event records

The shared site layout is `src/layouts/BaseLayout.astro`. Header, navigation and footer live in `src/components/Global/`. Main styling is in `src/assets/styles/global.css`.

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

## Editing events

Event records are in `src/data/events.js`. Each record controls the title, year, date, venue, summary, sponsors and photo gallery. The events listing uses this data to show the featured Open and past Opens. Each event ID becomes its detail URL, for example `nz-open-2027` maps to `/events/nz-open-2027`.

Add images to `public/uploads/` and use their paths in the event record. Add sponsors to `sponsors` and gallery entries to `gallery`.

## Navigation and footer

Edit the links in `src/components/Global/Navigation.astro` and `src/components/Global/Footer.astro`.

## Deployment

Run `npm run build` and deploy the contents of `dist/` to a static hosting service. The Astro site is configured with `https://droneracing.nz` as its canonical site URL.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support or questions, please contact us at info@droneracing.nz
