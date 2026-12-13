# The Spoilt Dog — Styled by Elisa

Demo marketing site for a breed-profile dog groomer in Campbelltown and Elizabeth Vale, Adelaide.
Concept: **"Ring-side"**, the whole page is a dog-show catalogue (ring numbers, class listings, judge's score cards, rosettes, entry form, black studio backdrop).

Astro (static) + TypeScript, GSAP (ScrollTrigger, SplitText, Draggable) and Lenis. No UI framework, no Tailwind.

## Run it

```bash
npm install
npm run dev       # http://localhost:4325
npm run build     # static site in dist/
npm run preview   # serve the built site
```

Optional: copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT` (Formspree, Basin, a Netlify function…) and the entry form will POST JSON there. Without it, the form opens a pre-filled email to the booking address.

## Where things live

| | |
|---|---|
| `src/data/site.ts` | every contact fact: phone, email, addresses, hours, rating, topics |
| `src/data/services.ts` | the four classes; `price` / `duration` are `null` until confirmed (the page shows "Ask Elisa") |
| `src/data/reviews.ts` | review quotes, verbatim, and the owner's replies |
| `src/components/` | one component per section, plus `Photo`, `Armband`, `Rosette`, `Cursor`, `RingLoader`, `Tbc` |
| `src/scripts/` | `motion.ts` (GSAP plugins, page lifecycle), `lenis.ts`, `cursor.ts` |
| `src/styles/` | `tokens.css` (palette, type, fonts) and `global.css` |

## Photos

**Current photos** (all but the venues) were taken from the business's public Facebook page for this demo: the cover photo for `elisa` (cropped from a phone screenshot), and salon shots for the rest. Dog names written on three photos were cropped out. They are on a white salon wall, not the dark studio backdrop, and should be replaced by a proper shoot. Get the client's OK before the site goes live.

Drop a file into `src/assets/photos/` named after its slot (`.jpg`, `.jpeg`, `.png` or `.webp`) and it replaces the designed placeholder, optimised to AVIF + WebP with explicit sizes. No code change.

| Slot | Shape | What |
|---|---|---|
| `hero-stack` | portrait 4:5 | a groomed dog posed against a dark backdrop (loaded eagerly) |
| `elisa` | portrait 3:4 | Elisa with a dog, ideally on the dark studio backdrop |
| `stack-1` … `stack-5` | portrait 4:5 | finished dogs, one each (captions: Westie, apricot curls, teddy-bear face, Cavalier, German shepherd) |
| `venue-campbelltown`, `venue-elizabeth-vale` | wide 16:9 | salon interiors or exteriors |
| `service-1` … `service-4` | portrait 4:5, small | cursor-follow previews for the four classes |

**Photo direction for the client:** dark matte backdrop, soft side light, dog standing or sitting "stacked" in profile, eye contact where possible. The Facebook cover photo is the reference. A warm grade (slight sepia, lifted blacks) is applied in CSS, so shoot neutral.
Do not use stock dog photos. Never use AI-generated or invented dog images.

Logo: none found. When supplied, put it at `public/brand/logo.svg` and swap the wordmark in `src/components/Nav.astro`; check the palette in `tokens.css` against it.

## To confirm with the client

Every item below shows on the page as a dashed `[Confirm: …]` tag (search the code for `<Tbc`).

- **Elizabeth Vale**: address, days and hours; both locations open, and which days Elisa is at each
- **Campbelltown hours**: Mon–Fri 9am–4pm, Sat & Sun closed (from Google), and per location
- **Email**: `thespoiltdog1@gmail.com` is the public booking email
- **Instagram**: whether one exists (no link shown until then)
- **Services**: full list; bath / tidy / de-shed offerings; prices; appointment lengths; breeds and sizes served; vaccination requirements; cancellation policy
- **Breed-profile grooming**: the exact breeds to name
- **Nail clipping**: whether it's walk-in
- **Meet Elisa pull-quote**: Elisa approves the wording ("I groom every dog like it's going in the ring, and then I send it home to the couch.")
- **Credentials**: any kennel-club memberships or titles she wants shown (none shown now)
- **Reviews**: client is happy to feature them; swap older ones for newer favourites
- **Gallery**: real photos, and captions to match each one
- **Palette**: check against the real logo, if there is one
- **Domain**: `site` in `astro.config.mjs` is a placeholder (`thespoiltdog.com.au`)

## Notes on the build

- Total JavaScript ≈ 82 KB gzipped, including GSAP and Lenis. ScrollTrigger and Draggable are dynamic imports, fetched only as their sections approach.
- The "entering the ring" loader plays once per browser session and can be skipped (click, Esc, Enter).
- `prefers-reduced-motion`: no loader, no smooth scroll, no cursor or spotlight, no pinning; sections fade in instead.
- Below 768px the cursor, spotlight and cursor-follow previews are off; the gallery becomes a swipe carousel and a Call / Book bar is fixed to the bottom.
- The rating is shown as it is: 4.5 from 100 Google reviews, 98% recommend from 38 Facebook reviews. No `aggregateRating` in the JSON-LD.
