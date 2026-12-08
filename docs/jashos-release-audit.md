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
| Mobile | 74 | 100 | 100 | 100 | 5.6 s | 0.015 |
| Desktop | 97 | 100 | 100 | 100 | 1.3 s | 0.008 |

The slower, intentionally readable typing intro increased mobile LCP in this lab run. Lab scores are from local Chrome Lighthouse 12.8.2 and can vary by machine and network. Raw reports are in `reports/lighthouse-mobile.json` and `reports/lighthouse-desktop.json` in the workspace.

## SEO preservation

- Root title, description, canonical URL, and index/follow metadata remain in place.
- Every one of the 8 project pages exports as readable static HTML with a unique title, description, canonical URL, and index/follow metadata.
- `sitemap.xml` lists the homepage and all 8 project routes; `robots.txt` allows indexing and links to the sitemap.
- The four existing project URLs remain unchanged. New routes are added for TrainWatch, DreamDestiny, Gestify, and Birthday Platform.
- New project entries have no invented last-modified dates in the sitemap.

## 8 December interaction refinement

- Boot copy types at a readable pace with punctuation pauses and automatically signs in. Visible OS branding text was removed.
- Mascot stays upright during tap/exercise reactions, moves its arms, and periodically lights its antennas. Its speech hides while an app or taskbar button is hovered or focused.
- GitHub Quickdraw, Pull Shark, and YOLO badges were verified on the public profile; LeetCode badges load from the public profile GraphQL response.
- App hover previews use a compact skills summary and the requested achievement labels; Resume and Contact have no preview. Taskbar popups show profile details on hover/focus.
- Gestify uses the supplied npm screenshot as its preview.
- 13 additional browser checks passed for typing, automatic entry, badges, hover behavior, mascot motion, and mobile overflow.
