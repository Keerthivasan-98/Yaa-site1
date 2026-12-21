import Link from "next/link";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative isolate -mt-20 flex min-h-[80svh] items-center overflow-hidden pt-20 text-ink">
      <Aurora className="-z-10 opacity-70" />
      <Container className="py-24">
        <p aria-hidden className="text-gradient font-display text-[clamp(6rem,18vw,14rem)] font-extrabold leading-none">
          404
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-ink">Page not found</h1>
        <p className="mt-3 max-w-md text-ink/70">The page you are looking for does not exist or has moved.</p>
        <Link
          href="/"
          className="clay-btn-primary mt-8 inline-block rounded-full px-7 py-3.5 text-sm font-bold"
        >
          Back to home
        </Link>
      </Container>
    </section>
  );
}
