import Link from "next/link";
import { footer } from "@/content/sections";
import { Logo } from "@/components/ui/Logo";

const linkCls = "text-[0.9375rem] text-white/70 transition-colors hover:text-white";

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

export function Footer() {
  const f = footer;
  return (
    <footer data-header="dark" className="relative bg-navy-ink pb-10 pt-20 text-white sm:pt-24">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="on-dark" height={30} />
            <p className="mt-5 max-w-[22rem] text-[0.9375rem] leading-relaxed text-white/70">{f.blurb}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {f.columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/60">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <FooterLink href={l.href}>{l.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/60">{f.contactTitle}</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <FooterLink href={`mailto:${f.email}`}>{f.email}</FooterLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-[0.8125rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {f.year} {f.legalName}. {f.rights}
          </p>
          <p className="font-mono">{f.domain}</p>
        </div>
      </div>
    </footer>
  );
}
