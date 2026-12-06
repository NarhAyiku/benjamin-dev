import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-content-center gap-4 p-6">
      <h1 className="text-3xl font-semibold text-primary">No such page</h1>
      <p>That address doesn&apos;t lead anywhere on this site.</p>
      <Link href="/" className="text-highlight underline underline-offset-4">
        Go to the home page
      </Link>
    </main>
  );
}
