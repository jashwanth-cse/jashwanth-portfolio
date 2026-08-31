'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { ArrowUpRight, Github } from 'lucide-react';
import Image from 'next/image';

const ProjectsLogo = () => (
  <svg width="100" height="100" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2 -ml-2">
    <path d="M 12 15 L 12 55 L 42 35 Z" stroke="#ec4899" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M 28 15 L 28 55 L 58 35 Z" stroke="#a855f7" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

const IPadViewer = ({ project }: { project: any }) => {
  const [imgIdx, setImgIdx] = useState(0);
  
  const imagesArray: string[] = Array.isArray(project.meta.images) 
    ? project.meta.images 
    : (typeof project.meta.images === 'string' ? [project.meta.images] : []);
    
  const images: string[] = imagesArray.length > 0 
    ? imagesArray 
    : [project.meta.image || '/assets/placeholder-project.png'];

  useEffect(() => {
    setImgIdx(0);
    if (images.length <= 1) return;
    
    const timer = setInterval(() => {
      setImgIdx(prev => (prev + 1) % images.length);
    }, 3000);
    
    return () => clearInterval(timer);
  }, [project.slug, images.length]);

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-[2.5rem] border-x-[12px] border-t-[12px] border-b-[44px] border-[#111] ring-1 ring-gray-600 bg-black shadow-2xl aspect-[4/3] md:aspect-[16/10] mb-12">
      
      {/* Camera Dot (Top Center) */}
      <div className="absolute top-[-7px] left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#222]" />

      {/* Classy Home Button (Bottom Center) */}
      <div className="absolute bottom-[-34px] left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border border-[#2a2a2a] bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] shadow-inner flex items-center justify-center">
        <div className="w-2 h-2 rounded-[2px] border border-[#333]" />
      </div>

      {/* Screen Content */}
      <div className="w-full h-full overflow-hidden rounded-[0.4rem] relative bg-[#050505]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${project.slug}-${imgIdx}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative w-full h-full"
          >
            <Image
              src={images[imgIdx]}
              alt={`${project.meta.title} screenshot ${imgIdx + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
              className="object-contain"
              loading="lazy"
              quality={85}
            />
          </motion.div>
        </AnimatePresence>

        {/* Carousel Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full z-20">
            {images.map((_: string, i: number) => (
              <div 
                key={i} 
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === imgIdx ? 'bg-pink-500 w-3' : 'bg-white/40'}`} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export function ProjectsList({ projects }: { projects: any[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!projects || projects.length === 0) return null;

  const activeProject = projects[activeIndex];

  return (
    <section id="projects" className="py-16 md:py-20 px-6 md:px-14 lg:px-20 max-w-7xl mx-auto w-full">
      <div className="mb-12">
        <div className="flex flex-col gap-2">
          <ProjectsLogo />
          <h2 className="text-[36px] font-bold text-white tracking-tight">
            Projects
          </h2>
        </div>
      </div>

      {/* iPad Viewer Component */}
      <IPadViewer project={activeProject} />

      {/* Thumbnail Carousel */}
      <div className="flex justify-center max-w-5xl mx-auto mb-16 px-4">
        <div className="flex gap-3 md:gap-4 overflow-x-auto p-3 md:p-4 snap-x snap-mandatory scrollbar-hide bg-[#151515] border border-white/5 rounded-[1.5rem] md:rounded-[2rem] w-full max-w-fit">
          {projects.map((proj: any, idx: number) => {
            const isActive = idx === activeIndex;
            const thumbArray = Array.isArray(proj.meta.images) ? proj.meta.images : (typeof proj.meta.images === 'string' ? [proj.meta.images] : []);
            const thumbSrc = thumbArray.length > 0 ? thumbArray[0] : (proj.meta.image || '/assets/placeholder-project.png');
            
            return (
              <button
                key={proj.slug}
                onClick={() => setActiveIndex(idx)}
                className={`group flex-shrink-0 relative transition-all duration-300 snap-center
                  w-[3.25rem] h-[3.25rem] rounded-[12px] md:w-40 md:h-[5.5rem] md:rounded-[14px]
                  ${isActive 
                    ? 'z-10 scale-[1.05] shadow-[0_0_20px_rgba(217,70,239,0.35)]' 
                    : 'opacity-75 hover:opacity-100 hover:-translate-y-1'
                  }
                `}
              >
                {/* Desktop Active Gradient Border */}
                {isActive && (
                  <div className="hidden md:block absolute inset-0 rounded-[14px] bg-gradient-to-r from-pink-500 to-violet-500" />
                )}
                {/* Desktop Inactive Border */}
                {!isActive && (
                  <div className="hidden md:block absolute inset-0 rounded-[14px] bg-[#333]" />
                )}

                <div className={`
                  absolute inset-0 md:inset-[2.5px] rounded-[12px] md:rounded-[11.5px] overflow-hidden flex items-center justify-center transition-colors duration-300
                  ${isActive ? 'md:bg-black' : 'md:bg-transparent'}
                `}>
                  {/* Optimized Next.js Thumbnail Image */}
                  <div className="hidden md:block relative w-full h-full">
                    <Image 
                      src={thumbSrc} 
                      alt={proj.meta.title}
                      fill
                      sizes="(max-width: 768px) 60px, 160px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                      quality={60}
                    />
                  </div>
                  {!isActive && <div className="hidden md:block absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/20" />}

                  {/* The Number Badge */}
                  <div className={`
                    absolute md:bottom-2 md:left-2 flex items-center justify-center font-bold transition-all duration-300
                    inset-0 md:inset-auto md:w-8 md:h-8 rounded-[12px] md:rounded-[8px] text-[17px] md:text-[15px]
                    ${isActive 
                      ? 'bg-gradient-to-br from-pink-500 to-violet-500 text-white' 
                      : 'bg-[#313136] text-[#e4e4e7] group-hover:bg-[#3f3f46]'
                    }
                  `}>
                    {idx + 1}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Details Section */}
      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col md:flex-row gap-10 md:gap-20"
          >
            {/* Left Side: Title & Captions */}
            <div className="w-full md:w-[40%] flex flex-col">
              <h3 className="flex items-center justify-between font-serif text-3xl font-semibold italic text-white mb-8 tracking-wide">
                {activeProject.meta.title}
              </h3>
              
              <div className="flex flex-col">
                {activeProject.meta.caption1 && (
                  <div className="py-4 text-white font-semibold text-[17px] leading-snug tracking-tight">
                    {activeProject.meta.caption1}
                  </div>
                )}
                
                {(activeProject.meta.caption1 && activeProject.meta.caption2) && (
                  <div className="w-full h-[1px] bg-white/20" />
                )}
                
                {activeProject.meta.caption2 && (
                  <div className="py-4 text-white font-semibold text-[17px] leading-snug tracking-tight">
                    {activeProject.meta.caption2}
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Buttons & Description */}
            <div className="w-full md:w-[60%] flex flex-col">
              <div className="flex gap-4 mb-6">
                
                {/* Animated Interactive Live Button */}
                {activeProject.meta.liveLink && activeProject.meta.liveLink.trim() !== '' && (
                  <a 
                    href={activeProject.meta.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex items-center justify-center px-6 py-2.5 rounded-[10px] bg-[#111] text-white text-[15px] font-semibold overflow-hidden transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-[0_0_0_1px_rgba(236,72,153,0.5)] hover:shadow-[0_0_20px_rgba(217,70,239,0.4)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10 flex items-center gap-2">
                      <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" /> Live
                    </span>
                  </a>
                )}

                {/* Code Button */}
                {activeProject.meta.githubLink && activeProject.meta.githubLink.trim() !== '' && (
                  <a 
                    href={activeProject.meta.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 px-6 py-2.5 rounded-[10px] border border-white/20 bg-transparent text-white text-[15px] font-semibold hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-[1.03] active:scale-95"
                  >
                    <Github className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" /> Code
                  </a>
                )}
              </div>

              <div className="prose prose-invert prose-p:text-[#A1A1AA] prose-p:leading-[1.7] prose-p:text-[16px] max-w-none">
                <ReactMarkdown>{activeProject.content}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}
