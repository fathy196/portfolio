import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap not-found">
      <h1>This page doesn&apos;t exist</h1>
      <p className="lead">It may have moved, or the link has a typo.</p>
      <Link href="/" className="btn solid">
        Go to the home page
      </Link>
    </section>
  );
}
