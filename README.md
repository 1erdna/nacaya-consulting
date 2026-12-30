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

The portrait comes from the corporate magazine. The [drone photograph of Cagayan de Oro River and Governor Ysalina Bridge](https://commons.wikimedia.org/wiki/File:CDO_River%2C_Gov._Ysalina_Bridge_drone_%28Cagayan_De_Oro_City%3B_03-19-2026%29.jpg) is by Patrickroque01 via Wikimedia Commons, taken March 19, 2026. The photograph, magazine cover crop and responsive versions are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The original was resized and converted to WebP. CSS crops the photo for each screen and adds gradient overlays. Responsive WebP images are served locally. The menu, section reveals and expandable service descriptions use CSS and vanilla JavaScript. Motion respects the visitor’s reduced-motion preference.

Font licenses are included in `docs/fonts`.
