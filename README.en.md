# Orbital Gallery Template

![Orbital Gallery Template cover showing the orbital gallery, carousel and project details dialog.](docs/images/orbital-gallery-template-cover.png)

[Documentação em português](README.md)

An Astro project gallery with orbiting cards, animated centre previews and native project dialogs. The same cards automatically become a carousel when there are fewer projects or less space. Extracted from the DG Labs gallery by **Daniel Garcia**, with entirely fictional examples and an MIT licence.

## Quick start

Requires Node.js **22.12 or later** and npm.

```bash
git clone https://github.com/dangarcia71/orbital-gallery-template.git
cd orbital-gallery-template
npm ci
npm run dev
```

Open the address printed by Astro. To choose another port: `npm run dev -- --port 4324`.

Alternatively, choose **Use this template → Create a new repository** on GitHub to start your own repository without this project's history.

## Included

- Ten fictional projects, each with a cover and two secondary images.
- A rotating 2D ellipse, subtle floating and centre previews on hover or keyboard focus.
- Click, Enter or Space opens the complete project dialog. Close, Escape or a backdrop click returns focus to the original card.
- Category filters, counts, pause/resume and offscreen motion pausing.
- Carousel side controls, position indicator, arrow keys, Home/End and touch swipes.
- Light/dark themes, reduced motion, PT-PT and en-GB.
- Working project pages and readable project links when JavaScript is unavailable.
- Examples with the full collection, few projects, one project, an empty gallery, more than twelve projects and two independent instances.

In the complete gallery, ten cards follow the orbit and leave the centre open for the introduction.

![Ten fictional projects arranged in an orbit around the central introduction.](docs/images/galeria-orbital-completa-pt.png)

There is no React, animation library, remote service, backend, external font or account to configure. Astro and its development tools are npm dependencies; browser interactions use native APIs.

## Replace the examples

**Edit [`src/data/projects.ts`](src/data/projects.ts).** It contains the shared interface copy, category/status labels and projects. One record feeds both languages, cards, dialogs and individual pages.

1. Set a unique URL-safe `slug` and a `title`.
2. Choose `category` and `status` keys from `galleryConfig`, or add new keys with both translated labels.
3. Edit `description`, `tags`, `imageNote` and `details` in both languages. `stack` is the technology list, separate from topic tags.
4. Put your images in `public/images/projects/` and change `cover` and `gallery`. Use paths such as `/images/projects/my-project.webp`, without `public`.
5. Supply actual `width` and `height` values and meaningful `alt.pt` and `alt.en`. Only the cover appears in the orbit/carousel; secondary images belong to the details.

```ts
{
  slug: 'my-project',
  title: 'My project',
  category: 'application',
  status: 'published',
  description: { pt: 'O problema que resolve.', en: 'The problem it solves.' },
  tags: [{ pt: 'Educação', en: 'Education' }],
  stack: ['Astro', 'TypeScript'],
  imageNote: { pt: 'Contexto das imagens.', en: 'Image context.' },
  cover: {
    src: '/images/projects/my-project.webp', width: 1200, height: 750,
    alt: { pt: 'Descrição da capa.', en: 'Cover description.' },
  },
  gallery: [],
  details: [{ pt: 'Contexto e decisões.', en: 'Project context and decisions.' }],
}
```

Add/remove objects in `projects`; no component edits or hand-written project routes are needed. Empty galleries, empty tag lists and `gallery: []` are supported. All included projects and SVG interfaces are fictional, not claims about real products or client work.

Opening a card shows its secondary images, description, topics and link in the native `dialog`.

![Details dialog for the fictional Lumina Tasks project, with images, description and link.](docs/images/detalhes-projeto-lumina-tasks-pt.png)

## Integrate into Astro

See [the integration guide](docs/INTEGRATION.md) for the complete file list and link adaptation.

```astro
---
import OrbitalGallery from './OrbitalGallery.astro';
import { getProjects } from '../data/projects';
---
<OrbitalGallery language="en" projects={getProjects('en')} id="portfolio" />
```

| Prop | Default | Purpose |
|---|---|---|
| `projects` | Required | Already translated `GalleryProject[]` |
| `language` | `pt` | `pt` or `en` |
| `id` | `work-gallery` | Unique per page; give each instance a different value |
| `orbitPeriod` | `64` | Seconds per revolution; choose a positive, slow value |

## Layout rules

The orbit needs **6–12 distinct projects**, **1120 px of usable gallery width**, and browser support for the motion path. All other cases use the carousel, including category filters with fewer than six projects. Cards are never duplicated to fill a circle.

Hovering over or focusing a card brings that project closer to the centre for a preview.

![An enlarged project card in the centre of the orbital gallery.](docs/images/galeria-orbital-projeto-em-destaque-pt.png)

With more than twelve projects, the carousel shows one central project at a time with navigation controls.

![Carousel with a central project and controls for browsing thirteen projects.](docs/images/carrossel-mais-de-doze-projetos-pt.png)

With only one project, the same layout remains without suggesting that other cards are available.

![Carousel showing one project with disabled navigation controls.](docs/images/carrossel-projeto-unico-pt.png)

Reduced motion removes continuous rotation, floating and non-essential travel animations. Mobile uses the carousel with touch, button and keyboard controls. Keep the 1120 px threshold in `src/lib/layout.ts` aligned with the CSS container query if you modify the geometry.

## Theme and deployment

Change colours and fonts in [`src/styles/theme.css`](src/styles/theme.css). The component has its own defaults and accepts inherited `--gallery-*` variables; it does not depend on Labs styles.

```bash
npm run check
npm test
npm run build
npm run test:site
npm run preview
```

Publish the **contents** of `dist/` to a static host. Production needs no Node server. For subdirectory hosting, set `base` in `astro.config.mjs`, for example `base: '/orbital-gallery-template'`, then rebuild. Local demo paths follow this setting. For GitHub Pages, also set `site` and use your preferred static deployment process. Creating the repository does not automatically publish a live demo.

The reusable files are `src/components/OrbitalGallery.astro`, `Icon.astro`, `src/scripts/{orbital-gallery,project-carousel}.ts`, `src/lib/{layout,carousel,urls}.ts`, `src/types.ts`, `src/data/projects.ts` and `src/styles/orbital-gallery.css`, plus your image files. The rest of the starter provides the demonstration pages and documentation.

## Accessibility and scope

This is an **Astro component** with a complete static demonstration, not a React/Vue package or Web Component. Other stacks require adapting the renderer or embedding the static demo. The project-information window is a native `dialog`, not a contact form.

Only a visual layer travels to the centre; the original interactive anchor stays put, avoiding hover flicker and duplicated focusable controls. Dialogs support focus management, Escape, backdrop closing and return focus. The build remains readable through project links when JavaScript is disabled.

Automated tests cover layout rules and demo data. Real interaction confirmation requires a browser; see [docs/VALIDATION.md](docs/VALIDATION.md) for this version's final results and limits.

## Licence

MIT © 2026 **Daniel Garcia**. Use, modify and distribute the code and fictional assets while retaining the licence notice. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md). Dependencies retain their own licences.
