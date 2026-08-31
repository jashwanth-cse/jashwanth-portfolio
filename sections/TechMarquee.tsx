import { SiFirebase, SiGooglecloud, SiMongodb, SiSelenium, SiNodedotjs, SiReact } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const techStack = [
  { name: 'Firebase', icon: SiFirebase, color: 'text-yellow-400' },
  { name: 'Google Cloud', icon: SiGooglecloud, color: 'text-blue-400' },
  { name: 'AWS', icon: FaAws, color: 'text-orange-400' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
  { name: 'Selenium', icon: SiSelenium, color: 'text-green-400' },
  { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
  { name: 'React Native', icon: SiReact, color: 'text-blue-400' },
];

const marqueeItems = [...techStack, ...techStack, ...techStack];

export function TechMarquee() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-5xl mx-auto px-6 md:px-12 mb-12 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3 font-display tracking-tight">Technologies I've Worked With</h2>
        <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Hands-on experience building real-world products using modern development and cloud technologies.
        </p>
      </div>

      <div className="relative flex overflow-x-hidden group max-w-[100vw]">
        <div className="absolute inset-y-0 left-0 w-24 md:w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap py-4">
          {marqueeItems.map((tech, idx) => (
            <div key={`${tech.name}-${idx}`} className="flex items-center gap-3 px-8 md:px-16 transition-transform hover:scale-105 duration-300 cursor-default">
              <tech.icon className={`w-8 h-8 md:w-10 md:h-10 ${tech.color} drop-shadow-[0_0_10px_rgba(255,255,255,0.05)]`} />
              <span className="text-lg md:text-xl font-medium text-white/80">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
