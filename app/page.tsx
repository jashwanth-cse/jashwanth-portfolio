import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { ProjectsList } from "@/sections/ProjectsList";
import { Education } from "@/sections/Education";
import { Experience } from "@/sections/Experience";
import { Achievements } from "@/sections/Achievements";
import { Contact } from "@/sections/Contact";
import { getAllProjects } from "@/lib/mdx";

export default async function Home() {
  const projects = getAllProjects();

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-gray-200 overflow-x-hidden relative selection:bg-violet-500/30 selection:text-white">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 inset-x-0 h-[1000px] w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/15 via-[#050505]/0 to-[#050505]/0 pointer-events-none -z-10" />
      
      <Navbar />
      
      <main className="flex-1">
        <Hero />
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
