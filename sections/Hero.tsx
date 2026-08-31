'use client';
import { ArrowRight, FileText } from 'lucide-react';
import Image from 'next/image';
import myPic from '@/assets/my_pic.webp';

export function Hero() {
  return (
    <section
      id="home"
      className="w-full min-h-screen flex flex-col justify-center bg-[#0a0a0a] px-8 md:px-14 lg:px-20 pt-24 pb-16"
    >
      <div className="w-full max-w-6xl mx-auto">

        {/* ── "hello world" — large italic serif above everything ── */}
        <p
          className="text-[60px] text-white mt-0 mb-1 leading-none select-none animate-in fade-in slide-in-from-bottom-2 duration-500"
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontWeight: 'bold',
          }}
        >
          hello world
        </p>

        {/* ── 2-column row: headline (left) + bio (right) ── */}
        <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">

          {/* LEFT — bold headline + buttons */}
          <div className="flex-[1.2] flex flex-col items-start">
            <h1
              className="text-[22px] sm:text-[26px] md:text-[32px] lg:text-[36px] font-bold text-white/95 leading-[1.35] md:leading-[1.3] tracking-tight mb-8 md:mb-10 max-w-[280px] sm:max-w-[380px] md:max-w-[480px] lg:max-w-[520px] animate-in fade-in slide-in-from-bottom-3 duration-500"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Crafting intelligent products with code, cloud, &amp; a focus on seamless{' '}
              <em
                className="font-normal"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                }}
              >
                user experiences.
              </em>
            </h1>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100"
            >
              {/* See Projects — gradient button */}
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-400 hover:to-violet-400 transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]"
              >
                See Projects
                <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-white ml-0.5">
                  <ArrowRight className="w-3.5 h-3.5 text-violet-500" />
                </span>
              </a>

              {/* Resume — dark with gradient outline */}
              <a
                href="/resume.pdf"
                className="relative inline-flex items-center justify-center p-[1.5px] rounded-xl group transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-500 rounded-xl" />
                <span className="relative flex items-center gap-2 px-6 py-3 rounded-[10.5px] text-sm font-semibold text-white bg-[#0A0A0A] transition-colors group-hover:bg-[#0A0A0A]/50">
                  <FileText className="w-4 h-4" />
                  Resume
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT — image + bio paragraph */}
          <div
            className="flex-[0.8] flex flex-col items-start gap-6 animate-in fade-in slide-in-from-right-4 duration-500 delay-150"
          >
            {/* Profile Image with Faded/Smudged Edges */}
            <div
              className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden opacity-90 hover:opacity-100 transition-opacity duration-500"
              style={{
                maskImage: 'radial-gradient(circle at center, black 40%, transparent 75%)',
                WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 75%)',
              }}
            >
              <Image
                src={myPic}
                alt="Jashwanth Portrait"
                fill
                priority={true}
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 160px, (max-width: 1024px) 192px, 224px"
              />
            </div>

            <p className="text-[1rem] md:text-lg text-white/70 leading-relaxed max-w-[400px]">
              Hello, I&apos;m{' '}
              <span className="text-white font-medium">Jashwanth</span>, a{' '}
              <span className="text-white font-medium">
                Full-Stack Cloud Engineer
              </span>{' '}
              building fast, reliable, and user-centric applications with modern
              technologies.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
