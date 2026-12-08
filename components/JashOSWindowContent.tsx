'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { ArrowUpRight, Github, FolderKanban, ChevronLeft, ChevronRight, Medal, FileText, Mail } from 'lucide-react';
import { portfolio } from '@/content/portfolio';
import { ContactForm } from './JashOSContactForm';
import { WorkStack } from '@/sections/WorkStack';
import myPic from '@/assets/my_pic.webp';
import type { Project, AppId } from './JashOS';

const projectImages = (project: Project) => project.meta.images?.length ? project.meta.images : project.meta.image ? [project.meta.image] : [];

function ProjectCard({ project }: { project: Project }) {
  const images = projectImages(project);
  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [project.slug]);
  useEffect(() => { if (images.length < 2) return; const timer = setInterval(() => setIndex(value => (value + 1) % images.length), 4200); return () => clearInterval(timer); }, [images.length]);
  return <article className="os-project" id={`project-${project.slug}`}>
    <div className="os-project__visual">
      {images.length > 0 && <Image src={images[index]} alt={`${project.meta.title} screenshot ${index + 1}`} fill sizes="(max-width: 700px) 100vw, 700px" className="object-contain" />}
      {images.length > 1 && <div className="os-project__controls"><button aria-label={`Previous ${project.meta.title} image`} onClick={() => setIndex((index - 1 + images.length) % images.length)}><ChevronLeft size={18} /></button><span>{index + 1} / {images.length}</span><button aria-label={`Next ${project.meta.title} image`} onClick={() => setIndex((index + 1) % images.length)}><ChevronRight size={18} /></button></div>}
    </div>
    <div className="os-project__copy"><h3>{project.meta.title}</h3><div className="os-project__captions">{project.meta.caption1 && <span>{project.meta.caption1}</span>}{project.meta.caption2 && <span>{project.meta.caption2}</span>}</div><div className="os-prose"><ReactMarkdown>{project.content}</ReactMarkdown></div>
      {project.meta.tech?.length ? <div className="os-tech-tags" aria-label="Technology stack">{project.meta.tech.map(tech => <span key={tech}>{tech}</span>)}</div> : null}
      {project.meta.gallery?.map(group => <section className="os-project__gallery" key={group.title}><h4>{group.title}</h4><div className="os-project__gallery-images">{group.images.map(src => <div key={src} className="os-project__gallery-image"><Image src={src} alt={`${project.meta.title}: ${group.title}`} fill sizes="(max-width: 700px) 70vw, 230px" className="object-contain" /></div>)}</div></section>)}
      <div className="os-link-row">{project.meta.liveLink && <a href={project.meta.liveLink} target="_blank" rel="noopener noreferrer">Live <ArrowUpRight size={15} /></a>}{project.meta.githubLink && <a href={project.meta.githubLink} target="_blank" rel="noopener noreferrer">Code <Github size={15} /></a>}<Link href={`/projects/${project.slug}`}>Project page <ArrowUpRight size={15} /></Link></div>
    </div>
  </article>;
}

function MobileProjectList({ projects }: { projects: Project[] }) {
  return <div className="os-project-list-mobile" aria-label="Project list">{projects.map((project, index) => {
    const image = project.meta.image || project.meta.images?.[0];
    return <Link className="os-project-list-mobile__item" href={`/projects/${project.slug}`} key={project.slug}>
      <div className="os-project-list-mobile__visual">{image ? <Image src={image} alt="" fill sizes="88px" className="object-cover" /> : <FolderKanban size={30} strokeWidth={1.4} aria-hidden="true" />}</div>
      <div className="os-project-list-mobile__copy"><span className="os-project-list-mobile__number">{String(index + 1).padStart(2, '0')} / PROJECT</span><h3>{project.meta.title}</h3><p>{project.meta.description || project.content.split('\n')[0]}</p></div>
      <ArrowUpRight className="os-project-list-mobile__arrow" size={18} aria-hidden="true" />
    </Link>;
  })}</div>;
}

