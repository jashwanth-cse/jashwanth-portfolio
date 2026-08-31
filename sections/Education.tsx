'use client';
import { motion } from 'motion/react';

const EducationLogo = () => (
  <svg width="100" height="100" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2 -ml-2">
    <path d="M 35 15 L 58 25 L 35 35 L 12 25 Z" stroke="#ec4899" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M 22 30 L 22 42 C 22 48 35 52 35 52 C 35 52 48 48 48 42 L 48 30" stroke="#a855f7" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M 58 25 L 58 40" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const educationData = [
  {
    title: "B.E Computer Science & Engineering",
    institution: "Sri Eshwar College of Engineering",
    period: "2024 — Present",
    description: "CGPA - 8.2 (upto 4th Semester)",
  },
  {
    title: "HSC",
    institution: "Chinmaya Vidyalaya PACR Matric. Hr Secondary School, Rajapalayam",
    period: "2023 — 2024",
    description: "Scored 91.16 %",
  },
  {
    title: "SSLC",
    institution: "Chinmaya Vidyalaya PACR Matric. Hr Secondary School, Rajapalayam",
    period: "2021 — 2022",
    description: "Scored 90.8 %",
  }
];

export function Education() {
  return (
    <section id="education" className="py-16 md:py-20 px-6 md:px-14 lg:px-20 max-w-7xl mx-auto w-full">
      <div className="mb-20">
        <div className="flex flex-col gap-2">
          <EducationLogo />
          <h2 className="text-[36px] font-bold text-white tracking-tight">
            Education
          </h2>
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Desktop Central Timeline Line */}
        <div className="hidden md:block absolute left-[25%] top-2 bottom-0 w-[1px] bg-gradient-to-b from-pink-500/50 via-violet-500/20 to-transparent" />
        
        {/* Mobile Left Timeline Line */}
        <div className="md:hidden absolute left-[7px] top-2 bottom-0 w-[1px] bg-gradient-to-b from-pink-500/50 via-violet-500/20 to-transparent" />

        <div className="flex flex-col gap-16">
          {educationData.map((item, idx) => (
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
                  {item.title}
                </h3>
                
                <p className="font-serif italic text-[#A1A1AA] text-[17px] md:text-[19px] mb-6 leading-relaxed">
                  {item.institution}
                </p>
                
                {/* Score / CGPA Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-white/90 text-[14px] md:text-[15px] font-medium w-fit backdrop-blur-sm shadow-xl shadow-black/50 group-hover:border-white/20 group-hover:bg-white/[0.06] transition-all duration-300">
                  {item.description}
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
