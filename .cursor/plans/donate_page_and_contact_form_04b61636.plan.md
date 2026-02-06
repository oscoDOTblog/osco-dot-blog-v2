---
name: Donate page and contact form
overview: Add a /donate page to osco-dot-blog-v2 that lists furniture from a JSON file and includes a contact form (name, phone, desired items) that posts to a new API route and forwards submissions to a Telegram webhook, with styles consistent with the existing blog.
todos: []
isProject: false
---

# Donate page and contact form for osco-dot-blog-v2

## Summary

- **Furniture list**: New JSON data file with `name`, `notes`, `imageUrl`; donate page reads it and renders all items in a grid.
- **Contact form**: Name, phone number, and desired items at the bottom; submits to a new API route that sends the payload to Telegram (same pattern as sway-ui contact, adapted for this stack and fields).
- **Styling**: Reuse existing blog layout and utility styles; add a minimal donate-specific CSS module that matches the site (no Tailwind, no sway-ui hot-pink theme).

---

## 1. Data: furniture JSON

- **File**: [src/data/donate-items.json](src/data/donate-items.json) (or `public/donate-items.json` if you prefer editable without rebuild).
- **Shape**: Array of objects with `name`, `notes`, `imageUrl` (strings). Example:

```json
[
  { "name": "Desk", "notes": "IKEA, good condition", "imageUrl": "/images/desk.jpg" },
  ...
]
```

- **Loading**: In the donate page, use `getStaticProps` and either:
  - `import donateItems from '../data/donate-items.json'`, or
  - `require()` / `fs.readFileSync` from `process.cwd()` if the file lives under `public/`.
- Pass `donateItems` as props and render by array length (no fixed layout).

---

## 2. Donate page

- **File**: [src/pages/donate.js](src/pages/donate.js).
- **Structure**:
  - Use existing [Layout](src/components/layout.js) (same as [index.js](src/pages/index.js) and [projects.js](src/pages/projects.js)).
  - `getStaticProps`: load the donate JSON and return `{ props: { donateItems } }`.
  - **Above the fold**: Page title (e.g. “Donate / Free stuff”), then a grid of items.
  - **Each item**: Card showing `imageUrl` (Next.js `Image` with a sensible fallback if missing), `name`, and `notes`. Reuse [utils.module.css](src/styles/utils.module.css) patterns (e.g. `projectGrid`, `projectCard`, `imageWrapper`) so the list looks consistent with the rest of the site.
  - **Below the grid**: Contact form section (see next section).
- **Styling**: Reuse `utilStyles`; add [src/styles/donate.module.css](src/styles/donate.module.css) only for donate-specific spacing, form layout, and any form controls so it matches the blog’s look (e.g. same link color, borders, typography as in [layout.module.css](src/styles/layout.module.css) and [utils.module.css](src/styles/utils.module.css)).

---

## 3. Contact form (bottom of donate page)

- **Behavior**: Same flow as [sway-ui contact](sway-ui/src/app/contact/page.js): controlled inputs, POST to an API route, show loading/success/error.
- **Fields**:
  - **Name** (required).
  - **Phone number** (required; replace email from sway-ui). Use `type="tel"` and optional client-side validation (e.g. non-empty, basic format).
  - **Desired items** (required): e.g. a `<textarea>` or multi-select where the user indicates which furniture they want (e.g. “Desk, Chair” or checkboxes — textarea is simplest and flexible).
- **Submit**: POST to `/api/donate-contact` with JSON body `{ name, phone, desiredItems }`.
- **UI**: Inline success/error messages and disabled submit while loading, styled to match the rest of the donate page (no hot-pink; use existing site colors and borders).

---

## 4. API route and Telegram

- **File**: [src/pages/api/donate-contact.js](src/pages/api/donate-contact.js).
- **Logic** (mirror [sway-ui api/contact/route.js](sway-ui/src/app/api/contact/route.js) but for this stack):
  - Accept POST only; parse JSON body for `name`, `phone`, `desiredItems`.
  - Validate presence (and optionally format for phone).
  - Use **native `fetch**` (no axios; osco-dot-blog-v2 doesn’t depend on it) to call Telegram:
    - `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`
    - Body: `chat_id: TELEGRAM_CHAT_ID`, `text: <message>`, `parse_mode: 'HTML'` (optional).
  - Message format: e.g. “Donate form: Name, Phone, Desired items” so you can reuse the same bot/chat as sway-ui or a dedicated one.
- **Env**: Use `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` (same names as sway-ui so you can share env if desired). Document in README or a short comment that these must be set for Telegram to work.

---

## 5. Optional: link to /donate

- Add a “Donate” (or “Free stuff”) link in the main nav or index if the site has one (e.g. in [layout.js](src/components/layout.js) or [index.js](src/pages/index.js)). Skip if you prefer to expose the page by URL only.

---

## 6. Files to add/change (checklist)


| Action          | File                                                                               |
| --------------- | ---------------------------------------------------------------------------------- |
| Add             | `src/data/donate-items.json` – initial array (can be empty or a couple of samples) |
| Add             | `src/pages/donate.js` – page with getStaticProps, grid, form                       |
| Add             | `src/styles/donate.module.css` – form and donate-specific styles                   |
| Add             | `src/pages/api/donate-contact.js` – POST handler + Telegram send                   |
| Edit (optional) | `src/components/layout.js` or index – link to `/donate`                            |


---

## Notes

- **Images**: Store furniture images under `public/` (e.g. `public/donate/desk.jpg`) and set `imageUrl` to `/donate/desk.jpg` so Next.js `Image` can serve them. Handle missing `imageUrl` with a placeholder or omit the image block.
- **Telegram**: If the env vars are missing, the API route should still return 200 and optionally log “Telegram not configured” so the form doesn’t fail for the user.
- **Form “desired items”**: Starting with a single textarea (“Which items are you interested in?”) keeps the first version simple; you can later add checkboxes or a multi-select derived from `donateItems` if you want.

