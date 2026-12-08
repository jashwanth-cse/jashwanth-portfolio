'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { UserRound, Layers3, FolderKanban, BriefcaseBusiness, Trophy, Award, Medal, FileText, Mail, X, ArrowUpRight, Github, Linkedin, Instagram, ChevronLeft, ChevronRight, LoaderCircle } from 'lucide-react';
import { portfolio, workStack } from '@/content/portfolio';
import { ContactForm } from './JashOSContactForm';
import { Robot } from './AndroidCompanion';
import myPic from '@/assets/my_pic.webp';
import { WorkStack } from '@/sections/WorkStack';
import { ActivityHeatmaps } from './ActivityHeatmaps';

type Project = { slug: string; meta: { title: string; description?: string; date?: string; tech?: string[]; image?: string; images?: string[]; gallery?: { title: string; images: string[] }[]; imageMode?: string; liveLink?: string; githubLink?: string; caption1?: string; caption2?: string }; content: string };
type AppId = 'about' | 'skills' | 'projects' | 'experience' | 'hackathons' | 'certifications' | 'achievements' | 'resume' | 'contact';
const apps = [
  { id: 'skills', label: 'Skills', icon: Layers3, preview: portfolio.hoverPreviews.skills },
  { id: 'projects', label: 'Projects', icon: FolderKanban, preview: ['8 projects · TrainWatch, DreamDestiny, Gestify + more'] },
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness, preview: ['EFIQ Solutions', 'Better Tomorrow'] },
  { id: 'hackathons', label: 'Hackathons', icon: Trophy, preview: ['Google Solution Challenge 2026 – Build with AI', 'DEVTrails Hackathon – Guidewire'] },
  { id: 'certifications', label: 'Certifications', icon: Award, preview: ['AWS', 'Oracle OCI', 'NPTEL', 'Linguaskill'] },
  { id: 'achievements', label: 'Achievements', icon: Medal, preview: portfolio.hoverPreviews.achievements },
  { id: 'resume', label: 'Resume', icon: FileText, preview: [] },
  { id: 'contact', label: 'Contact', icon: Mail, preview: [] },
] as const;
const taskbarItems = [
  { name: 'GitHub', icon: Github, detail: '@jashwanth-cse' },
  { name: 'LinkedIn', icon: Linkedin, detail: 'Jashwanth J' },
  { name: 'Instagram', icon: Instagram, detail: '@jashwanth__26' },
  { name: 'Email', icon: Mail, detail: portfolio.contact.email },
] as const;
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

