import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { currentRoles, previousRole } from "@/content/resume";

const links = [
  { href: `mailto:${profile.email}`, label: "Email" },
  { href: profile.github, label: "GitHub", external: true },
  { href: profile.linkedin, label: "LinkedIn", external: true },
  { href: profile.resumePdf, label: "Resume (PDF)" },
];

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="mt-4 text-lg leading-8">{profile.intro}</p>
      <p className="mt-4 leading-7 text-muted">{profile.bio}</p>
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-accent underline-offset-4 hover:underline"
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <Section title="Now">
        <ul>
          {currentRoles.map((role) => (
            <li
              key={role.organization}
              className="flex flex-col gap-1 border-t border-border py-4 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <p>
                <span className="font-medium">{role.role}</span>
                <span className="text-muted">, {role.organization}</span>
              </p>
              <p className="font-mono text-sm text-muted">{role.dates}</p>
            </li>
          ))}
          <li className="flex flex-col gap-1 border-t border-border py-4 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-muted">
              Previously: {previousRole.role}, {previousRole.organization}
            </p>
            <p className="font-mono text-sm text-muted">{previousRole.dates}</p>
          </li>
        </ul>
      </Section>

      <Section title="Selected projects">
        <ul>
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link
            href="/projects"
            className="text-accent underline-offset-4 hover:underline"
          >
            All projects
          </Link>
        </p>
      </Section>
    </>
  );
}
