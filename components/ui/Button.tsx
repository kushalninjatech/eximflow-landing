"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { track } from "@/lib/analytics";

type Variant = "light" | "primary" | "ghost-dark" | "ghost-light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] " +
  "transition-[transform,background-color,box-shadow,color,border-color] duration-200 ease-out-expo " +
  "hover:-translate-y-px active:translate-y-0 active:scale-[0.98] active:duration-[120ms] " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  /** White pill, navy text: the primary CTA on dark / over the film. */
  light: "bg-white text-navy shadow-[0_8px_30px_-8px_rgb(10_210_238/0.45)] hover:bg-white hover:shadow-[0_10px_36px_-8px_rgb(10_210_238/0.6)]",
  /** Action blue: the primary CTA on light sections. */
  primary: "bg-action text-white shadow-[0_8px_24px_-10px_rgb(22_115_200/0.7)] hover:bg-[#1468b6]",
  "ghost-dark": "border border-white/25 bg-white/5 text-white hover:border-white/45 hover:bg-white/10",
  "ghost-light": "border border-ink/15 bg-transparent text-ink hover:border-ink/35 hover:bg-ink/[0.03]",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base sm:h-[52px] sm:px-7",
};

type Common = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Where on the page the CTA sits; sent with the `cta_click` analytics event. */
  trackAs?: string;
};

type LinkProps = Common & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type ButtonProps = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function Button(props: LinkProps | ButtonProps) {
  const { variant = "primary", size = "md", className, children, trackAs, ...rest } = props;
  const cls = buttonClass(variant, size, className);
  if (rest.href !== undefined) {
    const { href, onClick, ...linkRest } = rest as LinkProps;
    return (
      <Link
        href={href}
        className={cls}
        onClick={(e) => {
          if (trackAs) track("cta_click", { location: trackAs, href });
          onClick?.(e);
        }}
        {...linkRest}
      >
        {children}
      </Link>
    );
  }
  const { onClick, type = "button", ...btnRest } = rest as ButtonProps;
  return (
    <button
      type={type}
      className={cls}
      onClick={(e) => {
        if (trackAs) track("cta_click", { location: trackAs });
        onClick?.(e);
      }}
      {...btnRest}
    >
      {children}
    </button>
  );
}
