import { getProjectBySlug, getProjectSlugs } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Navbar } from '@/components/Navbar';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({ slug: slug.replace(/\.mdx$/, '') }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { meta, content } = getProjectBySlug(slug);
  return {
    title: `${meta.title} | Jashwanth J`,
    description: meta.description || content.trim().replace(/\s+/g, ' ').slice(0, 160),
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta, content } = getProjectBySlug(slug);

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 selection:bg-violet-500/30">
      <div className="absolute top-0 inset-x-0 h-[600px] w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/15 via-[#050505]/0 to-[#050505]/0 pointer-events-none -z-10" />
      
      <Navbar />
      
      <article className="pt-32 pb-20 px-6 md:px-12 max-w-6xl mx-auto">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-violet-400 hover:text-pink-400 mb-8 transition-colors text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
        
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-semibold text-white mb-6 leading-tight font-display tracking-tight">{meta.title}</h1>
          <div className="flex flex-wrap gap-2 mb-6">
            {meta.tech?.map((tech: string) => (
              <span key={tech} className="px-3 py-1 text-xs font-medium text-white/80 bg-white/10 rounded-full border border-white/5 backdrop-blur-sm shadow-[0_0_10px_rgba(255,255,255,0.02)]">
                {tech}
              </span>
            ))}
          </div>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl">{meta.description}</p>
          <div className="flex gap-3 flex-wrap mt-6">{meta.liveLink && <a className="rounded-xl border border-pink-400/40 bg-pink-500/10 px-4 py-2 text-pink-200" href={meta.liveLink} target="_blank" rel="noopener noreferrer">Live project ↗</a>}{meta.githubLink && <a className="rounded-xl border border-violet-400/40 bg-violet-500/10 px-4 py-2 text-violet-200" href={meta.githubLink} target="_blank" rel="noopener noreferrer">Source code ↗</a>}</div>
        </header>

        {(meta.images?.length || meta.image) && <div className="relative w-full h-[min(56vw,640px)] min-h-[290px] rounded-3xl border border-white/10 bg-[#13101b] overflow-hidden mb-8"><Image src={meta.image || meta.images?.[0] || ''} alt={`${meta.title} project preview`} fill sizes="(max-width: 768px) 100vw, 1100px" className="object-contain" priority /></div>}
        {meta.gallery?.map(group => <section key={group.title} className="mb-10"><h2 className="text-2xl text-white font-semibold mb-4">{group.title}</h2><div className="flex gap-4 overflow-x-auto pb-4">{group.images.map(src => <div key={src} className="relative shrink-0 w-[190px] md:w-[250px] h-[390px] md:h-[500px] rounded-2xl border border-white/10 bg-[#121019] overflow-hidden"><Image src={src} alt={`${meta.title}: ${group.title}`} fill sizes="250px" className="object-contain" /></div>)}</div></section>)}

        <div className="prose prose-invert prose-violet max-w-none prose-base prose-p:text-gray-300 prose-headings:text-white prose-headings:font-display prose-headings:font-medium prose-a:text-pink-400 prose-li:text-gray-300 bg-white/[0.02] border border-white/5 p-6 md:p-10 rounded-3xl shadow-xl backdrop-blur-sm">
          <MDXRemote source={content} />
        </div>
      </article>
      
      <footer className="border-t border-white/5 py-8 text-center text-gray-500 text-xs mt-8 bg-[#050505]">
        <p>© {new Date().getFullYear()} Jashwanth J. All rights reserved.</p>
      </footer>
    </div>
  )
}
