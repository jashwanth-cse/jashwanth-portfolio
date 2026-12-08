# JashOS release audit

Audit date: 8 December 2026. Tested the local static export served at `http://127.0.0.1:4173`; no deployment was made.

## Build and behavior

- `npm run build`: passed; all 8 project detail pages exported. Next.js reported the existing Rushstack ESLint patch warning while completing the build successfully.
- `npx tsc --noEmit`: passed.
- Playwright browser suite: 14 checks passed for desktop, mobile, About, Escape, social action center, project count/order, galleries, tech display, mocked form success, and mobile overlap/overflow.
- Live activity endpoints: GitHub and LeetCode returned HTTP 200 with profile data.
- Project live sites and GitHub repositories tested: HTTP 200. npm package URL returned HTTP 403 to an automated fetch, consistent with bot protection; the package link remains the user-provided URL.
- Live Web3Forms delivery was not re-tested with a real message; the existing form logic was preserved and the end-to-end success path was tested with a mocked API response.

## Lighthouse

| Profile | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Mobile | 87 | 100 | 100 | 100 | 3.5 s | 0.009 |
| Desktop | 97 | 100 | 100 | 100 | 1.3 s | 0.008 |

Lab scores are from local Chrome Lighthouse 12.8.2 and can vary by machine and network. Raw reports are in `reports/lighthouse-mobile.json` and `reports/lighthouse-desktop.json` in the workspace.

## SEO preservation

- Root title, description, canonical URL, and index/follow metadata remain in place.
- Every one of the 8 project pages exports as readable static HTML with a unique title, description, canonical URL, and index/follow metadata.
- `sitemap.xml` lists the homepage and all 8 project routes; `robots.txt` allows indexing and links to the sitemap.
- The four existing project URLs remain unchanged. New routes are added for TrainWatch, DreamDestiny, Gestify, and Birthday Platform.
- New project entries have no invented last-modified dates in the sitemap.
