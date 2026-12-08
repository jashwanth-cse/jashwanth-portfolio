'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { UserRound, Layers3, FolderKanban, BriefcaseBusiness, Trophy, Award, Medal, FileText, Mail, X, ArrowUpRight, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolio, workStack } from '@/content/portfolio';
import { ContactForm } from './JashOSContactForm';
import { Robot } from './AndroidCompanion';
import myPic from '@/assets/my_pic.webp';

type Project = { slug: string; meta: { title: string; date: string; tech?: string[]; image?: string; images?: string[]; liveLink?: string; githubLink?: string; caption1?: string; caption2?: string }; content: string };
type AppId = 'about' | 'skills' | 'projects' | 'experience' | 'hackathons' | 'certifications' | 'achievements' | 'resume' | 'contact';
const apps = [
  { id: 'about', label: 'About', icon: UserRound, preview: ['Who I am', 'Education'] },
  { id: 'skills', label: 'Skills', icon: Layers3, preview: ['My Skills', 'Work Stack'] },
  { id: 'projects', label: 'Projects', icon: FolderKanban, preview: ['Navix AI', 'Ecommerce- Paint Store', 'A/V Processing Platform', 'Engal Sandhai'] },
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness, preview: ['EFIQ Solutions'] },
  { id: 'hackathons', label: 'Hackathons', icon: Trophy, preview: ['Google Solution Challenge 2026 – Build with AI', 'DEVTrails Hackathon – Guidewire'] },
  { id: 'certifications', label: 'Certifications', icon: Award, preview: ['Elite + Silver Certification in NPTEL'] },
  { id: 'achievements', label: 'Achievements', icon: Medal, preview: ['Google Solution Challenge 2026 – Build with AI', 'DEVTrails Hackathon – Guidewire', 'Elite + Silver Certification in NPTEL'] },
  { id: 'resume', label: 'Resume', icon: FileText, preview: ['resume.pdf'] },
  { id: 'contact', label: 'Contact', icon: Mail, preview: ['Email', 'LinkedIn', 'Phone', 'Message form'] },
] as const;
const projectImages = (project: Project) => project.meta.images?.length ? project.meta.images : project.meta.image ? [project.meta.image] : [];

function ProjectCard({ project }: { project: Project }) {
  const images = projectImages(project);
  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [project.slug]);
  return <article className="os-project" id={`project-${project.slug}`}>
    <div className="os-project__visual">
      {images.length > 0 && <Image src={images[index]} alt={`${project.meta.title} screenshot ${index + 1}`} fill sizes="(max-width: 700px) 100vw, 600px" className="object-contain" />}
      {images.length > 1 && <div className="os-project__controls"><button aria-label={`Previous ${project.meta.title} image`} onClick={() => setIndex((index - 1 + images.length) % images.length)}><ChevronLeft size={18} /></button><span>{index + 1} / {images.length}</span><button aria-label={`Next ${project.meta.title} image`} onClick={() => setIndex((index + 1) % images.length)}><ChevronRight size={18} /></button></div>}
    </div>
    <div className="os-project__copy"><h3>{project.meta.title}</h3><div className="os-project__captions">{project.meta.caption1 && <span>{project.meta.caption1}</span>}{project.meta.caption2 && <span>{project.meta.caption2}</span>}</div><div className="os-prose"><ReactMarkdown>{project.content}</ReactMarkdown></div>
      {project.meta.tech?.length ? <p className="os-project__tech">{project.meta.tech.join(' · ')}</p> : null}
      <div className="os-link-row">{project.meta.liveLink && <a href={project.meta.liveLink} target="_blank" rel="noopener noreferrer">Live <ArrowUpRight size={15} /></a>}{project.meta.githubLink && <a href={project.meta.githubLink} target="_blank" rel="noopener noreferrer">Code <Github size={15} /></a>}<Link href={`/projects/${project.slug}`}>Project page <ArrowUpRight size={15} /></Link></div>
    </div>
  </article>;
}

function Entry({ item }: { item: (typeof portfolio.achievements)[number] }) {
  return <article className="os-entry"><span className="os-entry__date">{item.period}</span><h3>{item.title}</h3>{'subtitle' in item && item.subtitle && <p className="os-entry__subtitle">{item.subtitle}</p>}{'badge' in item && item.badge && <p className="os-badge">{item.badge}</p>}<div className="os-prose"><ReactMarkdown>{item.description}</ReactMarkdown></div></article>;
}

