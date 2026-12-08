# JashOS content and SEO checklist

This checklist maps the current portfolio content to its rendered location. Project content and order live in `content/projects/*.mdx`; biography, stack, experience, hackathons, and certifications live in `content/portfolio.ts`. The OS views are in `components/JashOS.tsx`.

| Inventory item | Location |
|---|---|
| Portrait, name, original hero bio sentence | Automatic laptop boot; portrait and hero bio also in About |
| Name, original headline | Desktop home; name once in About window header |
| Backend-focused professional summary supplied by Jashwanth | About |
| About approach, original biography, three education entries with periods, institutions, scores | About |
| Skills approach, two paragraphs, six hoverable work-stack categories, all original skills, and Python, Java, Maven, and Gradle from the supplied summary | Skills |
| Technologies I've Worked With heading, text, and seven technologies | Skills |
| TrainWatch: website preview, four portrait app screenshots, berth and split-journey description, full verified stack, showcase and code links | Projects card and `/projects/trainwatch` |
| DreamDestiny: itinerary image, two trip-rescue images, both product flows, full verified stack and code link | Projects card and `/projects/dreamdestiny` |
| Gestify: supplied npm screenshot, SDK features, privacy and integration details, stack, npm and code links | Projects card and `/projects/gestify` |
| Navix AI: original two screenshots, description, caption, live and code links, stack | Projects card and `/projects/navix-ai` |
| Ecommerce- Paint Store: original screenshot, description, captions, live and code links, stack | Projects card and `/projects/pskls-paints` |
| Engal Sandhai: original two screenshots, description, captions, live link, stack | Projects card and `/projects/engal-sandhai` |
| A/V Processing Platform: original two screenshots, description, captions, live and code links, full stack and internship context | Projects card and `/projects/av-utility` |
| Cinematic Birthday Experience Platform: two images, admin and user flows, features, stack and live link | Projects card and `/projects/birthday-platform` |
| EFIQ Solutions internship and EFIQ Shops link | Experience, first entry |
| Better Tomorrow MERN internship, 1–19 December 2025, second year, capstone link | Experience, second entry |
| Google Solution Challenge and DEVTrails original badges, periods and descriptions | Hackathons and Achievements |
| GDG Praxis 2.0 top 20 finalist, IIT Madras road safety, VIT Chennai Prompt-a-thon, CIT NEOVERSE | Hackathons |
| AWS Certified Cloud Practitioner; Oracle OCI Foundations Associate; Linguaskill Business B2-170 | Certifications |
| NPTEL Design Thinking, IoT and Organizational Behaviour, all Elite + Silver | Certifications; original IoT achievement also in Achievements |
| Udemy Mastering DS using C & C++; LinkedIn Learning Using Python for Automation | Certifications |
| Latest supplied resume PDF | Resume viewer and `/resume.pdf` download |
| Contact email, LinkedIn, phone, message form and original validation and Web3Forms logic | Contact |
| GitHub, LinkedIn, Instagram, email | Taskbar action center; direct profile or mail link within each panel |
| GitHub and LeetCode public activity and earned badges | Desktop home; activity and LeetCode badges fetched live, GitHub badges verified from the public profile |
| Original homepage metadata and canonical, robots and sitemap | `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` |
| Eight existing and new indexed project URLs | Static HTML routes, canonical metadata and sitemap |

Intentional removals requested: “hello world”, “Proudly Hosted on Firebase”, the old footer credit line, desktop top bar, home CTA buttons, and the duplicate Engal Sandhai entry. The original bio remains in About and the boot intro. No deployment was performed.
