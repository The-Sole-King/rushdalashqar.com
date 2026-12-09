# rushdalashqar.com

Personal portfolio and NFC digital business card for Rushd Alashqar. Version 1.

| URL | What it is |
| --- | --- |
| `rushdalashqar.com` | Full portfolio |
| `rushdalashqar.com/connect` | Digital business card (the NFC card and QR code open this) |
| `rushdalashqar.com/resume` | Résumé preview and download |
| `rushdalashqar.com/rushd-alashqar.vcf` | "Save contact" file, generated from `profile.ts` |

**Stack:** [Astro](https://astro.build) (static HTML), TypeScript, Tailwind CSS 4, Lucide icons.
Hosted free on GitHub Pages. No backend, no tracking, no API keys.

> ⚠️ **Never break `/connect`.** It's printed on a physical card. Any future version of this site,
> on any host, must serve or redirect `/connect`. See "Replacing the whole site" below.

---

## 1. Edit your content (no UI code needed)

Everything lives in `src/data/`:

| File | Change it to… |
| --- | --- |
| `profile.ts` | Update your name, title, headline, bio, phone, email, LinkedIn, GitHub, photo or "open to internships" badge |
| `projects.ts` | Add or edit a project (copy an existing object) |
| `experience.ts` | Add or edit a job, team or role |
| `skills.ts` | Change your skills |
| `certifications.ts` | Add a certification (put the verification link in `url`) |
| `education.ts` | Change your degree or courses |

- **New résumé:** replace `public/resume/Rushd_Alashqar_Resume.pdf` and keep the same file name.
- **Photo:** save a square image as `public/images/profile.jpg`, then set `photo: '/images/profile.jpg'` in `profile.ts`.
- **Social preview image and icons:** after changing your name or title, run `node scripts/generate-images.mjs`.
  It needs Playwright: `npm i -D playwright && npx playwright install chromium`.

## 2. Run locally

Install [Node.js](https://nodejs.org) 22 LTS, then:

```bash
npm install
npm run dev        # http://localhost:4321 (live reload)
npm run build      # production build into dist/
npm run preview    # serve dist/ to test the real build
```

## 3. Put it on GitHub

1. On GitHub, create a new **public** repository named `rushdalashqar.com`. Don't add a README.
2. Then, in this folder:

```bash
git remote add origin https://github.com/The-Sole-King/rushdalashqar.com.git
git branch -M main
git push -u origin main
```

## 4. Turn on GitHub Pages

1. Open the repo → **Settings → Pages** → **Source: GitHub Actions**.
2. Every push to `main` now builds and deploys the site through `.github/workflows/deploy.yml`.
   Watch it run in the **Actions** tab (about 1 minute).
3. Still in **Settings → Pages → Custom domain**, enter `rushdalashqar.com` and save.
   `public/CNAME` already contains this domain.

## 5. Point the Porkbun domain at GitHub (DNS)

Porkbun → **Domain Management** → `rushdalashqar.com` → **DNS**.

1. **Delete** Porkbun's default parking records: the `ALIAS`/`CNAME` records pointing to `pixie.porkbun.com` or `uixie.porkbun.com`.
   If you set up email forwarding, **keep its `MX` and `TXT` records.**
2. **Add** these records:

| Type | Host | Answer |
| --- | --- | --- |
| A | *(blank)* | `185.199.108.153` |
| A | *(blank)* | `185.199.109.153` |
| A | *(blank)* | `185.199.110.153` |
| A | *(blank)* | `185.199.111.153` |
| AAAA | *(blank)* | `2606:50c0:8000::153` |
| AAAA | *(blank)* | `2606:50c0:8001::153` |
| AAAA | *(blank)* | `2606:50c0:8002::153` |
| AAAA | *(blank)* | `2606:50c0:8003::153` |
| CNAME | `www` | `the-sole-king.github.io` |

3. **Recommended:** verify the domain on GitHub so nobody else can attach it to their own Pages site.
   Go to GitHub **profile Settings → Pages → Add a domain**. GitHub gives you a `TXT` record; add it in Porkbun.

DNS usually takes minutes, but can take up to 24 hours. Check progress at https://dnschecker.org.

## 6. HTTPS

When GitHub shows "DNS check successful", tick **Enforce HTTPS** in **Settings → Pages**.
The certificate is free and renews automatically. If the box is greyed out, wait 15–60 minutes and reload.

## 7. Professional email (free)

Porkbun → domain → **Email Forwarding** → forward `contact@rushdalashqar.com` to your Gmail.
To *send* from that address too, set up Gmail's "Send mail as" with an SMTP service.
That part is optional and usually not free, so check prices first.

## 8. Test on real phones

Check each of these on an **iPhone** (Safari) and an **Android** phone (Chrome):

- [ ] `rushdalashqar.com/connect` loads fast, and all buttons are visible without much scrolling
- [ ] **Save contact** opens the "add contact" screen with your name, phone, email and links
- [ ] **Call** opens the dialer; **Email** opens the mail app
- [ ] **Résumé** opens the PDF; **Download PDF** saves it
- [ ] LinkedIn and GitHub open the right profiles
- [ ] Dark and light mode both look right
- [ ] Sharing the homepage link in iMessage or LinkedIn shows the preview image

## 9. QR code

`print/qr-connect.svg` (vector, for the printer) and `print/qr-connect.png` both point to
`https://rushdalashqar.com/connect?src=qr`. It's a plain static QR code that never expires.
Don't use "dynamic QR" services, because they can expire or start charging.
**Scan it with your phone before you print.**

## 10. Program the NFC card

1. Make sure the card is **blank or rewritable** (NTAG213, NTAG215 or NTAG216). Avoid cards locked to a vendor's own redirect URL or subscription.
2. Install **NFC Tools** (free, iOS and Android) → **Write** → **Add a record** → **URL/URI**.
3. Enter: `https://rushdalashqar.com/connect`
4. Tap **Write** and hold the card to the back of your phone (on iPhone, near the top edge).
5. Test by tapping the card with an iPhone *and* an Android phone. iPhone XS and newer read NFC links without an app.
6. Only once everything works, you *may* lock the tag (NFC Tools → Other → Lock tag) so nobody can overwrite it.
   **Locking is permanent.** Leaving it unlocked is fine too.

## 11. Update the site later

Edit files → `git add -A && git commit -m "Update projects" && git push`. It goes live in about 1 minute.

## 12. Replacing the whole site (Version 2 and beyond)

The domain, the NFC card and the QR code don't depend on this code. To swap in a site you write yourself:

1. Build the new site with any framework, on any host (GitHub Pages, Netlify, Cloudflare Pages, Vercel…).
2. **Keep these URLs working:** `/connect`, `/resume`, and ideally `/rushd-alashqar.vcf`.
   Either recreate the pages, or add redirects (e.g. a `_redirects` file on Netlify or Cloudflare) from `/connect` to wherever the new card lives.
3. Same GitHub repo: replace the contents and push.
   New host: change the DNS records in Porkbun to the new host's values. The domain stays yours.
4. Tap the NFC card and scan the QR code again to confirm.

---

## How it's built

```
src/
  data/          ← all content (edit these)
  components/    ← one file per section: Hero, About, Projects, Experience, Skills…
  layouts/Base.astro  ← <head>: SEO, Open Graph, theme, shared scripts
  pages/         ← each file is a URL: index, connect, resume, 404, the vCard
  lib/vcard.ts   ← builds the contact file from profile.ts
  styles/global.css   ← design tokens (colours, fonts) + reusable classes
public/          ← copied as-is: résumé, icons, og.png, CNAME, robots.txt
print/           ← QR code for the physical card (not published)
```

- **Why Astro:** every page is pre-built HTML (`/connect/index.html`), so direct links work on any static host.
  Pages load fast with almost no JavaScript, and search engines see real content.
  A React single-page app on GitHub Pages would return a 404 for `/connect`.
- **Design tokens:** the colours are CSS variables in `global.css` (`--bg`, `--accent`, …), and light mode just swaps the values.
  Change `--accent` to rebrand the whole site.
- **Interactivity:** small vanilla-TypeScript `<script>` tags inside components. Theme toggle, mobile menu, project filter,
  copy buttons, scroll reveal, and a terminal Easter egg (press <kbd>`</kbd> on the homepage).
- **Accessibility:** semantic sections and headings, a skip link, keyboard-friendly controls, visible focus rings, `aria` labels on icon buttons,
  and `prefers-reduced-motion` support.
- **SEO:** titles and descriptions, canonical URLs, Open Graph and Twitter cards, `sitemap-index.xml`, `robots.txt`, and Person structured data.

### Ideas to build yourself

- Project detail pages (`src/pages/projects/[slug].astro`) with screenshots
- A blog using Astro content collections (Markdown posts)
- Privacy-friendly analytics, e.g. Cloudflare Web Analytics or GoatCounter (both free)
- Replace the Astro components with React ones, to practice for your Version 2