function WindowContent({ id, projects, onNavigate }: { id: AppId; projects: Project[]; onNavigate: (id: AppId) => void }) {
  switch (id) {
    case 'about': return <div className="os-about"><div className="os-about__top"><div><p className="os-eyebrow">{portfolio.greeting}</p><h2>{portfolio.name}</h2><p className="os-about__headline">{portfolio.headline}</p><p>{portfolio.heroBio}</p><div className="os-link-row"><button onClick={() => onNavigate('projects')}>See Projects <ArrowUpRight size={15} /></button><a href="/resume.pdf">Resume <FileText size={15} /></a></div></div><Image src={myPic} alt="Jashwanth Portrait" width={300} height={300} priority className="os-portrait" /></div><h3>{portfolio.aboutApproach}</h3><p>{portfolio.aboutBio}</p><h3>Education</h3><div className="os-entry-list">{portfolio.education.map(item => <article className="os-entry" key={item.title}><span className="os-entry__date">{item.period}</span><h4>{item.title}</h4><p>{item.institution}</p><p>{item.description}</p></article>)}</div><div className="os-link-row">{portfolio.socials.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">{social.name} <ArrowUpRight size={15} /></a>)}</div></div>;
    case 'skills': return <><p className="os-lead">{portfolio.skillsApproach}</p>{portfolio.skillsBio.map(text => <p key={text}>{text}</p>)}<h3>Skills → Work Stack →</h3><div className="os-stack">{Object.entries(workStack).map(([category, items]) => <section key={category}><h4>{category}</h4><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div><h3>{portfolio.techMarquee.title}</h3><p>{portfolio.techMarquee.description}</p><p>{portfolio.techMarquee.items.join(' · ')}</p></>;
    case 'projects': return <div className="os-projects">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>;
    case 'experience': return <article className="os-entry"><span className="os-entry__date">{portfolio.experience.period}</span><h3>{portfolio.experience.role}</h3><p className="os-entry__subtitle">@ {portfolio.experience.company}</p><p>{portfolio.experience.description}</p><div className="os-link-row"><a href={portfolio.experience.linkUrl} target="_blank" rel="noopener noreferrer">Checkout - {portfolio.experience.linkText} <ArrowUpRight size={15} /></a></div></article>;
    case 'hackathons': return <div className="os-entry-list">{portfolio.achievements.slice(0, 2).map(item => <Entry key={item.title} item={item} />)}</div>;
    case 'certifications': return <div className="os-entry-list"><Entry item={portfolio.achievements[2]} /></div>;
    case 'achievements': return <div className="os-entry-list">{portfolio.achievements.map(item => <Entry key={item.title} item={item} />)}</div>;
    case 'resume': return <><p className="os-lead">Resume</p><div className="os-link-row"><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open resume.pdf <ArrowUpRight size={15} /></a><a href="/resume.pdf" download>Download resume.pdf <FileText size={15} /></a></div><div className="os-resume"><iframe src="/resume.pdf" title="Jashwanth J resume" loading="lazy" /></div></>;
    case 'contact': return <><h2 className="os-contact-heading">{portfolio.contact.heading}</h2><p>{portfolio.contact.description}</p><p className="os-contact-email">{portfolio.contact.email}</p><div className="os-link-row"><a href={`mailto:${portfolio.contact.email}`}>Gmail <Mail size={15} /></a><a href="https://linkedin.com/in/jjashwanth" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a><a href={`tel:${portfolio.contact.phone}`}>Phone <ArrowUpRight size={15} /></a></div><ContactForm /></>;
  }
}

function Buddy({ active }: { active: boolean }) {
  const [mood, setMood] = useState<'idle' | 'hover' | 'click' | 'scroll-up' | 'scroll-down'>('idle');
  const [message, setMessage] = useState('');
  const action = useRef(0);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const perform = useCallback((index: number) => {
    const moves = [
      { mood: 'hover', text: 'Hi! Welcome to Jashwanth\'s portfolio.' },
      { mood: 'click', text: 'Check out my projects!' },
      { mood: 'scroll-up', text: 'Hackathons are this way!' },
      { mood: 'scroll-down', text: 'Tap any icon to explore.' },
    ] as const;
    const move = moves[index % moves.length];
    setMood(move.mood); setMessage(move.text);
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => { setMood('idle'); setMessage(''); }, 3300);
  }, []);
  useEffect(() => {
    if (!active) return;
    perform(0);
    const interval = setInterval(() => { action.current += 1; perform(action.current); }, 8000);
    return () => { clearInterval(interval); if (timeout.current) clearTimeout(timeout.current); };
  }, [active, perform]);
  if (!active) return null;
  return <div className="os-buddy"><p className={`os-buddy__speech ${message ? 'is-visible' : ''}`} role="status">{message}</p><button type="button" aria-label="Say hi to the robot" onClick={() => { action.current += 1; perform(action.current); }}><Robot mood={mood} /></button></div>;
}

export function JashOS({ projects }: { projects: Project[] }) {
  const reduceMotion = useReducedMotion();
  const [intro, setIntro] = useState<'boot' | 'zoom' | 'done'>('boot');
  const [active, setActive] = useState<AppId | null>(null);
  const [preview, setPreview] = useState<AppId | null>(null);
  const [hopping, setHopping] = useState<AppId | null>(null);
  const [origin, setOrigin] = useState({ x: '50%', y: '50%' });
  const [clock, setClock] = useState('');
  const [pointer, setPointer] = useState({ x: -100, y: -100, visible: false, hover: false });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const lastIcon = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const app = apps.find(item => item.id === active);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    tick(); const interval = setInterval(tick, 10000); return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const openHash = () => {
      const id = window.location.hash.slice(1) as AppId;
      if (apps.some(item => item.id === id)) { setIntro('done'); setActive(id); }
    };
    openHash();
    window.addEventListener('hashchange', openHash);
    return () => window.removeEventListener('hashchange', openHash);
  }, []);
  useEffect(() => {
    const onPointer = (event: PointerEvent) => { if (event.pointerType === 'mouse') setPointer({ x: event.clientX, y: event.clientY, visible: true, hover: Boolean((event.target as Element)?.closest('button,a')) }); };
    const onDown = (event: PointerEvent) => { const id = Date.now(); setRipples(old => [...old, { id, x: event.clientX, y: event.clientY }]); setTimeout(() => setRipples(old => old.filter(ripple => ripple.id !== id)), 550); };
    window.addEventListener('pointermove', onPointer, { passive: true }); window.addEventListener('pointerdown', onDown, { passive: true });
    return () => { window.removeEventListener('pointermove', onPointer); window.removeEventListener('pointerdown', onDown); };
  }, []);
  useEffect(() => { if (active) { windowRef.current?.scrollTo(0, 0); closeButton.current?.focus(); } }, [active]);
  const close = useCallback(() => { setActive(null); requestAnimationFrame(() => lastIcon.current?.focus({ preventScroll: true })); }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && active) { event.preventDefault(); close(); }
      if (event.key === 'Tab' && active && windowRef.current) {
        const nodes = Array.from(windowRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), iframe'));
        if (!nodes.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [active, close]);
  useEffect(() => () => { if (openTimer.current) clearTimeout(openTimer.current); }, []);
  const enter = () => { if (reduceMotion) { setIntro('done'); return; } setIntro('zoom'); setTimeout(() => setIntro('done'), 750); };
  const open = (id: AppId, event: React.MouseEvent<HTMLButtonElement>) => {
    if (openTimer.current) clearTimeout(openTimer.current);
    lastIcon.current = event.currentTarget;
    setPreview(null); setHopping(id);
    const rect = event.currentTarget.getBoundingClientRect();
    setOrigin({ x: `${rect.left + rect.width / 2}px`, y: `${rect.top + rect.height / 2}px` });
    openTimer.current = setTimeout(() => { setHopping(null); setActive(id); }, reduceMotion ? 0 : 420);
  };
  const goTo = (id: AppId) => {
    const icon = document.querySelector<HTMLButtonElement>(`[data-app="${id}"]`);
    if (icon) icon.click();
  };
  return <div className={`jashos ${intro !== 'done' ? 'jashos--intro' : ''}`}>
    <main className="os-desktop" id="desktop" aria-label="JashOS desktop" inert={intro !== 'done' || Boolean(active)}>
      <header className="os-topbar"><span className="os-brand">Jash<span>OS</span></span><span className="os-topbar__hint">{portfolio.role}</span><span className="os-clock">{clock}</span></header>
      <div className="os-desktop__inner"><div className="os-welcome"><p>{portfolio.greeting}</p><h1>{portfolio.name}</h1><h2>{portfolio.headline}</h2><p>{portfolio.heroBio}</p><div className="os-welcome__actions"><button onClick={() => goTo('projects')}>See Projects <ArrowUpRight size={15} /></button><a href="/resume.pdf">Resume <FileText size={15} /></a></div></div>
        <nav className="os-icons" aria-label="Portfolio apps">{apps.map(item => <div className="os-icon-wrap" key={item.id}><button data-app={item.id} className={`os-icon ${hopping === item.id ? 'os-icon--hop' : ''}`} onClick={event => open(item.id, event)} onPointerEnter={event => { if (event.pointerType === 'mouse') setPreview(item.id); }} onPointerLeave={() => setPreview(null)} onFocus={() => setPreview(item.id)} onBlur={() => setPreview(null)} aria-label={`Open ${item.label}`}><span className="os-icon__tile"><item.icon aria-hidden="true" strokeWidth={1.6} /></span><span>{item.label}</span></button>{preview === item.id && <div className="os-preview" role="status"><strong>{item.label}</strong><ul>{item.preview.map(text => <li key={text}>{text}</li>)}</ul></div>}</div>)}</nav>
      </div>
      <footer className="os-shelf"><div className="os-shelf__social">{portfolio.socials.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">{social.name}</a>)}<a href={`mailto:${portfolio.contact.email}`}>Email</a></div><span className="os-shelf__credit">Crafted By {portfolio.footer.craftedBy} · Crafted Using {portfolio.footer.craftedUsing} · Proudly Hosted on {portfolio.footer.hostedOn}</span><span className="os-clock">{clock}</span></footer>
      <Buddy active={intro === 'done' && !active} />
      <p className="os-mobile-credit">Crafted By {portfolio.footer.craftedBy} · Crafted Using {portfolio.footer.craftedUsing} · Proudly Hosted on {portfolio.footer.hostedOn}</p>
    </main>
    <AnimatePresence>{intro !== 'done' && <motion.section className="os-boot" aria-label="JashOS introduction" initial={false} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .55 }}><button className="os-skip" onClick={() => setIntro('done')}>Skip intro</button><div className={`os-laptop ${intro === 'zoom' ? 'os-laptop--zoom' : ''}`}><div className="os-laptop__lid"><div className="os-laptop__screen"><div className="os-login"><div className="os-login__avatar">JJ</div><p>{portfolio.name}, developer</p><button className="os-primary" onClick={enter}>View portfolio</button></div></div></div><div className="os-laptop__base" /></div></motion.section>}</AnimatePresence>
    <div ref={windowRef} className={`os-window ${active ? 'os-window--open' : ''}`} style={{ '--reveal-x': origin.x, '--reveal-y': origin.y } as React.CSSProperties} role={active ? 'dialog' : undefined} aria-modal={active ? true : undefined} aria-label={app?.label} inert={!active}>
      <div className="os-window__top"><span className="os-window__title">JashOS / {app?.label}</span><button ref={closeButton} className="os-window__close" onClick={close} aria-label={`Close ${app?.label ?? 'window'}`}><X size={18} /> Close</button></div>
      <div className="os-window__body">{apps.map(item => <section key={item.id} id={item.id} className="os-panel" hidden={active !== item.id} aria-labelledby={`${item.id}-title`}><h2 id={`${item.id}-title`}>{item.label === 'About' ? 'Jashwanth J' : item.label === 'Skills' ? 'My Skills' : item.label}</h2><WindowContent id={item.id} projects={projects} onNavigate={setActive} /></section>)}</div>
      <div className="os-window__footer">Crafted By {portfolio.footer.craftedBy} · Crafted Using {portfolio.footer.craftedUsing} · Proudly Hosted on {portfolio.footer.hostedOn}</div>
    </div>
    {pointer.visible && <span className={`os-cursor ${pointer.hover ? 'os-cursor--hover' : ''}`} style={{ left: pointer.x, top: pointer.y }} aria-hidden="true" />}
    {ripples.map(ripple => <span key={ripple.id} className="os-ripple" style={{ left: ripple.x, top: ripple.y }} aria-hidden="true" />)}
  </div>;
}
