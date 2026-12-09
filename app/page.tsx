import { getAllProjects } from "@/lib/mdx";
import { JashOS } from '@/components/JashOS';
import { portfolio } from '@/content/portfolio';

export default async function Home() {
  const projects = getAllProjects();
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolio.name,
    description: portfolio.professionalSummary,
    url: 'https://jashh.me',
    sameAs: portfolio.socials.map(item => item.href).filter(href => href.startsWith('https://')),
    worksFor: portfolio.experiences.map(item => ({ '@type': 'Organization', name: item.company })),
    award: portfolio.hackathons.map(item => item.title),
    hasCredential: portfolio.certifications.map(item => ({ '@type': 'EducationalOccupationalCredential', name: item.title, recognizedBy: { '@type': 'Organization', name: item.issuer } })),
    subjectOf: projects.map(project => ({ '@type': 'CreativeWork', name: project.meta.title, description: project.meta.description, url: `https://jashh.me/projects/${project.slug}` })),
  };

  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} /><JashOS projects={projects} /></>;
}
