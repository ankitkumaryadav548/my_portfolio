# Sketchbook Portfolio — Ankit Kumar Yadav

A hand-drawn, notebook-themed developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. All doodles and sketchbook layouts are original inline SVGs and CSS, with all copy managed centrally in `src/data/content.ts`.

## Features
- **Hand-drawn Notebook Shell**: Cream ruled paper with inline SVG grain, spiral rings, red margin line, left-side divider tabs (with URL `#hash` sync), and smooth paper-slide transitions.
- **Interactive Robot Mascot (`Bolty`)**: Follows cursor X along the bottom desk, blinks, speaks on click, and reacts to **pet / poke**.
- **8 Notebook Pages**:
  1. **Home**: Intro, taped Polaroid profile frame (with pencil-sketch SVG filter toggle + inline corner editor), and desk doodle.
  2. **About**: Handwritten story, 4-item likes list, rough stack summary, and tilted sticky note.
  3. **Projects**: 5 numbered cards (`Campus Compass`, `NestMate`, `Blood Donation Portal`, `SCMS`, `CivicConnect`) opening focus-trapped notebook modals.
  4. **Training**: `DSA Placement Bootcamp` by LPU with certificate thumbnail modal and jump link to `SCMS`.
  5. **Skills**: Interactive aquarium with bundled `react-icons` technology logos, custom Core CS doodles, category filters, and full Skill Shelf.
  6. **Certifications**: Wooden SVG trophy shelf displaying all uploaded certificates from `public/certifications/`.
  7. **Resume**: Pull-out manila envelope previewing highlights with Google Drive view & PDF download links.
  8. **Contact**: Lined handwritten letter form powered by **EmailJS**, honeypot + 30s cooldown, paper-plane animation, copy-email button, and stamp links.
- **Floating & Calm Mode**: Reusable `<Float>` and `<FloatingDoodles>` layer configurable in `src/config/motion.config.ts`, plus a `calm: on/off` toggle and `prefers-reduced-motion` support.

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Create `.env.local`** from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your EmailJS credentials (see below).

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Edit portfolio content**:
   - Text, links, projects, skills, and certifications live in `src/data/content.ts`.
   - Floating animation speed, doodle count, and parallax live in `src/config/motion.config.ts`.
   - Update `profile.email` and `profile.linkedinUrl` in `src/data/content.ts` with your real email and LinkedIn profile URL.

---

## EmailJS Setup (`write me a letter`)

1. Sign in at [emailjs.com](https://www.emailjs.com/) and create an **Email Service** (e.g. Gmail) → copy your **Service ID**.
2. Create an **Email Template** using these template variables (matching `ContactSection.tsx`):
   - `{{from_name}}` — sender's name
   - `{{from_email}}` — sender's email
   - `{{reply_to}}` — reply-to email
   - `{{to_name}}` — your name
   - `{{message}}` — letter body
   Copy your **Template ID**.
3. Go to **Account → General** and copy your **Public Key**.
4. Add them to `.env.local`:
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

*(`.env.local` is ignored by `.gitignore` and should never be committed.)*

---

## Deploy to Vercel

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Complete sketchbook portfolio"
   git push origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
4. Click **Deploy**.
5. Once live, update `seo.siteUrl` in `src/data/content.ts` to your Vercel domain (e.g. `https://ankit-portfolio.vercel.app`) and push so Open Graph metadata uses your production URL.
