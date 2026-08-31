'use client';
import { motion } from 'motion/react';
import { WorkStack } from './WorkStack';

const SkillsLogo = () => (
  <svg width="100" height="100" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2 -ml-2">
    {/* Left overlapping circle (Pink) */}
    <circle cx="26" cy="35" r="14" stroke="#ec4899" strokeWidth="1.5"/>
    {/* Right overlapping circle (Violet) */}
    <circle cx="44" cy="35" r="14" stroke="#8b5cf6" strokeWidth="1.5"/>
  </svg>
);

export function Skills() {
  return (
    <section id="skills" className="w-full bg-[#050505] px-8 md:px-14 lg:px-20 py-16 md:py-20 border-t border-white/5">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo Section */}
          <SkillsLogo />
          
          {/* Large Heading */}
          <h2 className="text-[36px] font-bold text-white mb-16 tracking-tight">
            My Skills
          </h2>

          <div className="flex flex-col md:flex-row gap-12 md:gap-20">
            {/* Left Column - Subtitle */}
            <div className="flex-[0.9] md:flex-[0.45]">
              <h3 className="text-[20px] font-bold text-white leading-[1.4]">
                I build things for the people<br className="hidden md:block" />{' '}
                <em className="font-normal" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                  I can Design, Develop, Deploy.
                </em>
              </h3>
            </div>

            {/* Right Column - Description Paragraphs */}
            <div className="flex-[1.1] md:flex-[0.55] flex flex-col gap-6">
              <p className="text-[16px] text-white/70 leading-[1.8] font-medium">
                My expertise spans full-stack development, cloud technologies, and modern application architecture. I enjoy building responsive web applications, mobile apps, and scalable backend systems using contemporary frameworks and best engineering practices.
              </p>
              <p className="text-[16px] text-white/70 leading-[1.8] font-medium">
                Beyond development, I'm passionate about learning new technologies, experimenting with AI-powered solutions, and leveraging cloud platforms like AWS and Google Cloud Platform (GCP) to build reliable, production-ready applications.
              </p>
            </div>
          </div>

          <WorkStack />
        </motion.div>
      </div>
    </section>
  );
}
