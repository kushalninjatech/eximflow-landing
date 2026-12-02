import { ProductShot } from "@/components/ui/ProductShot";
import { productTour, type TourStep } from "@/content/sections";

/*
 * One tour pane: a real screenshot of the web app (light, with its dark capture stacked on top
 * for the theme toggle) in a dark browser frame, with numbered rings on the UI elements the
 * callouts describe. Rings are positioned in % of the screenshot, so they hold at any width;
 * on phones the app's sidebar is cropped away (tour-css.ts) and the rings move with the image.
 */

/** Rendered width of the screenshot: the 1200px frame, the padded container below 1280px, and the sidebar crop on phones. */
const SIZES = "(min-width: 1280px) 1198px, (min-width: 640px) calc(100vw - 4.5rem), calc((100vw - 2rem) * 1.2)";

export function Pin({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`tour-num relative grid size-7 shrink-0 place-items-center rounded-full bg-cyan text-[0.8125rem] font-bold text-navy-ink shadow-[0_0_0_3px_rgb(15_21_32/0.9),0_6px_16px_-4px_rgb(10_210_238/0.7)] transition-shadow ${className}`}
    >
      {n}
    </span>
  );
}

export function TourWindow({ step }: { step: TourStep }) {
  return (
    <div>
      <div className="tour-settle overflow-hidden rounded-card border border-white/10 bg-navy-deep shadow-[0_0_0_1px_rgb(10_210_238/0.05),0_60px_140px_-50px_rgb(0_0_0/0.95),0_0_100px_-40px_rgb(10_210_238/0.35)]">
        <div aria-hidden className="flex h-9 items-center border-b border-white/8 px-3.5 sm:h-10 sm:px-4">
          <span className="flex w-[42px] shrink-0 gap-1.5">
            <span className="size-2.5 rounded-full bg-white/14" />
            <span className="size-2.5 rounded-full bg-white/14" />
            <span className="size-2.5 rounded-full bg-white/14" />
          </span>
          <span className="mx-auto truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-[0.75rem] font-medium text-white/65">{step.label}</span>
          <span className="w-[42px] shrink-0" />
        </div>
        <div className="tour-body overflow-hidden">
          <div className="tour-crop relative">
            <ProductShot name={step.shot.light} alt={step.shot.alt} sizes={SIZES} />
            <div className="tour-dark absolute inset-0">
              <ProductShot name={step.shot.dark} alt="" sizes={SIZES} />
            </div>
            {step.hotspots.map((h, i) => (
              <span
                key={i}
                aria-hidden
                data-h={i + 1}
                className="tour-ring absolute"
                style={{ left: `${h.x * 100}%`, top: `${h.y * 100}%`, width: `${h.w * 100}%`, height: `${h.h * 100}%` }}
              >
                <Pin n={i + 1} className="tour-pin absolute!" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2.5 text-right text-[0.8125rem] text-white/70">{productTour.sampleData}</p>
    </div>
  );
}
