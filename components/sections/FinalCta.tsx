import { finalCta } from "@/content/closing";
import { Button } from "@/components/ui/Button";

const PHONE = "(orientation: portrait) and (max-width: 900px)";

/** Final CTA: the film's arrival shot, full-bleed under a navy scrim, with a giant headline. */
export function FinalCta() {
  const c = finalCta;
  return (
    <section
      id="final-cta"
      data-header="dark"
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden bg-navy-ink text-white"
    >
      <div className="container-x relative z-10 pt-28 sm:pt-36 lg:pt-44">
        <h2
          id="final-cta-title"
          className="max-w-[11ch] text-balance text-[clamp(3rem,1.2rem+6.4vw,8rem)] font-extrabold leading-[0.92] tracking-[-0.045em]"
        >
          {c.title}
        </h2>
        <p className="mt-7 max-w-[34rem] text-pretty text-[1.125rem] leading-[1.6] text-white/80 sm:text-[1.25rem]">{c.body}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={c.primary.href} variant="light" size="lg" trackAs="final-band" className="w-full sm:w-auto">
            {c.primary.label}
          </Button>
          <Button href={c.secondary.href} variant="ghost-dark" size="lg" trackAs="final-band" className="w-full sm:w-auto">
            {c.secondary.label}
          </Button>
        </div>
        <p className="mt-8 text-[0.9375rem] text-white/72">{c.trust}</p>
      </div>

      {/* The arrival shot rises out of the navy page under the CTA: sky and cranes under a scrim, the container below. */}
      <div className="relative -mt-[16vw] aspect-[16/9] w-full phone:-mt-[52vw] phone:aspect-[9/16]">
        <picture>
          <source media={PHONE} type="image/avif" srcSet={`${c.image.phone}.avif`} />
          <source media={PHONE} type="image/webp" srcSet={`${c.image.phone}.webp`} />
          <source type="image/avif" srcSet={`${c.image.desktop}.avif`} />
          <img
            src={`${c.image.desktop}.webp`}
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        </picture>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-navy-ink)_0%,rgb(15_21_32/0.9)_14%,rgb(15_21_32/0.55)_32%,rgb(15_21_32/0.08)_55%,rgb(15_21_32/0)_70%,rgb(15_21_32/0.5)_90%,var(--color-navy-ink)_100%)] phone:bg-[linear-gradient(180deg,var(--color-navy-ink)_0%,rgb(15_21_32/0.85)_18%,rgb(15_21_32/0.35)_40%,rgb(15_21_32/0)_60%,rgb(15_21_32/0.4)_88%,var(--color-navy-ink)_100%)]"
        />
      </div>
    </section>
  );
}
