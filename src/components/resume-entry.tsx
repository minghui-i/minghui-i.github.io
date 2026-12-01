import type { DatedEntry } from "@/content/resume";

export function ResumeEntry({ entry }: { entry: DatedEntry }) {
  return (
    <article className="border-t border-border py-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-medium">{entry.role}</h3>
        <p className="shrink-0 font-mono text-sm text-muted">{entry.dates}</p>
      </div>
      <p className="mt-1 text-muted">
        {entry.organization}
        <span aria-hidden="true"> · </span>
        <span className="sr-only">, </span>
        {entry.location}
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
        {entry.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}