function WindowContent({ id, projects, onNavigate }: { id: AppId; projects: Project[]; onNavigate: (id: AppId) => void }) {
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

function Buddy({ active }: { active: boolean }) {
  const [mood, setMood] = useState<'idle' | 'hover' | 'click' | 'exercise' | 'glow'>('idle');
  const [message, setMessage] = useState('');
  const action = useRef(0);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const perform = useCallback((index: number) => {
    const moves = [
      { mood: 'hover', text: 'Hi! Welcome to Jashwanth\'s portfolio.' },
      { mood: 'exercise', text: '' },
      { mood: 'glow', text: '' },
      { mood: 'click', text: '' },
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
  const [isPhone, setIsPhone] = useState<boolean | null>(null);
  const [typed, setTyped] = useState(0);
  const [signingIn, setSigningIn] = useState(false);
  const [actionCenter, setActionCenter] = useState<'GitHub' | 'LinkedIn' | 'Instagram' | 'Email' | null>(null);
  const [githubStats, setGithubStats] = useState<{ public_repos: number; followers: number; bio: string | null } | null>(null);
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
  const app = active === 'about' ? { label: 'About' } : apps.find(item => item.id === active);
  const previewApp = apps.find(item => item.id === preview);
  const introText = portfolio.heroBio;
  useEffect(() => {
    const media = window.matchMedia('(max-width: 600px)');
    const update = () => setIsPhone(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (actionCenter !== 'GitHub' || githubStats) return;
    const controller = new AbortController();
    fetch('https://api.github.com/users/jashwanth-cse', { signal: controller.signal }).then(response => response.json()).then(data => { if (typeof data.public_repos === 'number') setGithubStats({ public_repos: data.public_repos, followers: data.followers, bio: data.bio }); }).catch(() => {});
    return () => controller.abort();
  }, [actionCenter, githubStats]);

  useEffect(() => {
    if (intro !== 'boot' || isPhone === null) return;
    if (reduceMotion) { setTyped(introText.length); setSigningIn(true); const timer = setTimeout(() => setIntro('done'), 900); return () => clearTimeout(timer); }
    if (isPhone) {
      setSigningIn(true);
      const zoom = setTimeout(() => setIntro('zoom'), 2850);
      const done = setTimeout(() => setIntro('done'), 3400);
      return () => { clearTimeout(zoom); clearTimeout(done); };
    }
    const start = setTimeout(() => { setTyped(1); }, 1050);
    return () => clearTimeout(start);
  }, [intro, introText, reduceMotion, isPhone]);
  useEffect(() => {
    if (isPhone || typed < 1 || typed >= introText.length || intro !== 'boot') return;
    const lastCharacter = introText[typed - 1];
    const delay = lastCharacter === '.' ? 360 : lastCharacter === ',' ? 180 : 48;
    const timer = setTimeout(() => setTyped(value => value + 1), delay);
    return () => clearTimeout(timer);
  }, [typed, intro, introText.length, isPhone]);
  useEffect(() => {
    if (isPhone || typed < introText.length || intro !== 'boot' || reduceMotion) return;
    const sign = setTimeout(() => setSigningIn(true), 300);
    const done = setTimeout(() => { setIntro('zoom'); setTimeout(() => setIntro('done'), 550); }, 1200);
    return () => { clearTimeout(sign); clearTimeout(done); };
  }, [typed, intro, introText.length, reduceMotion, isPhone]);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    tick(); const interval = setInterval(tick, 10000); return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const openHash = () => {
      const id = window.location.hash.slice(1) as AppId;
      if (id === 'about' || apps.some(item => item.id === id)) { setIntro('done'); setActive(id); }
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
      if (event.key === 'Escape' && actionCenter) { event.preventDefault(); setActionCenter(null); }
      else if (event.key === 'Escape' && active) { event.preventDefault(); close(); }
      if (event.key === 'Tab' && active && windowRef.current) {
        const nodes = Array.from(windowRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), iframe'));
        if (!nodes.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [active, actionCenter, close]);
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
    <main className="os-desktop" id="desktop" aria-label="Portfolio desktop" inert={intro !== 'done' || Boolean(active)}>

      <div className="os-desktop__inner"><div className="os-welcome"><p className="os-welcome__eyebrow">PORTFOLIO</p><h1>{portfolio.name}</h1><h2>{portfolio.headline}</h2><ActivityHeatmaps /></div>
        <nav className="os-icons" aria-label="Portfolio apps">{apps.map(item => <div className="os-icon-wrap" key={item.id}><button data-app={item.id} className={`os-icon ${hopping === item.id ? 'os-icon--hop' : ''}`} onClick={event => open(item.id, event)} onPointerEnter={event => { if (event.pointerType === 'mouse') setPreview(item.id); }} onPointerLeave={() => setPreview(null)} onFocus={() => setPreview(item.id)} onBlur={() => setPreview(null)} aria-label={`Open ${item.label}`}><span className="os-icon__tile"><item.icon aria-hidden="true" strokeWidth={1.6} /></span><span>{item.label}</span></button></div>)}{previewApp && previewApp.preview.length > 0 && <div className={`os-preview os-preview--${previewApp.id}`} role="status"><strong>{previewApp.label}</strong><ul>{previewApp.preview.map(text => <li key={text}>{text}</li>)}</ul></div>}</nav>
        <Buddy active={intro === 'done' && !active} />
      </div>
      <footer className="os-shelf"><div className="os-shelf__item os-shelf__item--about"><button className="os-shelf__about" data-app="about" onClick={event => open('about', event)} aria-label="Open About"><UserRound size={18} strokeWidth={1.6} /> About</button><div className="os-shelf__tooltip os-shelf__tooltip--account"><Image src={myPic} alt="" width={40} height={40} /><span><strong>{portfolio.name}</strong><small>{portfolio.role}</small></span></div></div><div className="os-shelf__social">{taskbarItems.map(({ name, icon: Icon, detail }) => <div className="os-shelf__item" key={name}><button aria-label={`Open ${name} action center`} onClick={() => setActionCenter(value => value === name ? null : name)}><Icon size={17} strokeWidth={1.6} /></button><div className="os-shelf__tooltip"><Icon size={18} strokeWidth={1.5} /><span><strong>{name}</strong><small>{detail}</small></span></div></div>)}</div><span className="os-clock">{clock}</span></footer>

    </main>
    <AnimatePresence>{intro !== 'done' && <motion.section className="os-boot" aria-label="Portfolio introduction" initial={false} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .55 }}><button className="os-skip" onClick={() => setIntro('done')}>Skip intro</button><div className={`os-laptop ${intro === 'zoom' ? 'os-laptop--zoom' : ''}`}><div className="os-laptop__lid"><div className="os-laptop__screen"><div className="os-login"><Image src={myPic} alt="Jashwanth portrait" width={88} height={88} priority className="os-login__avatar" /><p className="os-login__name">{portfolio.name}</p><p className="os-login__typing">{introText.slice(0, typed)}<span aria-hidden="true">▍</span></p>{signingIn && <p className="os-login__signing"><LoaderCircle size={17} className="os-spinner" /> Signing you in…</p>}</div></div></div><div className="os-laptop__base" /></div></motion.section>}</AnimatePresence>
    <div ref={windowRef} className={`os-window ${active ? 'os-window--open' : ''}`} style={{ '--reveal-x': origin.x, '--reveal-y': origin.y } as React.CSSProperties} role={active ? 'dialog' : undefined} aria-modal={active ? true : undefined} aria-label={app?.label} inert={!active}>
      <div className="os-window__top"><span className="os-window__title">Portfolio / {app?.label}</span><button ref={closeButton} className="os-window__close" onClick={close} aria-label={`Close ${app?.label ?? 'window'}`}><X size={18} /> Close</button></div>
      <div className="os-window__body">{([{ id: 'about', label: 'About' }, ...apps] as { id: AppId; label: string }[]).map(item => <section key={item.id} id={item.id} className="os-panel" hidden={active !== item.id} aria-labelledby={`${item.id}-title`}><h2 id={`${item.id}-title`}>{item.label === 'About' ? 'Jashwanth J' : item.label === 'Skills' ? 'My Skills' : item.label}</h2><WindowContent id={item.id} projects={projects} onNavigate={setActive} /></section>)}</div>

    </div>
    {actionCenter && <div className="os-action-backdrop" onClick={() => setActionCenter(null)}><aside className="os-action-center" onClick={event => event.stopPropagation()} role="dialog" aria-label={`${actionCenter} profile`}><button className="os-action-center__close" onClick={() => setActionCenter(null)} aria-label="Close action center"><X size={18} /></button><p>Connected profile</p><h2>{actionCenter}</h2><div className="os-action-center__profile"><Image src={myPic} alt="" width={52} height={52} /><div><strong>Jashwanth J</strong><span>{actionCenter === 'Email' ? portfolio.contact.email : actionCenter === 'GitHub' ? '@jashwanth-cse' : actionCenter === 'LinkedIn' ? 'Jashwanth J · Full-Stack Cloud Engineer' : '@jashwanth__26'}</span></div></div>{actionCenter === 'GitHub' && githubStats && <div className="os-action-center__stats"><span><strong>{githubStats.public_repos}</strong> public repositories</span><span><strong>{githubStats.followers}</strong> followers</span>{githubStats.bio && <p>{githubStats.bio}</p>}</div>}<a href={actionCenter === 'Email' ? `mailto:${portfolio.contact.email}` : portfolio.socials.find(item => item.name === actionCenter)?.href ?? '#'} target={actionCenter === 'Email' ? undefined : '_blank'} rel="noopener noreferrer">{actionCenter === 'Email' ? 'Compose email' : `Open ${actionCenter} profile`} <ArrowUpRight size={16} /></a></aside></div>}
    {pointer.visible && <span className={`os-cursor ${pointer.hover ? 'os-cursor--hover' : ''}`} style={{ left: pointer.x, top: pointer.y }} aria-hidden="true" />}
    {ripples.map(ripple => <span key={ripple.id} className="os-ripple" style={{ left: ripple.x, top: ripple.y }} aria-hidden="true" />)}
  </div>;
}
