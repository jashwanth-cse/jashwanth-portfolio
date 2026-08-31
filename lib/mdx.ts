import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectsDirectory = path.join(process.cwd(), 'content/projects');

export function getProjectSlugs() {
  if (!fs.existsSync(projectsDirectory)) return [];
  return fs.readdirSync(projectsDirectory);
}

export function getProjectBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(projectsDirectory, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return { 
    slug: realSlug, 
    meta: data as { 
      title: string; 
      description: string; 
      date: string; 
      tech: string[];
      image?: string;
      images?: string[];
      liveLink?: string;
      githubLink?: string;
      caption1?: string;
      caption2?: string;
    }, 
    content 
  };
}

export function getAllProjects() {
  const slugs = getProjectSlugs();
  const projects = slugs.map((slug) => getProjectBySlug(slug))
    .sort((a, b) => (new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime()));
  return projects;
}
