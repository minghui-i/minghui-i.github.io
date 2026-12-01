import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted">That page is not on this site.</p>
      <p className="mt-6">
        <Link
          href="/"
          className="text-accent underline-offset-4 hover:underline"
        >
          Back home
        </Link>
      </p>
    </>
  );
}
