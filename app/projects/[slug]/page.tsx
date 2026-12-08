import { getProjectBySlug, getProjectSlugs } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Navbar } from '@/components/Navbar';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({ slug: slug.replace(/\.mdx$/, '') }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { meta, content } = getProjectBySlug(slug);
  return {
    title: `${meta.title} | Jashwanth J`,
    description: content.trim().replace(/\s+/g, ' '),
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
      
      <article className="pt-32 pb-20 px-6 md:px-12 max-w-3xl mx-auto">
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
          <p className="text-base md:text-lg text-gray-400 leading-relaxed">{meta.description}</p>
        </header>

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
