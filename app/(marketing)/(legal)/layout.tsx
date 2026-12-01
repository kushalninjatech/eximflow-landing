import { footer, legal } from "@/content/sections";
import { LegalNav } from "@/components/sections/parts/LegalNav";

const legalLinks = footer.columns.find((c) => c.title === "Legal")?.links ?? [];

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-header="light" className="bg-paper pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <LegalNav label={legal.navLabel} links={legalLinks} />
            <p className="mt-8 hidden max-w-[16rem] text-[0.8125rem] leading-relaxed text-muted lg:block">{legal.note}</p>
          </div>
        </aside>
        <article className="min-w-0 rounded-card border border-ink/[0.07] bg-white px-5 py-10 shadow-[0_1px_2px_rgb(15_21_32/0.04)] sm:px-10 sm:py-14 lg:col-span-9 lg:px-16 lg:py-16 xl:col-span-8">
          <div className="max-w-[44rem]">{children}</div>
        </article>
      </div>
    </div>
  );
}
