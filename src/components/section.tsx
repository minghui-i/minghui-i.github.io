export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <h2 className="font-mono text-xs tracking-wide text-muted uppercase">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
