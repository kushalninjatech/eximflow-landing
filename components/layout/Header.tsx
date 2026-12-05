"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { chapters } from "@/content/film";
import { cta, nav, site } from "@/content/site";
import { track } from "@/lib/analytics";
import { filmBus } from "@/lib/filmBus";
import { scrollToTarget } from "@/lib/scroll";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Logo";

type Theme = "film" | "dark" | "light";

/** Reads the `data-header` of whichever section sits under the header bar. */
function themeAt(y: number): Theme {
  const els = document.querySelectorAll<HTMLElement>("[data-header]");
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) return (el.dataset.header as Theme) ?? "light";
  }
  return "light";
}

export function skipFilm() {
  track("skip_film");
  scrollToTarget("#how-it-works", { offset: -8 });
  // Move focus so keyboard users land after the film too.
  const target = document.getElementById("how-it-works");
  if (target) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [theme, setTheme] = useState<Theme>(isHome ? "film" : "light");
  const [shot, setShot] = useState(0);
  const [open, setOpen] = useState(false);
  const railRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setTheme(themeAt(32));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // Chapter rail: fill widths are written straight to the DOM at scroll rate; React only sees chapter changes.
  useEffect(() => {
    return filmBus.subscribe((s) => {
      setShot((prev) => (prev === s.shot ? prev : s.shot));
      const items = railRef.current?.children;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        const fill = (items[i] as HTMLElement).querySelector<HTMLElement>("[data-fill]");
        if (fill) fill.style.transform = `scaleX(${i === s.shot ? s.p : 0})`;
      }
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const onDark = theme !== "light";
  const inFilm = theme === "film" && isHome;

  const bar =
    theme === "film"
      ? "bg-transparent"
      : theme === "dark"
        ? "bg-navy-deep/80 backdrop-blur-xl border-b border-white/8"
        : "bg-white/80 backdrop-blur-xl border-b border-ink/8";

  return (
    <>
      {isHome && (
        <a
          href="#how-it-works"
          onClick={(e) => {
            e.preventDefault();
            skipFilm();
          }}
          className="sr-only-focusable fixed left-4 top-3 z-[70] rounded-full bg-white px-4 py-2 font-medium text-navy shadow-lg"
        >
          Skip film
        </a>
      )}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${bar}`}
        style={{ height: "var(--header-h)" }}
      >
        {/* Over the film: one soft fade behind the bar *and* the chapter rail, so both stay readable on bright frames. */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(var(--header-h)+5.5rem)] bg-[linear-gradient(to_bottom,rgb(15_21_32/0.78),rgb(15_21_32/0.5)_55%,rgb(15_21_32/0))] transition-opacity duration-300 max-md:h-[calc(var(--header-h)+1.5rem)] ${
            theme === "film" ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="container-x flex h-full items-center gap-6">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Wordmark tone={onDark ? "dark" : "light"} size={34} className="max-sm:text-[20px]!" />
          </Link>

          <nav aria-label="Main" className="ml-4 hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-full px-3 py-2 text-base font-medium transition-colors min-[2200px]:text-lg ${
                      onDark ? "text-white/80 hover:text-white" : "text-ink/75 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {inFilm && (
              <button
                type="button"
                onClick={skipFilm}
                className="hidden rounded-full px-3 py-2 text-[0.875rem] font-medium text-white/80 transition-colors hover:text-white md:block"
              >
                Skip film ↓
              </button>
            )}
            {site.showSignIn && (
              <a
                href={site.signInUrl}
                className={`hidden rounded-full px-3 py-2 text-[0.9375rem] font-medium sm:block ${
                  onDark ? "text-white/80 hover:text-white" : "text-ink/75 hover:text-ink"
                }`}
              >
                Sign in
              </a>
            )}
            <Button href={cta.primary.href} variant={onDark ? "light" : "primary"} trackAs="header" className="hidden sm:inline-flex">
              {cta.primary.label}
            </Button>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className={`grid size-10 place-items-center rounded-full lg:hidden ${onDark ? "text-white" : "text-ink"}`}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                <path
                  d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"}
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Chapter rail (desktop, during the film) */}
        {isHome && (
          <nav
            aria-label="Film chapters"
            className={`absolute inset-x-0 top-full hidden transition-opacity duration-300 md:block ${
              inFilm ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <ol ref={railRef} className="container-x grid grid-cols-6 gap-3 pt-1.5">
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <button
                    type="button"
                    tabIndex={inFilm ? 0 : -1}
                    onClick={() => filmBus.goTo?.(i)}
                    aria-current={shot === i ? "step" : undefined}
                    className="group block w-full text-left"
                  >
                    {/* Like the numbers: only the current chapter's line is blue (a cyan fill shows progress through it). */}
                    <span
                      className={`block h-[3px] overflow-hidden rounded-full transition-colors duration-300 ${
                        shot === i ? "bg-blue shadow-[0_0_8px_rgb(21_134_210/0.55)]" : "bg-white/30"
                      }`}
                    >
                      <span data-fill className="block h-full origin-left scale-x-0 bg-cyan shadow-[0_0_10px_rgb(10_210_238/0.8)]" />
                    </span>
                    <span
                      className={`mt-2 flex items-baseline gap-2 text-[0.8125rem] font-medium leading-none transition-colors [text-shadow:0_1px_10px_rgb(15_21_32/0.75)] ${
                        shot === i ? "text-white" : "text-white/75 group-hover:text-white"
                      }`}
                    >
                      <span className={`font-mono text-[0.75rem] tabular-nums ${shot === i ? "text-cyan" : "text-white/60"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {c.label}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-[60] bg-navy-ink/96 backdrop-blur-xl lg:hidden"
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between">
          <Wordmark tone="dark" size={30} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full text-white"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="container-x pt-6">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-3xl font-semibold tracking-[-0.03em] text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {site.showSignIn && (
              <li>
                <a href={site.signInUrl} className="block py-3 text-3xl font-semibold tracking-[-0.03em] text-white/60">
                  Sign in
                </a>
              </li>
            )}
          </ul>
          <div className="mt-8 grid gap-3">
            <Button href={cta.primary.href} variant="light" size="lg" trackAs="mobile-menu" onClick={() => setOpen(false)}>
              {cta.primary.label}
            </Button>
            <Button href={cta.secondary.href} variant="ghost-dark" size="lg" trackAs="mobile-menu" onClick={() => setOpen(false)}>
              {cta.secondary.label}
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
