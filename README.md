# Ajay Sharma — Portfolio

A premium, recruiter-focused portfolio site for **Ajay Sharma**, Senior Workforce Management (WFM) Analyst.
Built with plain HTML, CSS and JavaScript — no build step, no framework, no dependencies to install.

**Live areas covered:** hero, about, experience timeline, WFM expertise, skills, services, certifications,
education, and a contact section — plus a floating WhatsApp button and a downloadable resume.

## ✨ Highlights

- Mobile-first, fully responsive (320px → 1440px+)
- Dark / light theme toggle (remembers your choice)
- Animated KPI counters, skill bars, and scroll reveals
- Semantic HTML5, ARIA labels, visible focus states, `prefers-reduced-motion` support
- SEO-ready: meta tags, Open Graph, Twitter card, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`
- Zero dependencies — just open `index.html` or deploy as a static site

## 📁 Project structure

```
.
├── index.html            # All page markup and sections
├── css/
│   └── style.css         # Design tokens, layout, responsive rules
├── js/
│   └── script.js         # Theme toggle, nav, counters, form validation
├── assets/
│   ├── favicon.svg
│   ├── og-cover.svg
│   └── Ajay_Sharma_Resume.pdf
├── robots.txt
├── sitemap.xml
└── README.md
```

## 🚀 Running locally

No build tools needed. Any of these work:

```bash
# Option 1 — just open it
open index.html

# Option 2 — simple local server (recommended, avoids some browser file:// restrictions)
python3 -m http.server 8080
# then visit http://localhost:8080
```

## 🌐 Deployment

### GitHub Pages
1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

### Netlify
1. Drag and drop this folder into [app.netlify.com/drop](https://app.netlify.com/drop), **or**
2. Connect the GitHub repo → build command: *(none)* → publish directory: `.`

### Vercel
1. `npx vercel` from this folder, or import the GitHub repo at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other**. Output directory: `.`

> After deploying, update the `og:url`, `canonical`, and `sitemap.xml` URLs to your real domain.

## 📝 Customizing

- **Colors / fonts / spacing** — edit the CSS custom properties at the top of `css/style.css`.
- **Copy & sections** — edit `index.html` directly; each section is clearly commented.
- **Contact form** — the form validates client-side only. Wire it to a backend (e.g. Formspree, Netlify Forms)
  by updating the `fetch()` call noted in `js/script.js`.
- **Resume** — replace `assets/Ajay_Sharma_Resume.pdf` with an updated version (keep the same filename, or
  update the link in `index.html`).

## 🔮 Future enhancements

Blog section, multilingual support, CMS integration, analytics, downloadable case studies, chatbot.

## 📄 License

MIT — see [LICENSE](LICENSE).
