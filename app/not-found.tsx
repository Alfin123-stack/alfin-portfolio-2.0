import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[80svh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-6xl font-semibold tracking-tight sm:text-8xl">
          Page not found
        </h1>
        <p className="mx-auto mt-6 max-w-sm text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Back home
        </Link>
      </div>
    </main>
  );
}