function Entry({ item }: { item: { title: string; period: string; description: string; subtitle?: string; badge?: string } }) {
  return <article className="os-entry">{item.period && <span className="os-entry__date">{item.period}</span>}<h3>{item.title}</h3>{'subtitle' in item && item.subtitle && <p className="os-entry__subtitle">{item.subtitle}</p>}{'badge' in item && item.badge && <p className="os-badge">{item.badge}</p>}<div className="os-prose"><ReactMarkdown>{item.description}</ReactMarkdown></div></article>;
}

export function WindowContent({ id, projects }: { id: AppId; projects: Project[] }) {
  switch (id) {
    case 'about': return <div className="os-about"><div className="os-about__top"><div><p className="os-about__headline">{portfolio.headline}</p><p>{portfolio.professionalSummary}</p></div><Image src={myPic} alt="Jashwanth portrait" width={300} height={300} priority className="os-portrait" /></div><h3>{portfolio.aboutApproach}</h3><p>{portfolio.aboutBio}</p><h3>Education</h3><div className="os-entry-list">{portfolio.education.map(item => <article className="os-entry" key={item.title}><span className="os-entry__date">{item.period}</span><h4>{item.title}</h4><p>{item.institution}</p><p>{item.description}</p></article>)}</div><div className="os-link-row">{portfolio.socials.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">{social.name} <ArrowUpRight size={15} /></a>)}</div></div>;
    case 'skills': return <><p className="os-lead">{portfolio.skillsApproach}</p>{portfolio.skillsBio.map(text => <p key={text}>{text}</p>)}<WorkStack /><h3>{portfolio.techMarquee.title}</h3><p>{portfolio.techMarquee.description}</p><p>{portfolio.techMarquee.items.join(' · ')}</p></>;
    case 'projects': return <><MobileProjectList projects={projects} /><div className="os-projects os-projects--desktop">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div></>;
    case 'experience': return <div className="os-entry-list os-timeline">{portfolio.experiences.map(item => <article className="os-entry" key={item.company}><span className="os-entry__date">{item.period}</span><h3>{item.role}</h3><p className="os-entry__subtitle">@ {item.company}</p><p>{item.description}</p><div className="os-link-row"><a href={item.linkUrl} target={item.linkUrl.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{item.linkText} <ArrowUpRight size={15} /></a></div></article>)}</div>;
    case 'hackathons': return <div className="os-entry-list os-timeline">{portfolio.hackathons.map(item => <Entry key={item.title} item={item} />)}</div>;
    case 'certifications': return <div className="os-cert-grid">{portfolio.certifications.map(item => <article className="os-certificate" key={item.title}><Medal size={34} strokeWidth={1.3} aria-hidden="true" /><span className="os-badge">{item.badge}</span><h3>{item.title}</h3><p>{item.issuer}</p>{item.period && <small>{item.period}</small>}</article>)}</div>;
    case 'achievements': return <div className="os-entry-list">{portfolio.achievements.map(item => <Entry key={item.title} item={item} />)}</div>;
    case 'resume': return <><p className="os-lead">Resume</p><div className="os-link-row"><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open resume.pdf <ArrowUpRight size={15} /></a><a href="/resume.pdf" download>Download resume.pdf <FileText size={15} /></a></div><div className="os-resume"><iframe src="/resume.pdf" title="Jashwanth J resume" loading="lazy" /></div></>;
    case 'contact': return <><h2 className="os-contact-heading">{portfolio.contact.heading}</h2><p>{portfolio.contact.description}</p><p className="os-contact-email">{portfolio.contact.email}</p><div className="os-link-row"><a href={`mailto:${portfolio.contact.email}`}>Gmail <Mail size={15} /></a><a href="https://linkedin.com/in/jjashwanth" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a><a href={`tel:${portfolio.contact.phone}`}>Phone <ArrowUpRight size={15} /></a></div><ContactForm /></>;
  }
}

