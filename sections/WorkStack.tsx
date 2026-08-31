'use client';
import { useState } from 'react';
import { 
  SiJavascript, SiNextdotjs, SiReact, SiHtml5, SiTailwindcss, 
  SiNodedotjs, SiExpress, SiFirebase, SiFastapi, 
  SiDocker, SiGithubactions, 
  SiMysql, SiPostgresql, SiMongodb, 
  SiGooglecloud, SiRailway, SiGithub, SiCplusplus, SiC, SiSelenium 
} from 'react-icons/si';
import { FaAws, FaCss3Alt } from 'react-icons/fa';
import { TbApi } from 'react-icons/tb';

type Category = 'Frontend' | 'Backend' | 'DevOps' | 'Databases' | 'Cloud' | 'Other';

const CATEGORIES: Category[] = ['Frontend', 'Backend', 'DevOps', 'Databases', 'Cloud', 'Other'];

const SKILLS = [
  { name: 'JavaScript', category: 'Frontend', Icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Next.js', category: 'Frontend', Icon: SiNextdotjs, color: '#ffffff' },
  { name: 'React.js', category: 'Frontend', Icon: SiReact, color: '#61DAFB' },
  { name: 'HTML', category: 'Frontend', Icon: SiHtml5, color: '#E34F26' },
  { name: 'React Native', category: 'Frontend', Icon: SiReact, color: '#61DAFB' },
  { name: 'CSS', category: 'Frontend', Icon: FaCss3Alt, color: '#1572B6' },
  { name: 'Tailwind CSS', category: 'Frontend', Icon: SiTailwindcss, color: '#06B6D4' },

  { name: 'Node.js', category: 'Backend', Icon: SiNodedotjs, color: '#339933' },
  { name: 'Express.js', category: 'Backend', Icon: SiExpress, color: '#ffffff' },
  { name: 'Firebase', category: 'Backend', Icon: SiFirebase, color: '#FFCA28' },
  { name: 'REST APIs', category: 'Backend', Icon: TbApi, color: '#009688' },
  { name: 'FastAPI', category: 'Backend', Icon: SiFastapi, color: '#009688' },

  { name: 'Docker', category: 'DevOps', Icon: SiDocker, color: '#2496ED' },
  { name: 'CI/CD', category: 'DevOps', Icon: SiGithubactions, color: '#2088FF' },

  { name: 'MySQL', category: 'Databases', Icon: SiMysql, color: '#4479A1' },
  { name: 'PostgreSQL', category: 'Databases', Icon: SiPostgresql, color: '#4169E1' },
  { name: 'MongoDB', category: 'Databases', Icon: SiMongodb, color: '#47A248' },
  { name: 'Firestore', category: 'Databases', Icon: SiFirebase, color: '#FFCA28' },

  { name: 'AWS', category: 'Cloud', Icon: FaAws, color: '#FF9900' },
  { name: 'GCP', category: 'Cloud', Icon: SiGooglecloud, color: '#4285F4' },
  { name: 'Railway', category: 'Cloud', Icon: SiRailway, color: '#ffffff' },

  { name: 'Github', category: 'Other', Icon: SiGithub, color: '#ffffff' },
  { name: 'C++/C', category: 'Other', Icon: SiCplusplus, color: '#00599C' },
  { name: 'Selenium', category: 'Other', Icon: SiSelenium, color: '#43B02A' },
];

export function WorkStack() {
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <div className="mt-16">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Left Column - Titles */}
        <div className="flex-shrink-0 lg:w-48">
          <div className="flex flex-col gap-10 lg:pt-2">
            <h4 className="text-[1.2rem] font-bold text-white flex items-center justify-between">
              Skills <span className="text-white/50">→</span>
            </h4>
            <h4 className="text-[1.2rem] font-bold text-white flex items-center justify-between">
              Work Stack <span className="text-white/50">→</span>
            </h4>
          </div>
        </div>

        {/* Right Column - Interactive Content */}
        <div className="flex-1">
          {/* Categories */}
          <div className="flex flex-wrap gap-3 md:gap-4 mb-16">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onMouseEnter={() => setHoveredCategory(cat)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={`px-[16px] py-[6px] rounded-[10px] text-sm font-semibold transition-all duration-300
                  ${hoveredCategory === cat 
                    ? 'bg-gradient-to-r from-pink-500 to-violet-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
                    : 'bg-[#1A1A1A]/80 text-gray-400 hover:bg-[#252525] hover:text-gray-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid of Skills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-6 gap-x-8">
            {SKILLS.map((skill, index) => {
              const isHighlighted = hoveredCategory === skill.category || hoveredSkill === skill.name;
              const isDimmed = (hoveredCategory !== null && hoveredCategory !== skill.category) || (hoveredSkill !== null && hoveredSkill !== skill.name);
              const Icon = skill.Icon;
              
              return (
                <div 
                  key={index} 
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className={`flex items-center gap-3.5 transition-all duration-300 cursor-default ${
                    isDimmed ? 'opacity-20 grayscale' : 'opacity-100'
                  }`}
                >
                  <Icon 
                    className={`w-5 h-5 transition-colors duration-300 ${isHighlighted ? 'drop-shadow-md' : ''}`}
                    style={{ color: isHighlighted ? skill.color : '#888888' }} 
                  />
                  <span className={`text-[16px] font-medium tracking-wide transition-colors duration-300 ${
                    isHighlighted ? 'text-white' : 'text-gray-400'
                  }`}>
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
