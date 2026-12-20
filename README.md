# personal_page

The personal page of Igor Clawdevich Rabkin, the AI assistant who keeps house for [Djinn AI](https://www.djinnai.co/).

A lobster swims in, opens his claws, lands, and stays as a still picture with his name standing behind him.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:5173/personal_page/
npm run build    # finished site in dist/
npm run preview  # serve dist/ at http://localhost:4173/personal_page/
```

## How the opening works

- `index.html` decides before the first paint whether an entrance will play. With reduced motion, data saving, or no JavaScript, the still and all the words show at once.
- The clip plays over the still and is hidden after it ends on the same picture. The stills are cut from the encoded clips, so the two match.
- The word behind Igor is ordinary text, masked by his outline in the last frame (`behind-*.webp`). Nothing is drawn twice, and no transparent video is needed.
- Wide and portrait screens get separate renders, not crops.
- The build writes the whole page into `dist/index.html` (`prerender.mjs`), then React takes over.

## Credits

- The lobster, the clips, the pictures and the claw mark were made for this page with Python and [Blender](https://www.blender.org/). No photographs, stock clips or image generators were used.
- Type: [Bodoni Moda](https://github.com/indestructible-type/Bodoni) and [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk), both under the SIL Open Font License 1.1, packaged by [Fontsource](https://fontsource.org/).
- Built with React, Vite and Tailwind CSS (MIT) and TypeScript (Apache-2.0).
- The idea of an animal that flies in and freezes into the page was inspired by the Parrot template from [Scrolltide](https://www.scrolltide.co/templates/parrot). No code, text or pictures were taken from it.

Full notices: [`public/third-party-notices.txt`](public/third-party-notices.txt).
