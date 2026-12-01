import type { FAQPage, WithContext } from "schema-dts";
import { faq } from "@/content/faq";
import { Plus } from "./parts/Icons";
import { SectionHeader, ri } from "./parts/SectionHeader";

/** Answers in the JSON-LD drop internal placeholders so search engines never index them. */
const clean = (s: string) => s.replace(/\s*\[CONFIRM\]\s*/g, " ").replace(/\s{2,}/g, " ").trim();

const jsonLd: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: clean(item.a) },
  })),
};

export function FaqSection() {
  const c = faq;
  return (
    <section id="faq" data-header="light" aria-labelledby="faq-title" className="relative bg-paper py-24 sm:py-32 lg:py-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <SectionHeader id="faq-title" eyebrow={c.eyebrow} title={c.title} lede={c.lede} />
            <p data-reveal style={ri(3)} className="mt-8 text-[0.9375rem] text-muted">
              {c.contactLabel}{" "}
              <a
                href={`mailto:${c.email}`}
                className="font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {c.email}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-ink/10">
            {c.items.map((item, i) => (
              <li key={item.q} data-reveal style={ri(Math.min(i, 4))} className="border-b border-ink/10">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-md py-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-pretty text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[1.25rem]">
                      {item.q}
                    </h3>
                    <span
                      aria-hidden
                      className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-[transform,background-color,border-color] duration-300 ease-out-expo group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white"
                    >
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <p className="-mt-1 max-w-[40rem] pb-7 pr-12 text-pretty text-[1rem] leading-relaxed text-muted">{item.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
