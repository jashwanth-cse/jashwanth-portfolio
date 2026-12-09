'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, animate, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { UserRound, Layers3, FolderKanban, BriefcaseBusiness, Trophy, Award, Medal, FileText, Mail, X, ArrowUpRight, Github, Linkedin, Instagram, LoaderCircle } from 'lucide-react';
import { portfolio } from '@/content/portfolio';
import { Robot } from './AndroidCompanion';
import myPic from '@/assets/my_pic.webp';
import dynamic from 'next/dynamic';
import { ActivityHeatmaps } from './ActivityHeatmaps';
const WindowContent = dynamic(() => import('./JashOSWindowContent').then(module => module.WindowContent));

export type Project = { slug: string; meta: { title: string; description?: string; date?: string; tech?: string[]; image?: string; images?: string[]; gallery?: { title: string; images: string[] }[]; imageMode?: string; liveLink?: string; githubLink?: string; caption1?: string; caption2?: string }; content: string };
export type AppId = 'about' | 'skills' | 'projects' | 'experience' | 'hackathons' | 'certifications' | 'achievements' | 'resume' | 'contact';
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
const dockIntro = {
  pushSeconds: 1.4,
  returnSeconds: .8,
  settleSeconds: .23,
  momentumPauseSeconds: .12,
  revealDelaySeconds: .15,
  overshoot: 1.025,
  edgeGap: 24,
  handOffset: 7,
  handHeight: 48,
  pushEase: [0.18, 0.65, 0.24, 1] as [number, number, number, number],
  returnEase: [0.22, 0.8, 0.25, 1] as [number, number, number, number],
};
function Buddy({ visible, greet, pose, buddyRef, x, y, opacity }: { visible: boolean; greet: boolean; pose: 'push' | 'walk' | null; buddyRef: React.RefObject<HTMLDivElement | null>; x: MotionValue<number>; y: MotionValue<number>; opacity: MotionValue<number> }) {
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
    if (!greet) return;
    perform(0);
    const interval = setInterval(() => { action.current += 1; perform(action.current); }, 8000);
    return () => { clearInterval(interval); if (timeout.current) clearTimeout(timeout.current); };
  }, [greet, perform]);
  if (!visible) return null;
  return <motion.div ref={buddyRef} className="os-buddy" style={{ x, y, opacity }}><p className={`os-buddy__speech ${message ? 'is-visible' : ''}`} role="status">{message}</p><button type="button" aria-label="Say hi to the robot" onClick={() => { action.current += 1; perform(action.current); }}><Robot mood={pose ?? mood} /></button></motion.div>;
}

