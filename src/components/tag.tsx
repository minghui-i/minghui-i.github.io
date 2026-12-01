export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-border px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </li>
  );
}
