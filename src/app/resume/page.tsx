import type { Metadata } from "next";
import { ResumeEntry } from "@/components/resume-entry";
import { Section } from "@/components/section";
import { profile } from "@/content/profile";
import {
  awards,
  education,
  experience,
  research,
  skills,
} from "@/content/resume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Education, experience, research, and skills for Minghui Zhang, a computer engineering student at the University of Pennsylvania.",
};

export default function ResumePage() {
  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
        <a
          href={profile.resumePdf}
          download
          className="text-sm text-accent underline-offset-4 hover:underline"
        >
          Download PDF
        </a>
      </div>
      <p className="mt-4 text-muted">{profile.intro}</p>

      <Section title="Education">
        <article className="border-t border-border py-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-medium">{education.school}</h3>
            <p className="font-mono text-sm text-muted">{education.dates}</p>
          </div>
          <p className="mt-1 text-muted">
            {education.degree}
            <span aria-hidden="true"> · </span>
            GPA {education.gpa}
          </p>
          <p className="mt-1 text-sm text-muted">{education.location}</p>
          <p className="mt-3 text-sm leading-6">
            <span className="text-muted">Coursework: </span>
            {education.coursework.join(", ")}
          </p>
        </article>
      </Section>

      <Section title="Experience">
        {experience.map((entry) => (
          <ResumeEntry key={`${entry.organization}-${entry.dates}`} entry={entry} />
        ))}
      </Section>

      <Section title="Research">
        {research.map((entry) => (
          <ResumeEntry key={`${entry.organization}-${entry.dates}`} entry={entry} />
        ))}
      </Section>

      <Section title="Skills">
        <ul className="border-t border-border">
          {skills.map((group) => (
            <li key={group.label} className="py-4">
              <p className="text-sm text-muted">{group.label}</p>
              <p className="mt-1">{group.items.join(", ")}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Awards">
        <ul className="list-disc space-y-2 border-t border-border py-5 pl-5">
          {awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
