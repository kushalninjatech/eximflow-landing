import type { FAQPage, WithContext } from "schema-dts";
import { faq } from "@/content/faq";
import { Plus } from "./parts/Icons";
import { Marked } from "./parts/Marked";
import { Kicker, body, display } from "./lower/Type";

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

/* The answer settles in when a question opens (a response to the visitor, transform/opacity only). */
const css = `
@keyframes faq-in{from{opacity:0;transform:translate3d(0,-6px,0)}to{opacity:1;transform:none}}
.faq-item[open] .faq-a{animation:faq-in .45s cubic-bezier(.16,1,.3,1) both}
.faq-item summary::-webkit-details-marker{display:none}
`;

/** FAQ: dark, two columns. Headline sticky on the left, native <details> accordion on the right. */
export function FaqSection() {
  const c = faq;
  return (
    <section id="faq" data-header="dark" aria-labelledby="faq-title" className="relative bg-navy-ink py-28 text-white sm:py-36 lg:py-44">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <style href="eximflow-faq" precedence="default">
        {css}
      </style>
      <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+4rem)]">
            <Kicker>{c.kicker}</Kicker>
            <h2 id="faq-title" className={`${display} mt-6 max-w-[8ch]`}>
              {c.title}
            </h2>
            <p className={`${body} mt-7 max-w-[24rem] text-white/72`}>{c.lede}</p>
            <p className="mt-8 text-[1.0625rem] text-white/72">
              {c.contactLabel}{" "}
              <a
                href={`mailto:${c.email}`}
                className="font-medium text-white underline decoration-white/30 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-white"
              >
                {c.email}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-white/12">
            {c.items.map((item) => (
              <li key={item.q} className="border-b border-white/12">
                <details className="faq-item group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-md py-7 transition-colors sm:py-8">
                    <h3 className="text-pretty text-[1.1875rem] font-semibold leading-[1.3] tracking-[-0.02em] text-white sm:text-[1.375rem]">
                      {item.q}
                    </h3>
                    <span
                      aria-hidden
                      className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-[transform,background-color,border-color,color] duration-300 ease-out-expo group-open:rotate-45 group-open:border-white group-open:bg-white group-open:text-navy-ink group-hover:border-white/50"
                    >
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <p className="faq-a max-w-[40rem] pb-9 pr-4 text-pretty text-[1.125rem] leading-[1.65] text-white/72 sm:pr-16">
                    <Marked text={item.a} tone="dark" />
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
