# Portfolio performance and release checklist

Checked on 8 December 2026 against the local static export. No deployment was made.

## Root causes and fixes

- [x] Hidden app windows no longer mount all eight image galleries and Markdown renderers during sign-in. Window content loads only when opened and lives in a separate JavaScript chunk.
- [x] Pointer movement updates the ring directly on an animation frame instead of rerendering the React desktop for every mouse event. Touch devices do not install the custom cursor listener.
- [x] App windows respond on click; the delayed 420 ms hop was removed. The window shell appears before its heavier content.
- [x] Mobile windows use a short opacity transition instead of the large circular clip that produced overlapping screen fragments.
- [x] The intro exit and desktop reveal are shorter. Mobile entry completes automatically; typing remains desktop only.
- [x] Live badge names and profile links remain, with theme-aligned vector medals in place of approximately 6 MB of full-resolution remote badge images.
- [x] Legacy sections, helper code, and duplicate original images with no imports or route usage were removed. Original project source folders and the supplied resume remain local and are ignored by Git.

## Build and behavior

- [x] `npm run build`: static export succeeds; homepage, 404, and all eight project pages generated.
- [x] `npx tsc --noEmit`: passes.
- [x] `python tests/browser-checks.py`: 14 checks pass, including project order and galleries, Escape closing, social action center, and mocked contact form success.
- [x] `python tests/phone-smoke.py`: 320, 390, and 600 px automatic entry, mascot positioning, every app window, and representative project detail pages pass without horizontal overflow.
- [x] `python tests/interaction-performance.py`: normal-motion app response measured at 71/60/67/63 ms on 390 px mobile and 204/73/56/76 ms on desktop in the latest local run. Lab timing varies by machine.
- [x] `python tests/seo-check.py`: all nine canonical pages, sitemap, and robots checks pass.
- [x] `npx eslint app components content sections --max-warnings=0`: passes. The broken Next 15 preset import was replaced with native flat configuration using the same installed Next, TypeScript, hooks, and accessibility plugins.

## Lighthouse 12.8.2

| Profile | Performance | Accessibility | Best practices | SEO | LCP | Total blocking time | CLS | Transfer size |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 75 | 100 | 100 | 100 | 5.6 s | 40 ms | 0.002 | 823 KiB |
| Desktop | 98 | 100 | 100 | 100 | 1.1 s | 0 ms | 0.004 | 823 KiB |

The mobile LCP includes the intentionally visible sign-in intro and throttled device simulation. Before the badge change, the local mobile page transferred about 7 MB. Lighthouse scores are lab results from the local preview and can vary between runs.

## SEO preservation

- [x] Homepage and all eight project routes keep static HTML, titles, descriptions, canonical URLs, and index/follow metadata.
- [x] `sitemap.xml` still lists nine routes; `robots.txt` allows indexing and links to the sitemap.
- [x] Existing project URL slugs remain unchanged.
- [x] Unknown routes keep the themed permission screen and noindex metadata.
- [x] The homepage export contains a visible document index with About, Skills, Projects, Experience, Hackathons, Certifications, Achievements, and Contact text. Search crawlers can read this content without opening interactive apps.

## Release

- [ ] Deploy only after review of the pushed branch.
