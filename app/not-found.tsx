import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { notFound } from "@/content/notFound";

export const metadata: Metadata = {
  title: notFound.meta.title,
  robots: { index: false, follow: true },
};

/** 404 for any unknown URL: real links back into the site instead of a dead end. */
export default function NotFound() {
  const c = notFound;
  return (
    <>
      <Header />
      <main id="main" data-header="light" className="bg-paper pb-24 pt-36 sm:pb-32 sm:pt-48">
        <div className="container-x max-w-[56rem]">
          <p className="text-[0.9375rem] font-medium text-ink/70">{c.kicker}</p>
          <h1 className="mt-4 text-balance text-[clamp(2.5rem,1.5rem+3vw,4.5rem)] font-extrabold leading-[1] tracking-display text-ink">
            {c.title}
          </h1>
          <p className="mt-6 max-w-[38rem] text-pretty text-[1.125rem] leading-[1.6] text-muted">{c.lede}</p>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2">
            {c.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block h-full rounded-[14px] border border-ink/[0.08] bg-white p-5 transition-colors hover:border-ink/25"
                >
                  <span className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">{l.label}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">{l.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
