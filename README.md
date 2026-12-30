# Nacaya Public-SectoralDev Consulting

Professional website for Dr. Ian Mark Q. Nacaya, CESE. The site includes his public profile, legislative portfolio, three consulting pillars and 12 thematic areas, research, and N Insights columns.

[Website](https://ian-nacaya.ableowl9.chatgpt.site) · [GitHub Pages](https://1erdna.github.io/nacaya-consulting/)

## Development

Edit the page templates in `build.js` and the pillar, thematic area and publication entries in `data.json`. Styles and browser behavior live in `docs/style.css` and `docs/ui.js`.

```sh
node build.js
python3 -m http.server 8000 --directory docs
```

Open [localhost:8000](http://localhost:8000). No package installation is required.

## Publishing

GitHub Pages serves `/docs` on the `main` branch. Commit the regenerated pages alongside template changes. The ChatGPT Sites deployment is managed separately.

Contact actions prepare an email in the visitor’s mail app. The website has no submissions database. Keep private records out of the repository and use only the public PDFs for downloads.

The two-page executive résumé is in `docs/Executive-Resume.pdf`. The 12-page December 2026 corporate magazine uses the existing `docs/Firm-Profile.pdf` link.

The cover landscape and portrait come from the corporate magazine. Responsive WebP images are served locally. The menu, section reveals and expandable service descriptions use CSS and vanilla JavaScript. Motion respects the visitor’s reduced-motion preference.

Font licenses are included in `docs/fonts`.
