import { pricing, type Tier, type TierId } from "@/content/pricing";
import { Button } from "@/components/ui/Button";
import { Check, Minus } from "./parts/Icons";
import { Marked } from "./parts/Marked";
import { PricingBilling } from "./parts/PricingBilling";
import { Kicker, display } from "./lower/Type";

/*
 * Pricing: the paper moment. One rate sheet on the navy page: three columns separated by hairlines,
 * the comparison rows on the same sheet. Growth carries a cyan top rule and a "Recommended" stamp.
 * The section root is exactly the height of the sheet so the fixed header turns light only over paper;
 * the navy gap above it is a separate dark band.
 */

/** Column template shared by the tier row and the comparison table (desktop). */
const cols = "lg:grid-cols-[26%_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]";
const growthTint = "bg-white/70";

function Value({ v }: { v: string | boolean }) {
  if (v === true)
    return (
      <>
        <Check className="size-[1.125rem] text-action" strokeWidth={2} />
        <span className="sr-only">{pricing.included}</span>
      </>
    );
  if (v === false)
    return (
      <>
        <Minus className="size-[1.125rem] text-ink/35" />
        <span className="sr-only">{pricing.notIncluded}</span>
      </>
    );
  return <>{v}</>;
}

function Price({ tier }: { tier: Tier }) {
  const amount = "text-[clamp(2.5rem,1.9rem+1.6vw,3.25rem)] font-extrabold leading-none tracking-[-0.045em] text-ink";
  const note = "text-[0.875rem] text-ink/75";
  return (
    <p className="flex min-h-[3.25rem] flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="group-data-[annual=true]/pricing:hidden">
        <span className={amount}>{tier.monthly}</span> <span className={note}>{tier.priceNote.monthly}</span>
      </span>
      <span className="hidden group-data-[annual=true]/pricing:inline">
        <span className={amount}>{tier.annual}</span> <span className={note}>{tier.priceNote.annual}</span>
      </span>
    </p>
  );
}

function TierColumn({ tier, level }: { tier: Tier; level: "h2" | "h3" }) {
  const Heading = level;
  const rec = !!tier.recommended;
  return (
    <li
      className={`relative flex flex-col border-t border-ink/12 px-6 pb-10 pt-10 sm:px-10 lg:border-l lg:border-t-0 lg:px-8 lg:pb-12 lg:pt-12 xl:px-10 ${
        rec ? growthTint : ""
      }`}
    >
      {rec && <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-cyan to-blue" />}
      <div className="flex items-start justify-between gap-4">
        <Heading className="text-[1.625rem] font-bold leading-none tracking-[-0.03em] text-ink">{tier.name}</Heading>
        {rec && (
          <span className="-mt-1 rotate-[-4deg] rounded-[5px] border-[1.5px] border-action/80 px-2 py-0.5 text-[0.8125rem] font-semibold tracking-[-0.005em] text-action">
            {pricing.recommendedLabel}
          </span>
        )}
      </div>
      <p className="mt-3 text-pretty text-[0.9375rem] leading-snug text-ink/70 lg:min-h-[2.75rem]">{tier.tagline}</p>
      <div className="mt-8">
        <Price tier={tier} />
      </div>
      <Button
        href={tier.cta.href}
        variant={rec ? "primary" : "ghost-light"}
        size="lg"
        trackAs={`pricing-${tier.id}`}
        className="mt-8 w-full"
      >
        {tier.cta.label}
      </Button>
      <ul className="mt-9 space-y-3">
        {tier.highlights.map((h) => (
          <li key={h} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-ink">
            <Check className="mt-0.5 size-4 shrink-0 text-action" strokeWidth={2} />
            {h}
          </li>
        ))}
      </ul>
      {/* Phones and tablets: the plan rows live in each column. */}
      <dl className="mt-9 space-y-3 border-t border-ink/12 pt-7 text-[0.9375rem] lg:hidden">
        {pricing.rows.map((r) => (
          <div key={r.label} className="flex items-start justify-between gap-6">
            <dt className="text-ink/70">{r.label}</dt>
            <dd className="flex items-center text-right font-medium text-ink">
              <Value v={r.values[tier.id]} />
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

const ids: TierId[] = ["starter", "growth", "fleet"];

export function PricingSection({ standalone = false }: { standalone?: boolean } = {}) {
  const c = pricing;
  const Title = standalone ? "h1" : "h2";
  return (
    <>
      {/* Navy gap above the sheet (keeps the header dark until the paper arrives). */}
      <div
        aria-hidden
        data-header="dark"
        className={`bg-navy-ink ${standalone ? "h-[calc(var(--header-h)+3rem)] sm:h-[calc(var(--header-h)+5rem)]" : "h-24 sm:h-32 lg:h-40"}`}
      />
      <section id="pricing" data-header="light" aria-labelledby="pricing-title" className="relative bg-navy-ink">
        <div className="container-x">
          <div
            data-pricing
            data-annual="false"
            className="group/pricing relative overflow-hidden rounded-[6px] bg-paper text-ink shadow-[0_60px_140px_-50px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.06)]"
          >
            {/* Letterhead */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-ink/12 px-6 py-4 text-[0.8125rem] text-ink/75 sm:px-10">
              <span className="font-medium text-ink/80">{c.sheetLabel}</span>
              <span>{c.sheetMeta}</span>
            </div>

            <header className="grid gap-x-12 gap-y-10 px-6 pb-14 pt-14 sm:px-10 sm:pb-16 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-end lg:pb-20 lg:pt-20">
              <div>
                <Kicker tone="light">{c.kicker}</Kicker>
                <Title id="pricing-title" className={`${display} mt-6 max-w-[15ch] text-ink`}>
                  {c.title}
                </Title>
              </div>
              <div className="lg:pb-3">
                <PricingBilling labels={c.toggle} />
              </div>
            </header>

            <ul className={`grid border-t border-ink/12 ${cols}`}>
              <li className="px-6 pb-2 pt-10 sm:px-10 lg:pb-12 lg:pt-12">
                <p className="max-w-[24rem] text-pretty text-[1.125rem] leading-[1.55] text-ink/75">{c.lede}</p>
              </li>
              {c.tiers.map((t) => (
                <TierColumn key={t.id} tier={t} level={standalone ? "h2" : "h3"} />
              ))}
            </ul>

            <table className="hidden w-full table-fixed border-collapse text-left text-[0.9375rem] lg:table">
              <caption className="sr-only">{c.tableCaption}</caption>
              <colgroup>
                <col className="w-[26%]" />
                <col />
                <col className={growthTint} />
                <col />
              </colgroup>
              <thead>
                <tr className="border-t border-ink/12">
                  <th scope="col" className="px-10 pb-4 pt-8 text-[0.8125rem] font-medium text-ink/75">
                    {c.tableCaption}
                  </th>
                  {c.tiers.map((t) => (
                    <th key={t.id} scope="col" className="border-l border-ink/12 px-8 pb-4 pt-8 text-[0.8125rem] font-medium text-ink/75 xl:px-10">
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.label} className="border-t border-ink/[0.08]">
                    <th scope="row" className="px-10 py-[1.125rem] font-medium text-ink">
                      {r.label}
                    </th>
                    {ids.map((id) => (
                      <td key={id} className="border-l border-ink/12 px-8 py-[1.125rem] text-ink xl:px-10">
                        <span className="flex items-center">
                          <Value v={r.values[id]} />
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="border-t border-ink/12 px-6 py-6 text-[0.8125rem] leading-relaxed text-ink/75 sm:px-10">
              <Marked text={c.footnote} />
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
