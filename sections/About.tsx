'use client';
import { motion } from 'motion/react';
import { FaGithub, FaLinkedin, FaXTwitter, FaInstagram } from 'react-icons/fa6';

const socialLinks = [
  { icon: FaXTwitter, href: 'https://x.com/jashwanth__j', name: 'X' },
  { icon: FaGithub, href: 'https://github.com/jashwanth-cse', name: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/jjashwanth', name: 'LinkedIn' },
  { icon: FaInstagram, href: 'https://www.instagram.com/jashwanth__26', name: 'Instagram' },
];

const AbstractLogo = () => (
  <svg width="100" height="100" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2 -ml-2">
    {/* Square */}
    <rect x="12" y="24" width="20" height="20" stroke="url(#grad_about)" strokeWidth="1.5"/>
    {/* Circle (Centered on Top-Right corner of Square) */}
    <circle cx="32" cy="24" r="10" stroke="url(#grad_about)" strokeWidth="1.5"/>
    {/* Triangle (Overlapping bottom-right) */}
    <polygon points="22,34 44,45 22,56" stroke="url(#grad_about)" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="grad_about" x1="0" y1="0" x2="70" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ec4899" />
        <stop offset="1" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
  </svg>
);

export function About() {
  return (
    <section id="about" className="w-full bg-[#0a0a0a] px-8 md:px-14 lg:px-20 py-16 md:py-20">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo Section */}
          <AbstractLogo />
          
          {/* Large Name Heading */}
          <h2 className="text-[36px] font-bold text-white mb-16 tracking-tight">
            Jashwanth J
          </h2>

          <div className="flex flex-col md:flex-row gap-12 md:gap-20">
            {/* Left Column - Subtitle */}
            <div className="flex-[0.9] md:flex-[0.45]">
              <h3 className="text-[20px] font-bold text-white leading-[1.4]">
                My approach to the work is<br className="hidden md:block" />{' '}
                <em className="font-normal" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                  logic, consistency,
                </em>{' '}
                and{' '}
                <em className="font-normal" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                  rationality
                </em>
              </h3>
            </div>

            {/* Right Column - Bio & Socials */}
            <div className="flex-[1.1] md:flex-[0.55] flex flex-col gap-10">
              <p className="text-[16px] text-white/70 leading-[1.8] font-medium">
                I'm Jashwanth, a Full-Stack Cloud Engineer focused on building scalable web applications, mobile experiences, and cloud-powered solutions. With hands-on experience in modern development technologies and cloud platforms such as AWS and Google Cloud Platform (GCP), I enjoy turning ideas into reliable and impactful products. My interests span software engineering, cloud computing, automation, and AI-driven applications. Currently, I'm looking for opportunities in Web Development, Mobile App Development, and Cloud Engineering to create meaningful solutions while continuously growing as an engineer.
              </p>

              {/* Social Media Icons */}
              <div className="flex flex-wrap items-center gap-5 mt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex items-center justify-center w-14 h-14 rounded-2xl group transition-transform hover:-translate-y-1 duration-300"
                    aria-label={social.name}
                  >
                    {/* Gradient border wrapper */}
                    <div className="absolute inset-0 rounded-2xl p-[1.5px] bg-gradient-to-tr from-pink-500 to-violet-500 transition-all duration-300">
                      {/* Inner dark background that becomes transparent on hover */}
                      <div className="w-full h-full bg-[#050505] rounded-[14.5px] group-hover:bg-transparent transition-colors duration-300 flex items-center justify-center">
                        <social.icon className="w-6 h-6 text-white transition-colors duration-300" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
