'use client';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { ArrowUpRight } from 'lucide-react';

const LaptopLogo = () => (
  <svg width="100" height="100" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2 -ml-2">
    {/* Laptop Screen */}
    <rect x="16" y="22" width="38" height="24" rx="2" stroke="#ec4899" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Laptop Base */}
    <path d="M 10 50 L 60 50 C 62.2 50 64 51.8 64 54 L 6 54 C 6 51.8 7.8 50 10 50 Z" stroke="#a855f7" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Trackpad highlight */}
    <path d="M 31 50 L 39 50" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const experienceData = [
  {
    role: "Full-Stack Developer Intern",
    company: "EFIQ Solutions",
    period: "May 2026 — Present",
    description: "Architected and developed a full-stack SaaS e-commerce platform leveraging Next.js, FastAPI, and PostgreSQL. Engineered secure RESTful APIs, robust role-based access control (RBAC), and seamless payment gateway integrations to ensure a scalable and secure user experience.",
    linkText: "EFIQ Shops",
    linkUrl: "https://efiqshops.com"
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20 px-6 md:px-14 lg:px-20 max-w-7xl mx-auto w-full">
      <div className="mb-20">
        <div className="flex flex-col gap-2">
          <LaptopLogo />
          <h2 className="text-[36px] font-bold text-white tracking-tight">
            Experience
          </h2>
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Desktop Central Timeline Line */}
        <div className="hidden md:block absolute left-[25%] top-2 bottom-0 w-[1px] bg-gradient-to-b from-pink-500/50 via-violet-500/20 to-transparent" />
        
        {/* Mobile Left Timeline Line */}
        <div className="md:hidden absolute left-[7px] top-2 bottom-0 w-[1px] bg-gradient-to-b from-pink-500/50 via-violet-500/20 to-transparent" />

        <div className="flex flex-col gap-16">
          {experienceData.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col md:flex-row md:items-start group"
            >
              
              {/* Timeline Bullet (Mobile) */}
              <div className="md:hidden absolute left-[3.5px] top-1.5 w-[8px] h-[8px] rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)] z-10" />

              {/* Timeline Bullet (Desktop) */}
              <div className="hidden md:block absolute left-[25%] top-2 transform -translate-x-1/2 w-[12px] h-[12px] rounded-full bg-gradient-to-br from-pink-500 to-violet-500 ring-4 ring-[#050505] shadow-[0_0_15px_rgba(217,70,239,0.6)] z-10 transition-transform duration-300 group-hover:scale-125" />

              {/* Left Side: Year / Period */}
              <div className="md:w-[25%] pl-8 md:pl-0 md:pr-14 md:text-right pt-0.5 mb-4 md:mb-0">
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400 font-mono text-[15px] md:text-[16px] font-bold tracking-widest uppercase">
                  {item.period}
                </span>
              </div>

              {/* Right Side: Details */}
              <div className="md:w-[75%] pl-8 md:pl-14 flex flex-col">
                <h3 className="text-[22px] md:text-[26px] font-bold text-white mb-2 leading-tight tracking-wide group-hover:text-pink-100 transition-colors duration-300">
                  {item.role}
                </h3>
                
                <p className="text-pink-400 font-medium text-[16px] md:text-[17px] mb-5 tracking-wide">
                  @ {item.company}
                </p>
                
                {/* Description Text */}
                <div className="text-white/80 leading-[1.8] text-[15.5px] md:text-[16.5px] mb-6">
                  {item.description}
                </div>

                {/* Hyperlinked Action Button */}
                {item.linkUrl && (
                  <div>
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white/90 text-[14px] md:text-[15px] font-medium w-fit backdrop-blur-sm shadow-xl shadow-black/50 group-hover:border-pink-500/40 group-hover:bg-white/[0.06] transition-all duration-300 hover:text-pink-300"
                    >
                      Checkout - {item.linkText}
                      <ArrowUpRight className="w-4 h-4 text-pink-400" />
                    </a>
                  </div>
                )}
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
