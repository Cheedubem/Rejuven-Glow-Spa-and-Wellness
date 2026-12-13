# Rejuven Glow

Website for **Rejuven Glow and Wellness Limited**, a spa in Abuja, Nigeria. It is a fast, front-end-only site (plain HTML, CSS and JavaScript) with WhatsApp booking, a price list in Naira, membership plans, a blog and an open-now badge.

> **Status:** design is finished; all text, prices, names, ratings and articles are **placeholder content** to replace with your own before launch (see the [launch checklist](#before-you-launch)).

## Features

- **Five pages** with no page reloads: Home, Services, About, Blog and Contact (plus an article page for every post).
- **Booking requests**: a form (with validation) that opens a ready-written WhatsApp message to the spa, plus a quick-booking bar in the hero and a floating WhatsApp button.
- **Price list in Naira** with tabs, treatment selection and memberships.
- **Open now / Closed now** badge, worked out from the opening hours in the settings file (Nigerian time).
- **Mini blog** with category filters, search, article pages, key takeaways and previous/next links.
- **Illustrated visuals** drawn in SVG, ready to be swapped for photos one by one.
- **Responsive and accessible**: mobile menu, keyboard-friendly, focus styles, respects "reduce motion".
- **No build step, no dependencies**: open the folder and it works.

## Project structure

```
rejuven-glow/
├── index.html              Page structure and text for every page (commented by section)
├── css/
│   └── styles.css          All styling. Colours and fonts are in :root at the top
├── js/
│   ├── settings.js         ✏️ WhatsApp number, contact details, opening hours, map link, photo URLs
│   ├── posts.js            ✏️ Blog articles
│   ├── illustrations.js    Blog thumbnail illustrations (rarely edited)
│   └── main.js             Behaviour: booking form, menu, routing, blog, animations
├── assets/                 Put your own photos here
└── README.md
```

Files marked ✏️ are the ones you will edit most.

## Run it locally

Just open `index.html` in a browser. For a local web server (closer to how it behaves online):

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy

**Vercel** (recommended)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Leave the framework as **Other**, keep the defaults (no build command, no output directory) and deploy.
4. Add your own domain under **Settings → Domains**.

It also works unchanged on Netlify, GitHub Pages or any static host.

## How to edit things

| I want to change… | Edit this |
| --- | --- |
| WhatsApp number, address, phone, email | `js/settings.js` |
| "Get directions" button (Find us section and Contact page) | `js/settings.js` (`mapsUrl`). Paste your Google Maps share link, or leave empty to search the address |
| Dark mode colours | `css/styles.css`, the section at the bottom called "Dark mode". It follows the visitor's device setting, and the sun/moon button overrides and remembers it |
| Opening hours and the open-now badge | `js/settings.js` (`hours`), and the week strip text in `index.html` (search for `class="week"`) |
| Photos | `js/settings.js` → `images` (see below) |
| Blog articles | `js/posts.js` |
| Prices and treatments | `index.html`: each price row is `<button class="row" data-name data-price data-cat>`; change the attributes **and** the visible text |
| Membership plans, FAQ, team, reviews | `index.html`, search for the section comment (for example `GUEST REVIEWS`) |
| Colours, fonts, spacing | `css/styles.css` → `:root` at the top |
| Headline and hero text | `index.html`, search for `HERO` |

Every major block in `index.html` and `css/styles.css` has a comment banner, so you can search for it with `Ctrl/Cmd + F`.

### Add a blog article

Open `js/posts.js`, copy one `{ ... }` block to the top of the list and change it. The comment at the top of the file explains each field. Use `"## Heading"` for sub-headings and `"> Quote"` for a highlighted quote inside `body`.

### Use real photos instead of illustrations

1. Save the picture in `assets/`, for example `assets/hero.jpg`, or copy an image link (for example from Unsplash).
2. In `js/settings.js`, put it in the matching slot: `hero: "assets/hero.jpg"`.
3. For blog thumbnails, set the `img` field of the post in `js/posts.js`.

Slots left as `""` keep their illustration. Use landscape images around 1600px wide, compressed (WebP or optimised JPEG) so pages stay fast.

### Change the WhatsApp number

In `js/settings.js`, set `whatsapp` to the number with country code and digits only, for example `"2348012345678"`.

## Before you launch

- [ ] Replace the WhatsApp number, address, phone and email (`js/settings.js`)
- [ ] Check the opening hours and the week strip on the Contact page
- [ ] Replace prices, treatments and membership plans with real ones
- [ ] Replace the sample ratings and counts (rating strip, stats band, hero)
- [ ] Replace the sample team, reviews and FAQ
- [ ] Rewrite the sample articles (have a professional review any health advice)
- [ ] Add real photos or keep the illustrations
- [ ] Add the Google Maps link or an embedded map on the Contact page (there is only a drawn placeholder)
- [ ] The newsletter box only shows a thank-you message. Connect an email service (Mailchimp, Resend, Buttondown) before promoting it, or remove the section
- [ ] Add a favicon and a social share image if you want link previews

## Notes

- Booking is a **request**, not a live calendar: the form builds a WhatsApp message and the spa confirms by replying.
- Fonts (Source Serif 4 and IBM Plex Sans) load from Google Fonts. Everything else is self-contained.
- Browsers: current Chrome, Safari, Firefox and Edge, on desktop and mobile.
