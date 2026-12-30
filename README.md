# Ponnawada Durga Prasad — AI & Data Science Portfolio

A modern, responsive personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons** for **Ponnawada Durga Prasad** (B.Tech — Artificial Intelligence & Data Science).

## Folder Structure

```text
├── index.html                  # SEO metadata, Google Fonts, root mount
├── vite.config.js              # Vite configuration (relative base for GitHub Pages / Vercel / Netlify)
├── package.json
├── public/
│   ├── favicon.svg             # Custom gradient monogram favicon
│   └── resume.pdf              # Placeholder resume PDF (replace with your official resume)
└── src/
    ├── main.jsx                # React entry point
    ├── index.css               # Tailwind v4 setup, theme tokens, glassmorphism & animations
    ├── App.jsx                 # Main page assembly
    ├── data/
    │   └── portfolio.js        # Single source of truth for all content & editable placeholders
    ├── hooks/
    │   ├── useActiveSection.js # Navbar scroll-spy hook
    │   └── useReveal.js        # Scroll-triggered reveal animation hook
    └── components/
        ├── NeuralBackground.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Education.jsx
        ├── Skills.jsx
        ├── Internship.jsx
        ├── Certifications.jsx
        ├── Projects.jsx
        ├── ResumeSection.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── SectionHeader.jsx
        └── Reveal.jsx
```

## Getting Started Locally

```bash
npm install
npm run dev
```

To build the production bundle (outputs to `dist/`):

```bash
npm run build
npm run preview
```

## Customizing Placeholders

1. **GitHub & LinkedIn links:** Edit `PROFILE.socials` in `src/data/portfolio.js`.
2. **Real projects:** Replace the 3 placeholder entries in `PROJECTS` inside `src/data/portfolio.js` with your real project titles, descriptions, tech tags, and GitHub URLs.
3. **Resume PDF:** Replace `public/resume.pdf` with your official exported resume PDF (keep the filename `resume.pdf`, or update `PROFILE.resume` in `src/data/portfolio.js`).
4. **Contact form backend (optional):** The contact form is currently frontend-only and lets visitors launch their email client with a pre-filled message. To accept direct submissions later, connect a form service such as Formspree or EmailJS in `src/components/Contact.jsx`.
5. **Email verification note:** Please double-check the spelling of `ponnawadaduragprasad@gmail.com` in `src/data/portfolio.js` before publishing.

## Deployment

### Vercel
1. Push this project to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.

### Netlify
1. Push this project to GitHub.
2. Import the repository in [Netlify](https://www.netlify.com/).
3. Build Command: `npm run build`, Publish Directory: `dist`.

### GitHub Pages
Because `vite.config.js` uses `base: './'`, assets and `resume.pdf` resolve cleanly under repository subpaths (`https://<username>.github.io/<repo>/`). Build with `npm run build` and publish the `dist/` folder via GitHub Actions or the `gh-pages` branch.
