'use client';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';

// Double triangle logo matching the reference image
const AchievementsLogo = () => (
  <svg width="100" height="100" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2 -ml-2">
    <path d="M 15 20 L 40 35 L 15 50 Z" stroke="#ec4899" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M 30 20 L 55 35 L 30 50 Z" stroke="#a855f7" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

const achievementsData = [
  {
    title: "Google Solution Challenge 2026 – Build with AI",
    subtitle: (
      <>
        Hosted by{' '}
        <span className="font-sans font-medium not-italic tracking-tight text-[18px]">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </span>
      </>
    ),
    badge: "Selected among the Top 106 teams globally",
    period: "Apr 2026 — Jun 2026",
    description: "Developed **NavixAI**, an AI-powered collaborative fleet risk intelligence platform that generates dynamic risk zones, recommends safer routes, provides live fuel intelligence, and enables convoy-based emergency response through real-time fleet collaboration.",
  },
  {
    title: "DEVTrails Hackathon – Guidewire",
    badge: "Semi-Finalist | Selected among the Top 75 Teams",
    period: "Feb 2026 — May 2026",
    description: "Developed **SteadyPocket**, an AI-powered earnings protection platform for gig workers that automates payouts during real-time disruptions using weather intelligence, machine learning-based fraud detection, and AI-powered complaint resolution.",
  },
  {
    title: "Elite + Silver Certification in NPTEL",
    subtitle: "Internet of Things (IoT)",
    period: "Oct 2025",
    description: "Achieved Elite + Silver tier certification in the Internet of Things course, demonstrating a strong understanding of IoT architecture, sensor networks, cloud integration, and real-world applications.",
  }
];

export function Achievements() {
  return (
    <section id="achievements" className="py-16 md:py-20 px-6 md:px-14 lg:px-20 max-w-7xl mx-auto w-full">
      <div className="mb-16">
        <div className="flex flex-col gap-2">
          <AchievementsLogo />
          <h2 className="text-[36px] font-bold text-white tracking-tight">
            Achievements
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
        {achievementsData.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="flex flex-col group"
          >
            {/* Title & Icon */}
            <div className="flex items-start gap-3 mb-2">
              <h3 className="text-[20px] font-bold text-white leading-snug tracking-wide group-hover:text-pink-100 transition-colors duration-300">
                {item.title}
              </h3>
            </div>

            {/* Subtitle */}
            {item.subtitle && (
              <p className="font-serif italic text-white/80 text-[17px] mb-3">
                {item.subtitle}
              </p>
            )}

            {/* Badge Highlight */}
            {item.badge && (
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gradient-to-r from-pink-500/10 to-violet-500/10 border border-pink-500/20 text-pink-300 text-[13.5px] font-semibold tracking-wide shadow-sm shadow-pink-500/5">
                  {item.badge}
                </span>
              </div>
            )}

            {/* Period */}
            <p className="text-[#A1A1AA] text-[14px] italic font-medium mb-5">
              {item.period}
            </p>

            {/* Description */}
            <div className="text-[#A1A1AA] leading-[1.8] text-[15.5px] prose-strong:text-white prose-strong:font-bold prose-strong:tracking-wide">
              <ReactMarkdown>{item.description}</ReactMarkdown>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
