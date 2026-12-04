# Ashwath Hospital — Website

React + Vite + Tailwind CSS v4. Eight pages, fully responsive, built from the
hospital's own photographs and credentials.

---

## Running it

```bash
npm install     # once
npm run dev     # http://localhost:5188
npm run build   # production build into dist/
npm run preview # serve the production build locally
```

Port 5173 is taken by another project on this machine (it binds IPv6 loopback
only, so `localhost:5173` reaches that app instead). `vite.config.js` pins
this site to **5188**.

---

## Two rules this project follows

Both are enforced by how `src/data/site.js` is written. Please keep them.

### 1. No prices, anywhere

Nothing on the site quotes a fee. Health checks describe what they cover and
send the visitor to reception. There is deliberately no `price` field in
`HEALTH_CHECKS` — please do not add one back.

### 2. Nothing invented

Every claim on the site is verifiable from the hospital's signage, equipment
or the consultants' credentials. The figures in `STATS` are real and countable
(24 x 7 cover, 6 specialities, 4 floors, 2 resident consultants).

Visitor counts and dated blog articles were dropped rather than fabricated.

The home page carries a patient testimonials section, but the three quotes in
it are still placeholders — they read "Your patient's own words will appear
here", which is plainly a slot to fill rather than a review. **Do not replace
them with invented quotes:** publishing fabricated patient testimonials
misleads patients and breaches medical advertising norms.

To fill them, edit `TESTIMONIALS` in `src/data/site.js`:

1. Replace `quote`, `name`, `role` and `initial` with a real review you have
   written consent to publish, and adjust `rating` (1–5).
2. Set `placeholder: false` on it.
3. Emptying the array removes the section from the page entirely.

The star ratings on the cards are a design element and always show. The
**average-rating badge** above the cards is different — it states a countable
fact ("5.0 from 3 patient reviews"), so it stays hidden until at least one
entry has `placeholder: false`. It then appears on its own.

---

## Please confirm before launch

| What | Currently says | Why it matters |
| --- | --- | --- |
| **OPD hours** | **Mon–Sat 9:00 AM–8:00 PM, Sunday 9:00 AM–1:00 PM** | Taken from the design artwork, not from you. **Patients turn up on the strength of these — please check them.** |
| PIN code | missing from the address | Improves map accuracy and postal delivery |
| Emergency number | same as reception (`+91 77738 88365`) | If casualty has a separate line, set `emergencyPhone` / `emergencyHref` |

Emergency and casualty is stated as 24 x 7 throughout, which matches the
hospital's own signage.

### Address and map links

The address lives in `SITE.addressLines` (`src/data/site.js`):

> Ashwath Hospital, Door No. 46-13-14/1, Opposite West Gate of Gandhi Park,
> Danavaipeta, Rajahmundry, Andhra Pradesh

All three map links are **derived from one `MAPS_QUERY` constant** in that
same file, so the address is only written once:

- `SITE.mapsUrl` — opens the hospital in Google Maps
- `SITE.mapsEmbedUrl` — the `<iframe>` on the home and contact pages
- `SITE.directionsUrl` — turn-by-turn directions, used by "Get Directions"

Change `MAPS_QUERY` and every link follows. If you want the pin to land on an
exact point rather than a search result, replace the query with coordinates
(`"17.0005,81.7800"` style).

---

## Still to supply

Search `src/data/site.js` for `// TODO`:

| What | Current placeholder |
| --- | --- |
| Email | `info@ashwathhospital.com` |
| Social links | `social.facebook` / `.instagram` / `.youtube` |

### Doctor portraits

No portraits were supplied, so each consultant shows a branded initials panel
(`VS`, `DM`). To swap in a photo:

1. Put the file in `public/img/` (e.g. `dr-sattibabu.jpg`).
2. In `src/data/site.js`, change that doctor's `photo: null` to
   `photo: "/img/dr-sattibabu.jpg"`.

Portrait orientation, roughly 4:5, works best.

### The "quick tour" pill

The About photograph carries a pill that the reference design showed as a
play button reading "Take a quick tour". There is no walkthrough video, so a
play triangle would promise one that does not exist. While `TOUR.tourUrl` in
`src/data/site.js` is `null` the pill shows a building icon, reads "See
inside our hospital" and links to the facilities gallery. Set `tourUrl` to a
real video link and it becomes the play button from the design automatically.

### About statistics

Figures shown on the site are true and countable.

- `ABOUT_STATS` — 4 floors, laminar OT, NICU & PICU, 24/7 casualty. The
  reference had "100+ Beds" and "50K+ Patients Treated" in slots two and
  three; both are unknown, so those slots carry capabilities instead.
- `DOCTOR_STATS` — 2 consultants, M.S & DNB, 6 departments, patient-centered.
  The reference had "15+ Years of Combined Experience" in slot two; neither
  consultant's years in practice are on record, so it carries their
  post-graduate qualifications instead.

Send the real bed count and patients-treated figures and they drop straight
into `ABOUT_STATS` in `src/data/site.js`.

---

## Design system

**One accent colour, with two exceptions.** `src/index.css` defines a single
medical blue (`accent-*`), a neutral ramp (`ink-*`), and white. Red
(`alert-*`) appears only where it carries meaning — the emergency call-out,
and form errors.

