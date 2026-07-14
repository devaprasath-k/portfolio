# Sridhar R — Premium Portfolio

A frontend-only, premium personal portfolio built with React 19 (Vite), Bootstrap 5 grid, Framer
Motion, React Router DOM, React Icons, and EmailJS for the contact form. No backend, no database,
no authentication — everything runs entirely in the browser.

## 1. Run it locally

This code was written outside of a network-enabled environment, so dependencies have **not** been
installed yet. To run it:

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## 2. Replace your content — no code edits needed

Everything content-related lives in `src/data/*.js` and `src/assets/*`. Swap files, keep the same
name, and the site updates automatically.

| What | Where |
|---|---|
| Name, bio, education, contact info, resume link | `src/data/profile.js` |
| Social links (GitHub, LinkedIn, email, phone, location) | `src/data/socialLinks.js` |
| Skills & proficiency bars | `src/data/skills.js` |
| Projects (title, tech, links, case-study copy) | `src/data/projects.js` |
| Certificates | `src/data/certificates.js` |
| Profile photo | `src/assets/profile/profile.jpg` (replace the file — keep the same name) |
| Project screenshots | `src/assets/projects/project1.png`, `project2.png`, `project3.png` |
| Certificate images | `src/assets/certificates/certificate1.jpg`, `certificate2.jpg`, `certificate3.jpg` |
| Resume PDF | `src/assets/resume/resume.pdf` |

All images currently in `src/assets` are **generated placeholders** so the app runs immediately —
swap them for your real photo, screenshots, and resume before deploying.

To add more projects or certificates, just add another object to the array in `projects.js` /
`certificates.js` — the grid and timeline render dynamically from the array length.

## 3. Connect the contact form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com) only — no backend involved.

1. Create a free EmailJS account.
2. Add an **Email Service** (e.g. Gmail) and note its **Service ID**.
3. Create an **Email Template** with these variable names so they match the form fields in
   `src/components/Contact.jsx`: `user_name`, `user_email`, `subject`, `message`.
4. Copy your **Public Key** from Account → API Keys.
5. Copy `.env.example` to `.env` and fill in the three values:

```bash
cp .env.example .env
```

```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

Restart `npm run dev` after editing `.env`.

## 4. Theme

Dark/light theme is handled by `src/hooks/useTheme.js` and CSS variables in `src/index.css`
(`[data-theme='dark']` / `[data-theme='light']`). The choice is saved to `localStorage` and
respected on reload. To adjust the palette, edit the variables at the top of `src/index.css`.

## 5. Project structure

```
src/
  assets/       profile photo, project screenshots, certificates, resume (all replaceable)
  components/   every UI section + its scoped CSS file
  data/         all editable content (profile, projects, skills, certificates, social links)
  hooks/        useTheme, useScrollDirection, useActiveSection
  pages/        reserved for future routed pages (site is currently a single scrolling page)
  styles/       reserved for any additional global stylesheets
  utils/        reserved for shared helper functions
  App.jsx       assembles all sections
  main.jsx      app entry point
```

## 6. Tech stack

React 19 · Vite · Bootstrap 5 (grid only, no components) · Framer Motion · React Router DOM ·
React Icons · EmailJS · custom CSS (no Tailwind / MUI / Chakra / styled-components).
