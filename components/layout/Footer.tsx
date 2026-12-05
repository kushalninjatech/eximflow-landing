import Link from "next/link";
import { footer } from "@/content/closing";
import { Logo } from "@/components/ui/Logo";

const linkCls =
  "text-[0.9375rem] text-white/72 transition-colors duration-200 hover:text-white focus-visible:text-white";

function FooterLink({ href, children }: { href: string; children: string }) {
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={linkCls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={linkCls}>
      {children}
    </Link>
  );
}

const colTitle = "text-[0.8125rem] font-medium text-white/60";

export function Footer() {
  const f = footer;
  return (
    <footer data-header="dark" className="relative bg-navy-ink pb-10 pt-20 text-white sm:pt-24">
      <div className="container-x">
        <div className="grid gap-x-10 gap-y-14 border-t border-white/10 pt-14 sm:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="on-dark" height={32} />
            <p className="mt-6 max-w-[20rem] text-pretty text-[0.9375rem] leading-relaxed text-white/72">{f.blurb}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 lg:col-span-8">
            {f.columns.map((col) => (
              <div key={col.title}>
                <h2 className={colTitle}>{col.title}</h2>
                <ul className="mt-5 space-y-3.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <FooterLink href={l.href}>{l.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className={colTitle}>{f.contactTitle}</h2>
              <ul className="mt-5 space-y-3.5">
                <li>
                  <FooterLink href={`mailto:${f.email}`}>{f.email}</FooterLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-2 text-[0.8125rem] text-white/60 sm:mt-24 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {f.productOf} © {f.year} {f.legalName}. {f.rights}
          </p>
          <a href={f.domainHref} className="transition-colors hover:text-white">
            {f.domain}
          </a>
        </div>
      </div>
    </footer>
  );
}
