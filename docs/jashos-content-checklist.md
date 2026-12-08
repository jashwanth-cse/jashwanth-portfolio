# JashOS content and SEO checklist

This checklist maps the pre-redesign inventory to its JashOS destination. The authoritative copy is in `content/portfolio.ts` and the project MDX files; the client UI is in `components/JashOS.tsx` and `components/JashOSContactForm.tsx`.

| Inventory item | JashOS destination | Source |
|---|---|---|
| `hello world`, name, hero headline, hero bio, See Projects, Resume | Desktop welcome; full copy and portrait in About window | `content/portfolio.ts`, `assets/my_pic.webp`, `public/resume.pdf` |
| About approach, full biography, X, GitHub, LinkedIn, Instagram | About window; socials also in shelf | `content/portfolio.ts` |
| B.E Computer Science & Engineering; Sri Eshwar; period and CGPA | About → Education | `content/portfolio.ts` |
| HSC; Chinmaya Vidyalaya; period and score | About → Education | `content/portfolio.ts` |
| SSLC; Chinmaya Vidyalaya; period and score | About → Education | `content/portfolio.ts` |
| My Skills heading, approach line, two full paragraphs | Skills window | `content/portfolio.ts` |
| Frontend: JavaScript, Next.js, React.js, HTML, React Native, CSS, Tailwind CSS | Skills → Frontend | `content/portfolio.ts` |
| Backend: Node.js, Express.js, Firebase, REST APIs, FastAPI | Skills → Backend | `content/portfolio.ts` |
| DevOps: Docker, CI/CD | Skills → DevOps | `content/portfolio.ts` |
| Databases: MySQL, PostgreSQL, MongoDB, Firestore | Skills → Databases | `content/portfolio.ts` |
| Cloud: AWS, GCP, Railway | Skills → Cloud | `content/portfolio.ts` |
| Other: Github, C++/C, Selenium | Skills → Other | `content/portfolio.ts` |
| Technologies I've Worked With heading, sentence, seven named technologies | Skills window | `content/portfolio.ts` |
| Navix AI: title, caption, full description, two screenshots, live and code links | Projects window; `/projects/navix-ai` remains | `content/projects/navix-ai.mdx`, `public/assets/navix1.webp`, `navix2.webp` |
| Ecommerce- Paint Store: title, two captions, full description, screenshot, tech, live and code links | Projects window; `/projects/pskls-paints` remains | `content/projects/pskls-paints.mdx`, `public/assets/pskls.webp` |
| A/V Processing Platform: title, two captions, full description, two screenshots, live and code links | Projects window; `/projects/av-utility` remains | `content/projects/av-utility.mdx`, `public/assets/av1.webp`, `av2.webp` |
| Engal Sandhai: title, two captions, full description, two screenshots, tech and live link | Projects window; `/projects/engal-sandhai` remains | `content/projects/engal-sandhai.mdx`, `public/assets/es1.webp`, `es2.webp` |
| EFIQ Solutions: role, company, period, full description, EFIQ Shops link | Experience window | `content/portfolio.ts` |
| Google Solution Challenge 2026 – Build with AI: title, Hosted by Google, badge, period, full NavixAI description | Hackathons and Achievements windows | `content/portfolio.ts` |
| DEVTrails Hackathon – Guidewire: title, badge, period, full SteadyPocket description | Hackathons and Achievements windows | `content/portfolio.ts` |
| NPTEL Elite + Silver: title, Internet of Things subtitle, period, full description | Certifications and Achievements windows | `content/portfolio.ts` |
| Existing resume PDF | Resume window and direct `/resume.pdf` link | `public/resume.pdf` |
| Contact heading, open-to-work paragraph, email, LinkedIn, phone | Contact window; email also in shelf | `content/portfolio.ts` |
| Name, email and message fields; placeholders; Interested In Hiring! template; Clear Message; validation and success/error messages; Web3Forms submit | Contact window | `content/portfolio.ts`, `components/JashOSContactForm.tsx` |
| Crafted By, Crafted Using, Proudly Hosted on Firebase | Desktop shelf and window footer | `content/portfolio.ts` |
| Current homepage title and description | Root metadata, unchanged | `app/layout.tsx` |
| All four indexed project routes | Static export, sitemap, project canonical metadata | `app/projects/[slug]/page.tsx`, `app/sitemap.ts` |

No Google or Chrome logo appears in the JashOS interface. “Hosted by Google” remains as the existing text.

