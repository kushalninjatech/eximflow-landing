import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { arrival as c } from "@/content/film";
import { cta } from "@/content/site";
import { Ov, Scrim, h2Class, scrim } from "./parts";

/** Shot 6 · Arrival — final CTA. Stays visible as the film unpins. */
export function Arrival() {
  return (
    <>
      <Scrim in={0.5} out={c.h2.out} gradient={scrim("to bottom", 0.7, 45, 0.3, 72)} />
      <div className="absolute inset-x-0 top-[calc(var(--header-h)+clamp(1.5rem,8vh,6rem))] px-4 phone:top-[calc(var(--header-h)+4svh)]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center text-center">
          <Ov in={c.logo.in} out={c.logo.out} fx="pop">
            <Logo variant="on-dark" height={44} className="phone:w-[150px]!" />
          </Ov>
          <Ov in={c.h2.in} out={c.h2.out} className="mt-6">
            <h2 className={`${h2Class} text-[clamp(2.25rem,1rem+4.4vw,5.5rem)]`}>{c.h2.text}</h2>
          </Ov>
          <Ov in={c.ctas.in} out={c.ctas.out} className="mt-8 w-full">
            <div className="flex flex-wrap items-center justify-center gap-3 phone:flex-col phone:items-stretch">
              <Button href={cta.primary.href} variant="light" size="lg" trackAs="film-end">
                {cta.primary.label}
              </Button>
              <Button href={cta.secondary.href} variant="ghost-dark" size="lg" trackAs="film-end" className="bg-navy-ink/30">
                {cta.secondary.label}
              </Button>
            </div>
          </Ov>
        </div>
      </div>
    </>
  );
}
