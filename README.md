# Luxora — lighting studio site

A static, Vercel-ready lighting site built around the identity **Luxora**, with your contact details.

## Files

- `index.html` — page structure, contact links, inquiry form
- `styles.css` — visual system and responsive rules
- `script.js` — product data, carousel, search, lightbox, form handling
- `img/` — your original lighting images
- `vercel.json` — Vercel static-site config (no build command)
- `download-images.ps1` — helper used to fetch images from the old live site (not needed at runtime)

## Contact

- Email: `raufuabdullahmail@gmail.com`
- WhatsApp: `2348035486527` — all phone links open `https://wa.me/2348035486527`

## Inquiry form behavior

The form validates the fields, then opens a **prefilled Gmail compose window** addressed to `raufuabdullahmail@gmail.com`. The visitor presses Send in Gmail to finish. This works on a static site with no backend or API keys.

For truly automatic delivery, set `FORM_ENDPOINT` near the top of `script.js` to a Formspree/Getform URL. The form will POST the details silently instead of opening Gmail.

## Deploy to Vercel

1. Create a new GitHub repo (e.g. `luxora`) and push this folder's contents to its root.
2. In Vercel, choose **Add New → Project**, import that repo.
3. Vercel will detect a static site automatically — no framework, no build command, no output directory override needed (`vercel.json` handles clean URLs).
4. Deploy. Your existing `chic-lightning` project can be deleted afterward.

You can also drag this folder straight into the Vercel dashboard for a quick preview.

## Notes

- Search, category filters, and "Add to quote" are client-side only.
- To change images, keep the filenames in `img/` or update the paths in `script.js` and `index.html`.
