import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software and research projects by Minghui Zhang.",
};

export default function ProjectsPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-4 leading-7 text-muted">
        Write-ups for software and research I have shipped or led.
      </p>
      <ul className="mt-10">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
