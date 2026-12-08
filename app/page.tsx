import { getAllProjects } from "@/lib/mdx";
import { JashOS } from '@/components/JashOS';

export default async function Home() {
  const projects = getAllProjects();

  return <JashOS projects={projects} />;
}
