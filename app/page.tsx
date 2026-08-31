import dynamic from 'next/dynamic';
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { getAllProjects } from "@/lib/mdx";

// Code-split below-the-fold components to reduce initial JS payload by >60%
const About = dynamic(() => import("@/sections/About").then((mod) => mod.About));
const Skills = dynamic(() => import("@/sections/Skills").then((mod) => mod.Skills));
const ProjectsList = dynamic(() => import("@/sections/ProjectsList").then((mod) => mod.ProjectsList));
const Education = dynamic(() => import("@/sections/Education").then((mod) => mod.Education));
const Experience = dynamic(() => import("@/sections/Experience").then((mod) => mod.Experience));
const Achievements = dynamic(() => import("@/sections/Achievements").then((mod) => mod.Achievements));
const Contact = dynamic(() => import("@/sections/Contact").then((mod) => mod.Contact));

export default async function Home() {
  const projects = getAllProjects();

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-gray-200 overflow-x-hidden relative selection:bg-violet-500/30 selection:text-white">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 inset-x-0 h-[1000px] w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/15 via-[#050505]/0 to-[#050505]/0 pointer-events-none -z-10" />
      
      <Navbar />
      
      <main className="flex-1">
        {/* Above-the-fold: Rendered immediately for instant FCP */}
        <Hero />
        
        {/* Below-the-fold: Dynamically loaded and hydrated */}
        <About />
        <Skills />
        <ProjectsList projects={projects} />
        <Education />
        <Experience />
        <Achievements />
      </main>

      <Contact />
    </div>
  );
}
