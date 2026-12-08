'use client';
import { useState } from 'react';
import { workStack } from '@/content/portfolio';
import { 
  SiJavascript, SiNextdotjs, SiReact, SiHtml5, SiTailwindcss, 
  SiNodedotjs, SiExpress, SiFirebase, SiFastapi, 
  SiDocker, SiGithubactions, 
  SiMysql, SiPostgresql, SiMongodb, 
  SiGooglecloud, SiRailway, SiGithub, SiCplusplus, SiC, SiSelenium, SiPython, SiOpenjdk, SiApachemaven, SiGradle
} from 'react-icons/si';
import { FaAws, FaCss3Alt } from 'react-icons/fa';
import { TbApi } from 'react-icons/tb';

type Category = keyof typeof workStack;
const CATEGORIES = Object.keys(workStack) as Category[];
const ICONS = [SiJavascript, SiNextdotjs, SiReact, SiHtml5, SiReact, FaCss3Alt, SiTailwindcss, SiNodedotjs, SiExpress, SiFirebase, TbApi, SiFastapi, SiPython, SiOpenjdk, SiDocker, SiGithubactions, SiApachemaven, SiGradle, SiMysql, SiPostgresql, SiMongodb, SiFirebase, FaAws, SiGooglecloud, SiRailway, SiGithub, SiCplusplus, SiSelenium];
const COLORS = ['#F7DF1E','#ffffff','#61DAFB','#E34F26','#61DAFB','#1572B6','#06B6D4','#339933','#ffffff','#FFCA28','#009688','#009688','#3776AB','#E76F00','#2496ED','#2088FF','#C71A36','#02303A','#4479A1','#4169E1','#47A248','#FFCA28','#FF9900','#4285F4','#ffffff','#ffffff','#00599C','#43B02A'];
const SKILLS = CATEGORIES.flatMap(category => workStack[category].map(name => ({ name, category }))).map((skill,index) => ({ ...skill, Icon: ICONS[index], color: COLORS[index] }));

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
                onFocus={() => setHoveredCategory(cat)}
                onBlur={() => setHoveredCategory(null)}
                onClick={() => setHoveredCategory(current => current === cat ? null : cat)}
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
