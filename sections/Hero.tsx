'use client';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import Image from 'next/image';
import myPic from '@/assets/my_pic.jpeg';

export function Hero() {
  return (
    <section
      id="home"
      className="w-full min-h-screen flex flex-col justify-center bg-[#0a0a0a] px-8 md:px-14 lg:px-20 pt-24 pb-16"
    >
      <div className="w-full max-w-6xl mx-auto">

        {/* ── "hello world" — large italic serif above everything ── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[60px] text-white mt-0 mb-1 leading-none select-none"
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontWeight: 'bold',
          }}
        >
          hello world
        </motion.p>

        {/* ── 2-column row: headline (left) + bio (right) ── */}
        <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">

          {/* LEFT — bold headline + buttons */}
          <div className="flex-[1.2] flex flex-col items-start">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-[22px] sm:text-[26px] md:text-[32px] lg:text-[36px] font-bold text-white/95 leading-[1.35] md:leading-[1.3] tracking-tight mb-8 md:mb-10 max-w-[280px] sm:max-w-[380px] md:max-w-[480px] lg:max-w-[520px]"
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
            </motion.h1>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap items-center gap-4"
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
            </motion.div>
          </div>

          {/* RIGHT — image + bio paragraph */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex-[0.8] flex flex-col items-start gap-6"
          >
            {/* Profile Image with Faded/Smudged Edges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden opacity-90 hover:opacity-100 transition-opacity duration-500"
              style={{
                // The radial mask fades the edges into transparency, effectively smudging it into the background.
                maskImage: 'radial-gradient(circle at center, black 40%, transparent 75%)',
                WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 75%)',
              }}
            >
              <Image
                src={myPic}
                alt="Jashwanth Portrait"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 160px, (max-width: 1024px) 192px, 224px"
                priority
              />
            </motion.div>

            <p className="text-[1rem] md:text-lg text-white/70 leading-relaxed max-w-[400px]">
              Hello, I&apos;m{' '}
              <span className="text-white font-medium">Jashwanth</span>, a{' '}
              <span className="text-white font-medium">
                Full-Stack Cloud Engineer
              </span>{' '}
              building fast, reliable, and user-centric applications with modern
              technologies.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
