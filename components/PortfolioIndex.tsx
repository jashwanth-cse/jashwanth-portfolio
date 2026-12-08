import Link from 'next/link';
import { portfolio, workStack } from '@/content/portfolio';
import type { getAllProjects } from '@/lib/mdx';

type Projects = ReturnType<typeof getAllProjects>;

/** A readable document index for visitors and crawlers that do not open desktop apps. */
export function PortfolioIndex({ projects }: { projects: Projects }) {
  return <section className="os-index" id="portfolio-index" aria-labelledby="portfolio-index-title">
    <div className="os-index__inner">
      <p className="os-index__eyebrow">PORTFOLIO INDEX</p>
      <h2 id="portfolio-index-title">Explore the work</h2>
      <p className="os-index__lead">{portfolio.professionalSummary}</p>
      <div className="os-index__grid">
        <section className="os-index__card"><h3>About</h3><p>{portfolio.aboutBio}</p><h4>Education</h4>{portfolio.education.map(item => <p key={item.title}><strong>{item.title}</strong> · {item.institution} · {item.period} · {item.description}</p>)}</section>
        <section className="os-index__card"><h3>Skills</h3><p>{portfolio.skillsApproach}</p>{Object.entries(workStack).map(([category, skills]) => <p key={category}><strong>{category}:</strong> {skills.join(' · ')}</p>)}</section>
        <section className="os-index__card os-index__card--wide"><h3>Projects</h3><div className="os-index__projects">{projects.map(project => <article key={project.slug}><h4><Link href={`/projects/${project.slug}`}>{project.meta.title}</Link></h4><p>{project.meta.description}</p><p className="os-index__tech">{project.meta.tech?.join(' · ')}</p></article>)}</div></section>
        <section className="os-index__card"><h3>Experience</h3>{portfolio.experiences.map(item => <article key={item.company}><h4>{item.role} · {item.company}</h4><p>{item.period}</p><p>{item.description}</p></article>)}</section>
        <section className="os-index__card"><h3>Hackathons</h3>{portfolio.hackathons.map(item => <article key={item.title}><h4>{item.title}</h4><p>{item.badge} · {item.period}</p><p>{item.description}</p></article>)}</section>
        <section className="os-index__card"><h3>Certifications</h3>{portfolio.certifications.map(item => <p key={item.title}><strong>{item.title}</strong> · {item.issuer} · {item.badge} · {item.period}</p>)}</section>
        <section className="os-index__card"><h3>Achievements</h3>{portfolio.achievements.map(item => <article key={item.title}><h4>{item.title}</h4><p>{'badge' in item ? `${item.badge} · ` : ''}{item.period}</p><p>{item.description}</p></article>)}</section>
        <section className="os-index__card os-index__card--wide"><h3>Contact</h3><p>{portfolio.contact.description}</p><a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a></section>
      </div>
    </div>
  </section>;
}