export function JashOS({ projects }: { projects: Project[] }) {
  const reduceMotion = useReducedMotion();
  const [intro, setIntro] = useState<'boot' | 'zoom' | 'done'>('boot');
  const [isPhone, setIsPhone] = useState<boolean | null>(null);
  const [typed, setTyped] = useState(0);
  const [signingIn, setSigningIn] = useState(false);
  const [actionCenter, setActionCenter] = useState<'GitHub' | 'LinkedIn' | 'Instagram' | 'Email' | null>(null);
  const [active, setActive] = useState<AppId | null>(null);
  const [contentId, setContentId] = useState<AppId | null>(null);
  const [preview, setPreview] = useState<AppId | null>(null);
  const [origin, setOrigin] = useState({ x: '50%', y: '50%' });
  const [clock, setClock] = useState('');
  const [dockPhase, setDockPhase] = useState<'waiting' | 'pushing' | 'returning' | 'done'>('waiting');
  const dockRef = useRef<HTMLElement | null>(null);
  const buddyRef = useRef<HTMLDivElement | null>(null);
  const pushProgress = useMotionValue(0);
  const pushDistance = useMotionValue(0);
  const returnProgress = useMotionValue(0);
  const contactX = useMotionValue(0);
  const contactY = useMotionValue(0);
  const dockOpacity = useMotionValue(0);
  const dockScale = useMotionValue(1);
  const robotOpacity = useMotionValue(0);
  const dockX = useTransform([pushProgress, pushDistance], values => { const [progress, distance] = values as number[]; return distance * (1 - progress); });
  const robotX = useTransform([dockX, returnProgress, contactX], values => { const [offset, returned, contact] = values as number[]; return (contact + offset) * (1 - returned); });
  const robotY = useTransform([returnProgress, contactY], values => { const [returned, contact] = values as number[]; return contact * (1 - returned); });
  const cursorRef = useRef<HTMLSpanElement | null>(null);
  const lastIcon = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);
  const app = active === 'about' ? { label: 'About' } : apps.find(item => item.id === active);
  const previewApp = apps.find(item => item.id === preview);
  const introText = portfolio.heroBio;
  useLayoutEffect(() => {
    if (intro === 'done' && active) {
      pushProgress.set(1); returnProgress.set(1); dockOpacity.set(1); robotOpacity.set(1); dockScale.set(1);
      setDockPhase('done');
      try { sessionStorage.setItem('jashos-dock-intro-seen', '1'); } catch { /* storage may be disabled */ }
      return;
    }
    if (intro !== 'done' || !dockRef.current || !buddyRef.current) return;
    const dock = dockRef.current;
    const buddy = buddyRef.current;
    let cancelled = false;
    let finished = false;
    let pushControl: ReturnType<typeof animate> | undefined;
    let returnControl: ReturnType<typeof animate> | undefined;
    let settleControl: ReturnType<typeof animate> | undefined;
    const measure = () => {
      const dockRect = dock.getBoundingClientRect();
      const buddyRect = buddy.getBoundingClientRect();
      const baseLeft = dockRect.left - dockX.get();
      const baseRight = dockRect.right - dockX.get();
      const homeLeft = buddyRect.left - robotX.get();
      const homeTop = buddyRect.top - robotY.get();
      pushDistance.set(window.innerWidth + dockIntro.edgeGap - baseLeft);
      contactX.set(baseRight - dockIntro.handOffset - homeLeft);
      contactY.set(dockRect.top + dockRect.height / 2 - dockIntro.handHeight - homeTop);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(dock);
    window.addEventListener('resize', measure, { passive: true });
    const finish = () => {
      if (cancelled || finished) return;
      finished = true;
      pushControl?.stop(); returnControl?.stop(); settleControl?.stop();
      window.removeEventListener('click', skip, true);
      window.removeEventListener('keydown', skip, true);
      pushProgress.set(1); returnProgress.set(1);
      dockScale.set(1);
      dockOpacity.set(1); robotOpacity.set(1);
      setDockPhase('done');
      try { sessionStorage.setItem('jashos-dock-intro-seen', '1'); } catch { /* storage may be disabled */ }
    };
    const skip = (event: Event) => {
      event.preventDefault(); event.stopImmediatePropagation();
      finish();
    };
    let seen = false;
    try { seen = sessionStorage.getItem('jashos-dock-intro-seen') === '1'; } catch { /* storage may be disabled */ }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen) finish();
    else if (reduced) { finish(); dockOpacity.set(0); animate(dockOpacity, 1, { duration: .25 }); }
    else {
      pushProgress.set(0); returnProgress.set(0);
      dockOpacity.set(1); robotOpacity.set(1);
      setDockPhase('pushing');
      window.addEventListener('click', skip, true);
      window.addEventListener('keydown', skip, true);
      pushControl = animate(pushProgress, [0, dockIntro.overshoot, 1], { duration: dockIntro.pushSeconds, times: [0, .86, 1], ease: dockIntro.pushEase, delay: dockIntro.revealDelaySeconds });
      void pushControl.then(async () => {
        if (cancelled || finished) return;
        settleControl = animate(dockScale, [1, .97, 1.012, 1], { duration: dockIntro.settleSeconds, ease: dockIntro.returnEase });
        await settleControl;
        if (cancelled || finished) return;
        setDockPhase('returning');
        returnControl = animate(returnProgress, 1, { duration: dockIntro.returnSeconds, ease: dockIntro.returnEase, delay: dockIntro.momentumPauseSeconds });
        await returnControl;
        finish();
      });
    }
    return () => {
      cancelled = true;
      pushControl?.stop(); returnControl?.stop(); settleControl?.stop();
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('click', skip, true);
      window.removeEventListener('keydown', skip, true);
    };
  }, [intro, active, pushProgress, pushDistance, returnProgress, contactX, contactY, dockOpacity, robotOpacity, dockScale, dockX, robotX, robotY]);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 600px)');
    const update = () => setIsPhone(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (intro !== 'boot' || isPhone === null) return;
    if (reduceMotion) { setTyped(introText.length); setSigningIn(true); const timer = setTimeout(() => setIntro('done'), 900); return () => clearTimeout(timer); }
    if (isPhone) {
      setSigningIn(true);
      const done = setTimeout(() => setIntro('done'), 1900);
      return () => clearTimeout(done);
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
  }, [typed, intro, introText, isPhone]);
  useEffect(() => {
    if (isPhone || typed < introText.length || intro !== 'boot' || reduceMotion) return;
    const sign = setTimeout(() => setSigningIn(true), 300);
    const done = setTimeout(() => { setIntro('zoom'); setTimeout(() => setIntro('done'), 550); }, 1200);
    return () => { clearTimeout(sign); clearTimeout(done); };
  }, [typed, intro, introText, reduceMotion, isPhone]);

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
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    let frame = 0;
    let x = -100, y = -100;
    const draw = () => { if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`; frame = 0; };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX; y = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
      cursorRef.current?.classList.toggle('os-cursor--hover', Boolean((event.target as Element)?.closest('button,a')));
    };
    const onDown = (event: PointerEvent) => {
      const ripple = document.createElement('span');
      ripple.className = 'os-ripple';
      ripple.style.left = `${event.clientX}px`; ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
      setTimeout(() => ripple.remove(), 700);
    };
    window.addEventListener('pointermove', onPointer, { passive: true }); window.addEventListener('pointerdown', onDown, { passive: true });
    return () => { window.removeEventListener('pointermove', onPointer); window.removeEventListener('pointerdown', onDown); if (frame) cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => { if (active) { windowRef.current?.scrollTo(0, 0); closeButton.current?.focus(); } }, [active]);
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => setContentId(active), 100);
    return () => clearTimeout(timer);
  }, [active]);
  const close = useCallback(() => { setActive(null); setContentId(null); requestAnimationFrame(() => lastIcon.current?.focus({ preventScroll: true })); }, []);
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
  const open = (id: AppId, event: React.MouseEvent<HTMLButtonElement>) => {
    lastIcon.current = event.currentTarget;
    setPreview(null);
    setContentId(null);
    const rect = event.currentTarget.getBoundingClientRect();
    setOrigin({ x: `${rect.left + rect.width / 2}px`, y: `${rect.top + rect.height / 2}px` });
    setActive(id);
  };
  return <div className={`jashos ${intro !== 'done' ? 'jashos--intro' : ''}`}>
    <main className={`os-desktop ${intro === 'done' ? 'os-desktop--ready' : ''} os-desktop--${dockPhase}`} id="desktop" aria-label="Portfolio desktop" inert={intro !== 'done' || Boolean(active)}>

      <div className="os-desktop__inner"><div className="os-welcome"><p className="os-welcome__eyebrow">PORTFOLIO</p><h1>{portfolio.name}</h1><h2>{portfolio.role}</h2><div className="os-welcome__availability"><span>Available for opportunities</span><span>{portfolio.headline}</span></div><ActivityHeatmaps /></div>
        <nav className="os-icons" aria-label="Portfolio apps">{apps.map(item => <div className="os-icon-wrap" key={item.id}><button data-app={item.id} className="os-icon" onClick={event => open(item.id, event)} onPointerEnter={event => { if (event.pointerType === 'mouse') setPreview(item.id); }} onPointerLeave={() => setPreview(null)} onFocus={() => setPreview(item.id)} onBlur={() => setPreview(null)} aria-label={`Open ${item.label}`}><span className="os-icon__tile"><item.icon aria-hidden="true" strokeWidth={1.6} /></span><span>{item.label}</span></button></div>)}{previewApp && previewApp.preview.length > 0 && <div className={`os-preview os-preview--${previewApp.id}`} role="status"><strong>{previewApp.label}</strong><ul>{previewApp.preview.map(text => <li key={text}>{text}</li>)}</ul></div>}</nav>
        <Buddy visible={intro === 'done' && !active} greet={dockPhase === 'done' && !active} pose={dockPhase === 'pushing' ? 'push' : dockPhase === 'returning' ? 'walk' : null} buddyRef={buddyRef} x={robotX} y={robotY} opacity={robotOpacity} />
      </div>
      <motion.footer ref={dockRef} className="os-shelf" style={{ x: dockX, scale: dockScale, opacity: dockOpacity }} transformTemplate={(_, generated) => `translateX(-50%) ${generated}`} inert={intro !== 'done' || dockPhase !== 'done' || Boolean(active)}><div className="os-shelf__item os-shelf__item--about"><button className="os-shelf__about" data-app="about" onClick={event => open('about', event)} aria-label="Open About"><UserRound size={18} strokeWidth={1.6} /> About</button><div className="os-shelf__tooltip os-shelf__tooltip--account"><Image src={myPic} alt="" width={40} height={40} /><span><strong>{portfolio.name}</strong><small>{portfolio.role}</small></span></div></div><div className="os-shelf__social">{taskbarItems.map(({ name, icon: Icon, detail }) => <div className="os-shelf__item" key={name}><button aria-label={`Open ${name} action center`} onClick={() => setActionCenter(value => value ? null : name)}><Icon size={17} strokeWidth={1.6} /></button><div className="os-shelf__tooltip"><Icon size={18} strokeWidth={1.5} /><span><strong>{name}</strong><small>{detail}</small></span></div></div>)}</div><span className="os-clock">{clock}</span></motion.footer>

    </main>
    <AnimatePresence>{intro !== 'done' && <motion.section className="os-boot" aria-label="Portfolio introduction" initial={false} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .15 }}><button className="os-skip" onClick={() => setIntro('done')}>Skip intro</button><div className={`os-laptop ${intro === 'zoom' ? 'os-laptop--zoom' : ''}`}><div className="os-laptop__lid"><div className="os-laptop__screen"><div className="os-login"><Image src={myPic} alt="Jashwanth portrait" width={88} height={88} priority className="os-login__avatar" /><p className="os-login__name">{portfolio.name}</p><p className="os-login__typing">{introText.slice(0, typed)}<span aria-hidden="true">▍</span></p>{signingIn && <p className="os-login__signing"><LoaderCircle size={17} className="os-spinner" /> Signing you in…</p>}</div></div></div><div className="os-laptop__base" /></div></motion.section>}</AnimatePresence>
    <div ref={windowRef} className={`os-window ${active ? 'os-window--open' : ''}`} style={{ '--reveal-x': origin.x, '--reveal-y': origin.y } as React.CSSProperties} role={active ? 'dialog' : undefined} aria-modal={active ? true : undefined} aria-label={app?.label} inert={!active}>
      <div className="os-window__top"><button ref={closeButton} className="os-window__close" onClick={close} aria-label={`Close ${app?.label ?? 'window'}`}><X size={16} strokeWidth={2.5} /></button><span className="os-window__title">Portfolio / {app?.label}</span></div>
      <div className="os-window__body">{active && <section id={active} className="os-panel" aria-labelledby={`${active}-title`}><h2 id={`${active}-title`}>{active === 'about' ? 'Jashwanth J' : active === 'skills' ? 'My Skills' : app?.label}</h2>{contentId === active ? <WindowContent id={active} projects={projects} /> : <p className="os-window__loading" role="status"><LoaderCircle size={18} className="os-spinner" /> Opening {app?.label}…</p>}</section>}</div>

    </div>
    {actionCenter && <div className="os-action-backdrop"><button type="button" className="os-action-backdrop__dismiss" aria-label="Close action center" onClick={() => setActionCenter(null)} /><aside className="os-action-center" role="dialog" aria-label="Connected profiles"><button className="os-action-center__close" onClick={() => setActionCenter(null)} aria-label="Close action center"><X size={18} /></button><p>CONNECTED PROFILES</p><h2>Connected profiles</h2><div className="os-action-center__grid">{taskbarItems.map(({ name, icon: Icon }) => <a key={name} href={name === 'Email' ? `mailto:${portfolio.contact.email}` : portfolio.socials.find(item => item.name === name)?.href ?? '#'} target={name === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={`Open ${name}`}><Icon size={19} strokeWidth={1.6} /><span>{name}</span></a>)}</div><div className="os-action-center__list">{taskbarItems.map(({ name, icon: Icon, detail }) => <a key={name} href={name === 'Email' ? `mailto:${portfolio.contact.email}` : portfolio.socials.find(item => item.name === name)?.href ?? '#'} target={name === 'Email' ? undefined : '_blank'} rel="noopener noreferrer"><Icon size={17} strokeWidth={1.6} /><span><strong>{name}</strong><small>{detail}</small></span><ArrowUpRight size={15} /></a>)}</div></aside></div>}
    <span ref={cursorRef} className="os-cursor" aria-hidden="true" />
  </div>;
}
