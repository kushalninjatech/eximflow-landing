import type { Metadata } from "next";
import { Suspense } from "react";
import { DemoForm } from "@/components/forms/DemoForm";
import { Chip } from "@/components/ui/Chip";
import { site, type CtaIntent } from "@/content/site";
import { isIntent } from "@/lib/leads/schema";
import { pageMetadata } from "@/lib/seo";
import { contactIntro, contactMeta, reassurance, type ReassuranceIcon } from "@/content/contact";

export const metadata: Metadata = pageMetadata({
  title: contactMeta.title,
  description: contactMeta.description,
  path: "/contact",
});

type SearchParams = PageProps<"/contact">["searchParams"];

async function resolveIntent(searchParams: SearchParams): Promise<CtaIntent> {
  const raw = (await searchParams).intent;
  const value = Array.isArray(raw) ? raw[0] : raw;
  return isIntent(value) ? value : "partner";
}

/* ---------- intent-dependent parts (streamed; the design-partner variant is the static fallback) ---------- */

/** Keeps "30-minute" on one line instead of breaking after the hyphen. */
function KeepHyphenated({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** `heading={false}` for the Suspense fallback: the streamed version holds the page's only h1. */
function Intro({ intent, heading = true }: { intent: CtaIntent; heading?: boolean }) {
  const copy = contactIntro[intent];
  const Title = heading ? "h1" : "p";
  return (
    <div>
      <Chip tone="light" dot="cyan" className="text-ink/80">
        {copy.eyebrow}
      </Chip>
      <Title className="mt-5 text-balance text-[clamp(2.375rem,1.5rem+2.6vw,3.75rem)] font-bold leading-[1.02] tracking-display text-ink">
        <KeepHyphenated text={copy.title} />
      </Title>
      <p className="mt-5 max-w-[42ch] text-pretty text-lede text-muted">{copy.lede}</p>
    </div>
  );
}

async function IntroFor({ searchParams }: { searchParams: SearchParams }) {
  return <Intro intent={await resolveIntent(searchParams)} />;
}

function FormFor({ intent }: { intent: CtaIntent }) {
  return <DemoForm key={intent} intent={intent} submitLabel={contactIntro[intent].submit} />;
}

async function FormForParams({ searchParams }: { searchParams: SearchParams }) {
  return <FormFor intent={await resolveIntent(searchParams)} />;
}

/* ---------- static parts ---------- */

function Icon({ name }: { name: ReassuranceIcon }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-[18px]">
      {name === "clock" && (
        <>
          <circle cx="10" cy="10" r="7" {...common} />
          <path d="M10 6.5V10l2.5 1.5" {...common} />
        </>
      )}
      {name === "doc" && (
        <>
          <path d="M5.5 2.75h6l3 3v11.5h-9z" {...common} />
          <path d="M11.5 2.75v3h3M8 10h4.5M8 13h3" {...common} />
        </>
      )}
      {name === "box" && (
        <>
          <path d="m10 2.75 6.5 3.5v7.5L10 17.25l-6.5-3.5v-7.5z" {...common} />
          <path d="m3.5 6.25 6.5 3.5 6.5-3.5M10 9.75v7.5" {...common} />
        </>
      )}
    </svg>
  );
}

function Reassurance() {
  return (
    <ul className="grid gap-5" aria-label="What to expect">
      {reassurance.map((item) => (
        <li key={item.title} className="flex gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-navy text-cyan shadow-[0_8px_20px_-12px_rgb(37_48_66/0.9)]">
            <Icon name={item.icon} />
          </span>
          <div className="pt-0.5">
            <p className="text-[0.9875rem] font-semibold tracking-[-0.01em] text-ink">{item.title}</p>
            <p className="mt-1 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -right-[18%] -top-[30%] h-[720px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(10_210_238/0.16),transparent)] blur-2xl" />
      <div className="absolute -left-[20%] top-[35%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(21_134_210/0.10),transparent)] blur-2xl" />
      <div
        className="absolute inset-0 opacity-[0.5] [background-image:linear-gradient(rgb(31_42_58/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(31_42_58/0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_55%_at_70%_0%,black,transparent)]"
      />
    </div>
  );
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <section data-header="light" className="relative isolate bg-paper">
      <Backdrop />
      <div className="container-x grid gap-10 pb-20 pt-[calc(var(--header-h)+40px)] sm:pt-[calc(var(--header-h)+64px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,580px)] lg:gap-16 lg:pb-28 xl:gap-24">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start">
          <Suspense fallback={<Intro intent="partner" heading={false} />}>
            <IntroFor searchParams={searchParams} />
          </Suspense>
          <div className="mt-10 border-t border-ink/10 pt-8 lg:mt-12">
            <Reassurance />
          </div>
          <p className="mt-10 hidden text-[0.9375rem] text-muted lg:block">
            Prefer email?{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
              {site.email}
            </a>
          </p>
        </div>

        <div className="relative">
          <div className="rounded-[20px] border border-ink/[0.08] bg-white p-5 shadow-[0_1px_2px_rgb(15_21_32/0.05),0_40px_90px_-50px_rgb(15_21_32/0.45)] min-[400px]:p-6 sm:p-8">
            <Suspense fallback={<FormFor intent="partner" />}>
              <FormForParams searchParams={searchParams} />
            </Suspense>
          </div>
          <p className="mt-6 text-center text-[0.9375rem] text-muted lg:hidden">
            Prefer email?{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-ink underline decoration-ink/25 underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
