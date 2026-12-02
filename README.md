<div align="center">

# Focus.Frame

**A responsive landing page for a photography school, built from a Figma design
with semantic HTML, modern CSS and a small amount of vanilla JavaScript.**

[**Live demo**](https://mrkorzun.github.io/Focus.Frame/) ·
[Report an issue](https://github.com/mrkorzun/Focus.Frame/issues)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?logo=postcss&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

[![Focus.Frame preview on desktop and phone](docs/preview.jpg)](https://mrkorzun.github.io/Focus.Frame/)

</div>

---

## About the project

Focus.Frame is a one-page website for a photography school. The goal was to
practise front-end work the way it happens on a real team: take a design and a
written specification, break them into sections, build them mobile-first, keep
the markup accessible and ship through an automated pipeline.

|             |                                                                   |
| ----------- | ----------------------------------------------------------------- |
| **Type**    | Landing page, static site                                         |
| **Role**    | Front-end development: layout, interactions, build and deployment |
| **Design**  | Figma: 1440, 1280, 768 and 375px screens, menu states, UI kit     |
| **Layouts** | Fluid from 320px; breakpoints at 375, 768, 1280 and 1440px        |

## Skills demonstrated

- **Design to code:** several Figma screen sizes turned into one consistent,
  mobile-first page.
- **Semantic markup:** a clear document structure, native elements and forms.
- **Modern CSS:** layout, design tokens and animation without a framework.
- **Vanilla JavaScript:** interactive behaviour without UI libraries.
- **Performance:** images adapted to each screen and loaded when needed.
- **Delivery:** a build pipeline and automatic deployment.

## Mobile experience

<p align="center">
  <img src="docs/mobile.jpg" width="260" alt="Focus.Frame on a phone" />
  &nbsp;&nbsp;
  <img src="docs/mobile-menu.jpg" width="260" alt="Mobile slide-in menu" />
</p>

## Challenges and solutions

| Challenge | Solution |
| --- | --- |
| Photos worked in development but were missing from the production build. | Traced it to asset paths inside HTML partials, which resolve from the page that includes them. Corrected the paths and checked the built output. |
| Content widths drifted from the design between breakpoints. | Switched to `border-box` and redefined the container for every breakpoint. |
| The CSS validator reported parse errors that were not visible in the source. | Found that the build step produced invalid rules from nested media queries on grouped pseudo-elements, and rewrote the affected styles. |
| The background grid turned white on tablet and mobile. | The exported images had an opaque fill. Regenerated them from vector sources with transparency, including retina versions. |
| Large hero photos slowed down loading. | Converted them to WebP: the largest one went from about 1 MB to under 100 KB. |
| A mobile menu needs focus handling, `Esc` support and a backdrop. | Used the native `<dialog>` element instead of rebuilding this behaviour by hand, and locked page scroll with `:has()`. |
| Each screen size needs its own image crop. | Delivered photos through `<picture>` with a source per breakpoint, so nothing is stretched. |
| The running headline left empty gaps between loops. | Duplicated the content and animated the track by exactly half of its width. |

## Tech stack

| Area | Tools |
| --- | --- |
| Markup | HTML5, `<picture>` / `srcset`, `<dialog>`, SVG sprite |
| Styles | Native CSS: Grid, Flexbox, custom properties, nesting, `:has()`, scroll snapping |
| Scripts | JavaScript (ES modules) |
| Build | Vite 5, [vite-plugin-html-inject](https://www.npmjs.com/package/vite-plugin-html-inject), [vite-plugin-full-reload](https://www.npmjs.com/package/vite-plugin-full-reload) |
| CSS processing | PostCSS, [postcss-sort-media-queries](https://www.npmjs.com/package/postcss-sort-media-queries) |
| Tooling | Prettier, EditorConfig, Git |
| Delivery | GitHub Actions, GitHub Pages: every push to `main` is built and published |

No frameworks, CSS preprocessors or UI libraries.

## Accessibility

- Text labels for icon-only links and buttons, with the menu state announced.
- Hover and keyboard focus states on navigation and buttons.
- Alternative text for meaningful images and star ratings; decorative images are
  skipped by screen readers.
- The running headline stops for users who prefer reduced motion.

## Project structure

```text
Focus.Frame
├── .github/workflows/  # build and deploy to GitHub Pages
├── docs/               # images used in this README
├── src/
│   ├── css/            # one stylesheet per section plus base styles
│   ├── img/            # raster images and the SVG sprite
│   ├── partials/       # HTML sections included into index.html
│   ├── public/         # favicon
│   ├── index.html
│   └── main.js         # mobile menu and header behaviour
├── vite.config.js
└── package.json
```

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/mrkorzun/Focus.Frame.git
cd Focus.Frame
npm install
npm run dev
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Author

**Mario Korzun**, front-end developer

[GitHub](https://github.com/mrkorzun) ·
[LinkedIn](https://www.linkedin.com/in/mrkorzun)

## License

Released under the [MIT License](LICENSE).

---

<sub>This is a learning project. The design is used for educational purposes
only.</sub>
