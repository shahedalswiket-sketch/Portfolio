import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-5 pt-24">
      <p className="font-mono text-sm text-accent">$ cd ./this-page</p>
      <p className="mt-1 font-mono text-sm text-muted">error: no such file or directory (404)</p>
      <h1 className="mt-6 text-3xl font-semibold text-ink">Page not found</h1>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-accent px-6 font-medium text-accent-ink hover:opacity-90"
      >
        Back home
      </Link>
    </div>
  );
}
