'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

type Mood = 'idle' | 'moving' | 'hover' | 'click' | 'scroll-up' | 'scroll-down' | 'exercise' | 'glow' | 'push' | 'walk';

export function Robot({ mood }: { mood: Mood }) {
  return (
    <div className={`android-bot android-bot--${mood}`} aria-hidden="true">
      <span className="android-bot__halo" />
      <span className="android-bot__antenna android-bot__antenna--left" />
      <span className="android-bot__antenna android-bot__antenna--right" />
      <span className="android-bot__head">
        <span className="android-bot__eye android-bot__eye--left" />
        <span className="android-bot__eye android-bot__eye--right" />
        <span className="android-bot__mouth" />
      </span>
      <span className="android-bot__arm android-bot__arm--left" />
      <span className="android-bot__arm android-bot__arm--right" />
      <span className="android-bot__body"><span className="android-bot__core" /></span>
      <span className="android-bot__leg android-bot__leg--left" />
      <span className="android-bot__leg android-bot__leg--right" />
      <span className="android-bot__spark android-bot__spark--one" />
      <span className="android-bot__spark android-bot__spark--two" />
      <span className="android-bot__spark android-bot__spark--three" />
    </div>
  );
}

export function AndroidCompanion() {
  const pathname = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  const position = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const reactionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reactionLock = useRef(0);
  const [mood, setMood] = useState<Mood>('idle');
  const [visible, setVisible] = useState(false);
  const [intro, setIntro] = useState(true);
  const [mobileMood, setMobileMood] = useState<Mood>('idle');
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let done = false;
    let hold: ReturnType<typeof setTimeout>;
    const finish = () => {
      if (done) return;
      done = true;
      hold = setTimeout(() => setIntro(false), reduced ? 150 : 1500);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const fallback = setTimeout(finish, 2800);
    return () => {
      clearTimeout(fallback);
      clearTimeout(hold);
      window.removeEventListener('load', finish);
    };
  }, []);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;

    let frame = 0;
    let lastScroll = window.scrollY;
    const react = (next: Mood, duration = 600) => {
      if (next === 'click' || next.startsWith('scroll')) reactionLock.current = Date.now() + duration;
      setMood(next);
      if (reactionTimer.current) clearTimeout(reactionTimer.current);
      reactionTimer.current = setTimeout(() => setMood('idle'), duration);
    };
    const animate = () => {
      const p = position.current;
      p.x += (p.targetX - p.x) * .25;
      p.y += (p.targetY - p.y) * .25;
      if (cursor.current) cursor.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      frame = requestAnimationFrame(animate);
    };
    const onMove = (event: PointerEvent) => {
      position.current.targetX = event.clientX;
      position.current.targetY = event.clientY;
      setVisible(true);
      const target = event.target as Element | null;
      if (Date.now() < reactionLock.current) return;
      if (target?.closest('a, button, [role="button"]')) react('hover', 400);
      else if (Math.abs(event.movementX) + Math.abs(event.movementY) > 3) react('moving', 260);
    };
    const onDown = () => { react('click', 700); setBurst(value => value + 1); };
    const onScroll = () => {
      const delta = window.scrollY - lastScroll;
      if (Math.abs(delta) > 2) react(delta > 0 ? 'scroll-down' : 'scroll-up', 750);
      lastScroll = window.scrollY;
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    document.documentElement.classList.add('android-cursor-enabled');
    frame = requestAnimationFrame(animate);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    return () => {
      document.documentElement.classList.remove('android-cursor-enabled');
      cancelAnimationFrame(frame);
      if (reactionTimer.current) clearTimeout(reactionTimer.current);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  const playMobile = () => {
    setMobileMood('click');
    setTimeout(() => setMobileMood('idle'), 700);
  };

  return (
    <>
      {intro && pathname === '/' && <div className="android-intro" aria-label="Loading portfolio" role="status">
        <div className="android-intro__stage"><Robot mood="idle" /><span className="android-intro__orbit" /></div>
        <span className="android-intro__text">BOOTING UP<span className="android-intro__dots">...</span></span>
      </div>}
      <div ref={cursor} className={`android-cursor ${visible && (!intro || pathname !== '/') ? 'android-cursor--visible' : ''}`}>
        <span className="android-cursor__point" />
        <div className="android-cursor__robot"><Robot mood={mood} /></div>
        {burst > 0 && <span key={burst} className="android-cursor__burst" />}
      </div>
      {(!intro || pathname !== '/') && <button className="android-mobile" type="button" aria-label="Wave hello to the Android mascot" onClick={playMobile}>
        <Robot mood={mobileMood} />
        <span className="android-mobile__label">tap me</span>
      </button>}
    </>
  );
}