The exceptions are the department cards and the small icon circles in the
About, Doctors and Finding Us sections, where the approved designs give each
item its own soft tint. Those live on `tint` (and `wash` for departments) in
`src/data/site.js`. To go back to a
single hue, set every `tint` to `"bg-accent-50 text-accent-500"` and every
`wash` to `"from-accent-100"`.

Type is Poppins for headings, Inter for body.

---

## Navigation

`NAV` in `src/data/site.js` is what shows in the header and mobile drawer —
six links, kept short so the row reads at a glance. **Health Checks** and the
**Patient Guide** are not in it; they stay reachable from the footer.

`ROUTES` lists every page the app serves, including those two. It drives the
browser tab title and decides where the header may sit transparently, so a
page must be listed there even when it is absent from `NAV`. Adding a page
means adding it to `ROUTES`; adding it to `NAV` as well is optional.

---

## Content

**Consultants** — credentials exactly as supplied by the hospital:

- Dr. Vundavalli Sattibabu — M.B.B.S, M.S (P.G.I.M.S ROHTAK) — General and
  Advanced Laproscopic Surgeon — Reg. No. 115851
- Dr. Duggirala Madhavi — M.B.B.S, DNB PAEDIATRICS — Paediatrician and
  Neonatologist — Reg. No. 115876

**Departments** — the six the hospital runs: General and Laproscopic Surgery,
Paediatrics, Obstetrics and Gynecology, Orthopedics, General Medicine,
Paediatric Surgery.

> Note: "Laproscopic" matches the spelling on the hospital's own signage and
> the brief. The usual medical spelling is "Laparoscopic". Change
> `DEPARTMENTS` and `DOCTORS` in `src/data/site.js` if you want the latter.

---

## Images

`operation-theatre.jpg` and `building-exterior.jpg` were supplied later and
sit in `public/img/` alongside the rest. (The first arrived as
`Opeartion theatre.jpg` — renamed, because a space in a filename has to be
URL-encoded and the typo would have been permanent in the path.)

The 36 originals are preserved untouched in `photos-original/` (excluded from
git and from the build). Web copies live in `public/img/` — renamed
descriptively, EXIF-rotated, resized to 1600px on the long edge and
compressed. That took the image payload from **200 MB to 7.6 MB**. Three
images also have an `@2x` version at 2400px for banner use.

The hero artwork you supplied (`herosectionimage.png`, 2.4 MB) was converted
to `public/img/hero-bg.jpg` (309 KB) plus a smaller `hero-bg-sm.jpg` (114 KB)
served to phones. The original PNG is kept in `photos-original/`.

---

## Structure

```
src/
  data/site.js            <- ALL editable content lives here
  components/
    Hero.jsx               full-bleed hero with the emergency card
    QuickStrip.jsx         divided shortcut strip under the hero
    DepartmentsSection.jsx heading on a photo band + the card grid
    DepartmentGrid.jsx     department cards (curved photo, numbered index)
    AboutSection.jsx       bleed photo with arc, tour pill, figures bar
    TheatreSection.jsx     dark band for the laminar theatre
    DoctorsSection.jsx     consultants heading, cards and figures bar
    DoctorCards.jsx        consultant cards (portrait, credentials, actions)
    HealthChecks.jsx       health check cards (no prices; /health-packages
                           page only - not on the home page)
    FacilitiesSection.jsx  floor-by-floor explorer + highlight cards
    Testimonials.jsx       patient quotes (sample-aware, see note above)
    LocationSection.jsx    finding us: access points, hours, map, address
    CtaBand.jsx            closing call to action
    Header.jsx / Footer.jsx / AppointmentModal.jsx
    Logo.jsx               hospital mark, redrawn as SVG
    Icons.jsx / ui.jsx     icon set and shared primitives
  pages/                   Home, About, Departments, Doctors, Facilities,
                           HealthPackages, PatientGuide, Contact, NotFound
```

---

## Forms

There is no server behind the site, so the appointment modal, the contact form
and the newsletter field validate input and then hand the details to the
visitor's email client via a pre-filled `mailto:` link.

To wire up a real backend later, replace the body of `submit()` in
`src/components/AppointmentModal.jsx` and `src/pages/Contact.jsx` with an API
call — nothing else needs to change.

---

## Deploying

Build output is `dist/`. The site uses client-side routing, so the host must
serve `index.html` for unknown paths:

- **Netlify / Vercel / Cloudflare Pages** — `public/_redirects` handles it.
- **Apache** — `public/.htaccess` handles it.
- **Nginx** — add `try_files $uri $uri/ /index.html;`

`vite.config.js` sets `base: '/'`, which assumes the domain root. To host in a
subfolder, change `base` and update the image paths in `src/data/site.js`.

---

## Notes

- Accessibility: skip link, keyboard-trapped modal, visible focus rings,
  labelled form fields, and `prefers-reduced-motion` respected throughout.
- The logo was redrawn as SVG from the building signage, so it stays sharp at
  any size. It is also the favicon (`public/favicon.svg`).
- Department service lists were written from the hospital's signage and
  equipment. Please have a clinician review them before launch.
