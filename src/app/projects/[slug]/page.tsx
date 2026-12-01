import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tag } from "@/components/tag";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  const { default: WriteUp } = await import(`@/content/projects/${slug}.mdx`);

  return (
    <article>
      <p className="text-sm">
        <Link
          href="/projects"
          className="text-accent underline-offset-4 hover:underline"
        >
          Projects
        </Link>
      </p>
      <p className="mt-6 font-mono text-sm text-muted">{project.year}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        {project.title}
      </h1>
      <p className="mt-4 text-lg leading-8">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </ul>
      {project.href ? (
        <p className="mt-4 text-sm">
          <a
            href={project.href}
            className="text-accent underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code
          </a>
        </p>
      ) : null}
      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none prose-headings:font-semibold prose-h2:text-xl prose-p:leading-7 prose-a:text-accent">
        <WriteUp />
      </div>
    </article>
  );
}
