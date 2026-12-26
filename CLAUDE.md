# Dean Barnea: video editing landing page

One-page, English, frontend-only site for Dean Barnea, video editor and photographer. It has two jobs: show his work, and get visitors to call, email or WhatsApp him.

All 15 videos and 15 photos are approved for publishing. Do not invent facts, clients or testimonials: ask if something is missing.

## Stack

- React + TypeScript (strict), built with Vite
- Tailwind CSS for styling, Motion (`motion/react`) for animation
- npm, latest stable versions, lockfile committed
- No backend, database, CMS, router or UI kit. Ask before adding any other dependency.

## Commands

- `npm run dev`: local server
- `npm run build`: type-check and production build
- `npm run lint`: Oxlint, the current Vite default

## Page sections, in order

1. **Hero**: name, one-line pitch, contact button, showreel, and a button that plays the featured video (01). The pitch is broad: Dean works with any kind of client, so do not name a niche.
2. **Work**: videos by category, then photos
3. **Contact**: phone, email, WhatsApp

Work is organized in this order, and by Dean's numbering within each group:

1. **Social**
2. **Music Videos**
3. **Montages**
4. **Sound Design**
5. **Photography**: 15 stills Dean shot

Titles, categories and Drive IDs are in `docs/works.md`. Do not caption the videos on the page: titles (in English) are used for screen readers and in the full-screen player only. Never display the numbers. Groups vary a lot in size, so the layout must look intentional with a single item.

## Facts about Dean (from the resume)

There is no About section: Dean removed it. Use only these facts if any copy needs them.

- Freelance video editor and photographer, 2021 to present: video and stills for varied clients, fast-paced social and digital formats
- Video editor, IDF Spokesperson's Unit, 2023 to 2026: short videos, montages, trailers, documentary-style content
- Film instructor for children and teens, Tel Aviv Cinematheque, 2021 to 2023
- Thelma Yellin High School of the Arts, 2019 to 2023
- Skills: video editing, sound design, video and stills photography
- Tools: Premiere Pro, After Effects, DaVinci Resolve, Photoshop, Lightroom, Illustrator

## Structure

- `src/content/`: all copy, contact details and work items, as typed data. Adding a work must never require editing a component.
- `src/components/`: one component per section, plus shared pieces such as `VideoEmbed`
- `src/assets/`: web-sized photos, video posters and self-hosted fonts. A poster is named after its video number.
- `docs/works.md`: source list of all works. Read it when adding or changing works.

## Videos

- Videos are hosted on the site: `src/assets/videos/<number>.mp4`, played with a native `<video>`. Originals stay on Drive and on Dean's Mac.
- Export H.264 MP4 with fast start, at most 1080p and about 4 Mbps. Every file must be under 100 MB (GitHub's limit) and the whole site under 1 GB (GitHub Pages' limit).
- Dean may move to YouTube or Vimeo, so store `{ provider, id }` per work and build embed URLs only inside `VideoEmbed`.
- Show a local poster image first and load the video on click. Never load every player at once.
- The hero fills the screen from the start: photo cuts, then a silent showreel cut from several videos (`src/assets/hero/`, a wide edit and a tall one for upright screens). Keep every shot over a second. It needs a pause button, stops while the full-screen player is open, and does not autoplay with reduced motion.
- Support both 16:9 and 9:16, and reserve the space so the layout does not shift.
- Never commit original video files, only the web-sized exports.

## Photos

- Originals are up to 32 MB each. Never commit or hotlink them.
- Export to WebP or AVIF, at most 2000px on the long edge and about 400 KB, with smaller sizes via `srcset`. Lazy-load below the fold.
- Keep the original aspect ratio in the enlarged view.

## Design

- **Bold and energetic**: oversized type, strong contrast, punchy motion. The work stays the focus, so nothing competes with a playing video.
- Colors come from Dean's resume. Define them once as Tailwind theme tokens, with no hex values in components:
  - `steel` `#345C72`: primary, large color blocks, buttons with white text
  - `charcoal` `#2A2E30`: dark backgrounds, text on white
  - `white` `#FFFFFF`
  - `steel-light` `#8FB8CE`: a tint of steel, for accents and text on charcoal
  - `whatsapp` `#25D366`: only the WhatsApp button's hover, with charcoal text
- Never put `steel` text on `charcoal`: it is unreadable. Use `steel-light` or white.
- The palette is muted, so the energy comes from scale, cropping and motion, not extra colors.
- Two font families: Archivo (expanded, black) for display, Heebo (from the resume) for text.
- Signature details: headings join like a film splice (`Splice`), and the hero cuts through photos before the showreel. Keep cuts under three per second.
- Scroll motion: Social is a pinned strip that runs sideways as you scroll (`Reel`), other works slide in with the scroll (`Drift`), and photos wipe into view one by one.
- Media zooms out of the clicked tile into the viewer and back into it on closing (`Modal`).
- Music, Montages, Sound and Photography share one width (`frame`), so a 16:9 picture always fits on the screen.
- Animate `transform` and `opacity` only, and respect `prefers-reduced-motion`.
- Design for mobile first. Check 375px, 768px, 1440px and 2560px, plus a phone in landscape.

## Contact

- Phone and WhatsApp: `+972586861415`, displayed as `+972 58-686-1415`
- Email: `deanbarnea1@gmail.com`
- Never publish the home address that appears on the resume.
- Use plain links: `tel:`, `mailto:` and `https://wa.me/<number>` (country code, digits only).
- No contact form.
- Keep a contact action within reach at all times on mobile.

## Deployment

- GitHub Pages, deployed by GitHub Actions on push to `main`
- URL: `https://deanbarnea.github.io/deanba-landing-page/`, so set Vite `base` to `/deanba-landing-page/`. Change it to `/` if a custom domain is added.
- Reference assets through imports or `import.meta.env.BASE_URL`, never with root-absolute paths.

## Done means

- `npm run build` and `npm run lint` pass, and `npm run preview` works under the base path
- Every video plays in a logged-out browser, and every contact link works
- Images are compressed and have alt text; the site works by keyboard; text contrast meets WCAG AA
- Page title, description and social share image are set
