import Link from "next/link";
import type { Project } from "@/content/projects";
import { Tag } from "@/components/tag";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border-t border-border py-5"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-medium group-hover:text-accent">{project.title}</h3>
        <p className="font-mono text-sm text-muted">{project.year}</p>
      </div>
      <p className="mt-1 text-muted">{project.summary}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </ul>
    </Link>
  );
}
