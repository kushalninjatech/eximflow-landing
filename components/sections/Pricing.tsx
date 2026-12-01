import { pricing, type Tier, type TierId } from "@/content/pricing";
import { Button } from "@/components/ui/Button";
import { Check, Minus } from "./parts/Icons";
import { PricingBilling } from "./parts/PricingBilling";
import { SectionHeader, ri } from "./parts/SectionHeader";

function Value({ v, dark = false }: { v: string | boolean; dark?: boolean }) {
  if (v === true)
    return (
      <>
        <Check className={`size-4 ${dark ? "text-cyan" : "text-action"}`} strokeWidth={2} />
        <span className="sr-only">{pricing.included}</span>
      </>
    );
  if (v === false)
    return (
      <>
        <Minus className={`size-4 ${dark ? "text-white/45" : "text-ink/35"}`} />
        <span className="sr-only">{pricing.notIncluded}</span>
      </>
    );
  return <>{v}</>;
}

function Price({ tier, dark }: { tier: Tier; dark: boolean }) {
  const amount = `text-[2.75rem] font-bold leading-none tracking-[-0.04em] ${dark ? "text-white" : "text-ink"}`;
  const note = `text-[0.875rem] ${dark ? "text-white/70" : "text-muted"}`;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="group-data-[annual=true]/pricing:hidden">
        <span className={amount}>{tier.monthly}</span> <span className={note}>{tier.priceNote.monthly}</span>
      </span>
      <span className="hidden group-data-[annual=true]/pricing:inline">
        <span className={amount}>{tier.annual}</span> <span className={note}>{tier.priceNote.annual}</span>
      </span>
    </p>
  );
}

function TierCard({ tier, i, level = "h3" }: { tier: Tier; i: number; level?: "h2" | "h3" }) {
  const Heading = level;
  const dark = !!tier.recommended;
  return (
    <li
      data-reveal
      style={ri(i + 1)}
      className={`relative flex flex-col rounded-card p-6 sm:p-8 ${
        dark
          ? "bg-navy text-white shadow-[0_40px_80px_-40px_rgb(15_21_32/0.7)] ring-1 ring-white/10 lg:-my-4 lg:py-12"
          : "border border-ink/10 bg-white"
      }`}
    >
      {dark && (
        <>
          <span aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-card bg-[radial-gradient(80%_50%_at_50%_0%,rgb(10_210_238/0.16),transparent)]"
          />
        </>
      )}
      <div className="relative flex items-center justify-between gap-3">
        <Heading className={`text-[1.375rem] font-semibold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{tier.name}</Heading>
        {tier.recommended && (
          <span className="rounded-full bg-gradient-to-r from-cyan to-blue px-2.5 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-navy-ink">
            {pricing.recommendedLabel}
          </span>
        )}
      </div>
      <p className={`relative mt-2 min-h-[3rem] text-[0.9375rem] leading-snug ${dark ? "text-white/70" : "text-muted"}`}>{tier.tagline}</p>
      <div className="relative mt-6">
        <Price tier={tier} dark={dark} />
      </div>
      <Button
        href={tier.cta.href}
        variant={dark ? "light" : "ghost-light"}
        size="lg"
        trackAs={`pricing-${tier.id}`}
        className="relative mt-7 w-full"
      >
        {tier.cta.label}
      </Button>
      <ul className={`relative mt-8 space-y-3 border-t pt-6 ${dark ? "border-white/10" : "border-ink/[0.08]"}`}>
        {tier.highlights.map((h) => (
          <li key={h} className={`flex items-start gap-3 text-[0.9375rem] ${dark ? "text-white/85" : "text-ink"}`}>
            <Check className={`mt-0.5 size-4 shrink-0 ${dark ? "text-cyan" : "text-action"}`} strokeWidth={2} />
            {h}
          </li>
        ))}
      </ul>
      {/* Phones and tablets: the full plan details live in the card. */}
      <dl className={`relative mt-6 space-y-2.5 border-t pt-6 text-[0.875rem] lg:hidden ${dark ? "border-white/10" : "border-ink/[0.08]"}`}>
        {pricing.rows.map((r) => (
          <div key={r.label} className="flex items-start justify-between gap-4">
            <dt className={dark ? "text-white/70" : "text-muted"}>{r.label}</dt>
            <dd className={`flex items-center text-right font-medium ${dark ? "text-white" : "text-ink"}`}>
              <Value v={r.values[tier.id]} dark={dark} />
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
  return (
    <section
      id="pricing"
      data-header="light"
      aria-labelledby="pricing-title"
      className={`relative bg-white ${standalone ? "pb-24 pt-36 sm:pb-32 sm:pt-44" : "py-24 sm:py-32 lg:py-40"}`}
    >
      <div className="container-x">
        <SectionHeader
          id="pricing-title"
          as={standalone ? "h1" : "h2"}
          align="center"
          eyebrow={c.eyebrow}
          title={c.title}
          lede={c.lede}
        />

        <div data-reveal style={ri(3)} className="mt-10">
          <PricingBilling labels={c.toggle}>
            <ul className="mx-auto mt-12 grid max-w-[28rem] gap-4 lg:mt-16 lg:max-w-none lg:grid-cols-3 lg:items-stretch lg:gap-5">
              {c.tiers.map((t, i) => (
                <TierCard key={t.id} tier={t} i={i} level={standalone ? "h2" : "h3"} />
              ))}
            </ul>

            <div className="mt-20 hidden lg:block">
              <table className="w-full table-fixed border-collapse text-left text-[0.9375rem]">
                <caption className="mb-6 text-left text-[1.5rem] font-bold tracking-[-0.03em] text-ink">{c.tableCaption}</caption>
                <colgroup>
                  <col className="w-[28%]" />
                  <col />
                  <col className="bg-[#f3f8fd]" />
                  <col />
                </colgroup>
                <thead>
                  <tr className="border-b border-ink/10">
                    <th scope="col" className="py-4 pr-4 font-mono text-[0.75rem] font-medium uppercase tracking-[0.14em] text-muted">
                      {c.featureLabel}
                    </th>
                    {c.tiers.map((t) => (
                      <th key={t.id} scope="col" className="px-5 py-4 text-[1rem] font-semibold text-ink">
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((r) => (
                    <tr key={r.label} className="border-b border-ink/[0.07]">
                      <th scope="row" className="py-4 pr-4 font-medium text-ink">
                        {r.label}
                      </th>
                      {ids.map((id) => (
                        <td key={id} className="px-5 py-4 text-ink">
                          <span className="flex items-center">
                            <Value v={r.values[id]} />
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PricingBilling>
        </div>

        <p className="mx-auto mt-10 max-w-[40rem] text-center text-[0.8125rem] leading-relaxed text-muted">{c.footnote}</p>
      </div>
    </section>
  );
}
