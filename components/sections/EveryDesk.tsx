import { sampleNote } from "@/content/ai";
import { platform } from "@/content/platform";
import { ProductShot } from "@/components/ui/ProductShot";
import { Kicker, body, displaySm } from "./lower/Type";
import { Frame } from "./ai/Frame";

/*
 * Role switcher without JavaScript: native radios (arrow keys move between roles, the selection follows)
 * with their labels styled as the role list; `:has()` shows the chosen role's text and screenshot.
 * Without `:has()` support the owner's view simply stays. Desktop: a vertical role list beside a large
 * screen. Phones: a row of pills, then the text, then the screen.
 */
const ids = platform.roles.map((r) => r.id);
const css = `
.ed-tabs{scrollbar-width:none}
.ed-tabs::-webkit-scrollbar{display:none}
.ed-tab{cursor:pointer;color:rgb(255 255 255/.72);transition:color .2s ease,background-color .2s ease}
.ed-tab:hover{color:#fff}
.ed-in:checked+.ed-tab{color:var(--color-navy-ink);background:#fff}
.ed-in:focus-visible+.ed-tab{outline:2px solid var(--color-cyan);outline-offset:2px}
.ed-detail,.ed-shot{display:none}
.ed-detail[data-r=${ids[0]}],.ed-shot[data-r=${ids[0]}]{display:block}
${ids.map((id) => `.ed:has(#ed-${id}:checked) [data-r=${id}]`).join(",")}{display:block}
.ed:has(.ed-in:checked:not(#ed-${ids[0]})) [data-r=${ids[0]}]{display:none}
@media (min-width:1024px){
  .ed-tab{position:relative}
  .ed-tab::before{content:"";position:absolute;left:0;top:.65rem;bottom:.65rem;width:2px;border-radius:2px;background:linear-gradient(180deg,var(--color-cyan),var(--color-blue));transform:scaleY(0);transition:transform .35s var(--ease-out-expo)}
  .ed-in:checked+.ed-tab{background:transparent;color:#fff}
  .ed-in:checked+.ed-tab::before{transform:none}
}
@media (prefers-reduced-motion:no-preference){
  .ed-detail,.ed-shot{animation:ed-in .5s var(--ease-out-expo)}
}
@keyframes ed-in{from{opacity:0;transform:translate3d(0,10px,0)}to{opacity:1;transform:none}}
`;

/** Every desk, in one screen: one record per trade, shown through the people who use it. */
export function EveryDeskSection() {
  const c = platform;
  return (
    <section id="platform" data-header="dark" aria-labelledby="platform-title" className="relative bg-navy-ink py-24 text-white sm:py-28 lg:py-32">
      <style href="eximflow-every-desk" precedence="default">
        {css}
      </style>
      <div className="container-x">
        <header className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>{c.kicker}</Kicker>
            <h2 id="platform-title" className={`${displaySm} mt-6 max-w-[14ch]`}>
              {c.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className={`${body} text-white/72`}>{c.lede}</p>
            <ul aria-label={c.refsLabel} className="mt-5 flex flex-wrap gap-2">
              {c.refs.map((r) => (
                <li key={r.ref} className="flex items-center gap-3 rounded-full bg-navy-deep py-1.5 pe-1.5 ps-4 ring-1 ring-white/10">
                  <span className="font-mono text-[0.9375rem] font-semibold text-white">{r.ref}</span>
                  <span className="font-mono text-[0.8125rem] text-white/72">{r.route}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.8125rem] font-medium text-white ring-1 ${
                      r.kind === "Import" ? "bg-cyan/12 ring-cyan/40" : "bg-white/10 ring-white/15"
                    }`}
                  >
                    {r.kind}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <div className="ed mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-8 sm:mt-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <fieldset className="min-w-0">
              <legend className="sr-only">{c.switchLabel}</legend>
              <div className="ed-tabs -mx-[clamp(1rem,0.4rem+3vw,2.5rem)] flex gap-1 overflow-x-auto px-[clamp(1rem,0.4rem+3vw,2.5rem)] py-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:py-0">
                {c.roles.map((r, i) => (
                  <span key={r.id} className="contents">
                    <input type="radio" name="ed-role" id={`ed-${r.id}`} value={r.id} defaultChecked={i === 0} className="ed-in sr-only" />
                    <label
                      htmlFor={`ed-${r.id}`}
                      className="ed-tab shrink-0 whitespace-nowrap rounded-full border border-white/12 px-5 py-2.5 text-[1rem] font-medium lg:rounded-none lg:border-0 lg:py-1 lg:pl-6 lg:pr-0 lg:text-[1.75rem] lg:font-bold lg:leading-[1.2] lg:tracking-[-0.035em]"
                    >
                      {r.label}
                    </label>
                  </span>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 lg:mt-8 lg:border-t lg:border-white/10 lg:pt-7">
              {c.roles.map((r) => (
                <div key={r.id} data-r={r.id} className="ed-detail">
                  <p className="text-pretty text-[1.0625rem] leading-[1.6] text-white/80">{r.body}</p>
                  <ul aria-label={c.modulesLabel} className="mt-5 flex flex-wrap gap-1.5">
                    {r.modules.map((m) => (
                      <li key={m} className="rounded-full border border-white/12 px-3 py-1 text-[0.875rem] text-white/85">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            {c.roles.map((r) => (
              <div key={r.id} data-r={r.id} className="ed-shot">
                <Frame note={sampleNote}>
                  <ProductShot name={r.shot.name} alt={r.shot.alt} sizes="(min-width: 1280px) 780px, (min-width: 1024px) 62vw, 100vw" />
                </Frame>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
