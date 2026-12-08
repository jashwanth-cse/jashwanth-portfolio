import { getAllProjects } from "@/lib/mdx";
import { JashOS } from '@/components/JashOS';
import { PortfolioIndex } from '@/components/PortfolioIndex';

export default async function Home() {
  const projects = getAllProjects();

  return <><JashOS projects={projects} /><PortfolioIndex projects={projects} /></>;
}
