"use client";

import Script from "next/script";
import Link from "next/link";
import {
  startTransition,
  useActionState,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { submitLead } from "@/app/(marketing)/contact/actions";
import { buttonClass } from "@/components/ui/Button";
import type { CtaIntent } from "@/content/site";
import { track } from "@/lib/analytics";
import {
  HONEYPOT_FIELD,
  TURNSTILE_FIELD,
  countries,
  roles,
  trades,
  initialLeadState,
  leadFields,
  leadFromFormData,
  leadLimits,
  parseLead,
  shipmentBands,
  tools,
  type LeadField,
  type LeadFieldErrors,
  type LeadFormState,
} from "@/lib/leads/schema";

type TurnstileOptions = {
  sitekey: string;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "flexible" | "compact";
  action?: string;
  "response-field-name"?: string;
  callback?: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: TurnstileOptions) => string | undefined;
      reset: (id?: string) => void;
      remove: (id: string) => void;
    };
  }
}

type FieldEl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const CAL_URL = process.env.NEXT_PUBLIC_CAL_URL;

/* ---------- styles ---------- */

const control =
  "block w-full rounded-[10px]! border border-line bg-white text-[0.9375rem] text-ink shadow-[0_1px_2px_rgb(15_21_32/0.04)] " +
  "transition-[border-color,box-shadow] duration-200 placeholder:text-muted/55 " +
  "hover:border-ink/25 focus:border-action focus:shadow-[0_0_0_4px_rgb(22_115_200/0.14)] focus-visible:outline-none! " +
  "aria-[invalid=true]:border-[#b44a2c] aria-[invalid=true]:focus:shadow-[0_0_0_4px_rgb(180_74_44/0.14)]";

const pill =
  "flex h-11 cursor-pointer select-none items-center justify-center gap-2 rounded-[10px] border border-line bg-white px-3 text-[0.875rem] text-ink " +
  "transition-[background-color,border-color,color,box-shadow] duration-200 hover:border-ink/30 " +
  "peer-focus-visible:border-action peer-focus-visible:shadow-[0_0_0_4px_rgb(22_115_200/0.14)] " +
  "peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-checked:shadow-[0_6px_16px_-10px_rgb(37_48_66/0.9)]";

/* ---------- small pieces ---------- */

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] leading-5 text-[#b44a2c]">
      <svg aria-hidden viewBox="0 0 16 16" className="mt-[3px] size-3.5 shrink-0" fill="currentColor">
        <path d="M8 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Zm0 3a.75.75 0 0 0-.75.75v3.5a.75.75 0 0 0 1.5 0v-3.5A.75.75 0 0 0 8 4.5Zm0 7.25a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z" />
      </svg>
      {children}
    </p>
  );
}

function Label({ htmlFor, id, children, optional }: { htmlFor?: string; id?: string; children: ReactNode; optional?: boolean }) {
  const cls = "mb-1.5 flex items-baseline justify-between text-[0.875rem] font-medium text-ink";
  const extra = optional ? <span className="text-[0.8125rem] font-normal text-muted">Optional</span> : null;
  return htmlFor ? (
    <label htmlFor={htmlFor} id={id} className={cls}>
      {children}
      {extra}
    </label>
  ) : (
    <span id={id} className={cls}>
      {children}
      {extra}
    </span>
  );
}

function Spinner() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4 animate-spin" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none">
      <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function focusField(form: HTMLFormElement, field: LeadField) {
  const el = form.elements.namedItem(field);
  if (!el) return;
  if (el instanceof RadioNodeList) (el[0] as HTMLElement | undefined)?.focus();
  else (el as HTMLElement).focus();
}

function calLink(name: string, email: string) {
  if (!CAL_URL) return null;
  try {
    const url = new URL(CAL_URL);
    if (name) url.searchParams.set("name", name);
    if (email) url.searchParams.set("email", email);
    return url.toString();
  } catch {
    return CAL_URL;
  }
}

/* ---------- success ---------- */

function SuccessPanel({ state }: { state: Extract<LeadFormState, { status: "success" }> }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el.getBoundingClientRect().top < 80) el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, []);
  const first = state.name.split(/\s+/)[0];
  const cal = calLink(state.name, state.email);
  const steps =
    state.intent === "partner"
      ? [
          "We read every application and reply within five working days. [CONFIRM]",
          cal ? "Pick a slot for a 30-minute call now, or reply to our email." : "Reply to our email with a couple of times for a 30-minute call.",
          "If it is a fit, we set you up on EximFlow with your own trade and stay beside you.",
        ]
      : [
          cal ? "Pick a slot now, or reply to our email with times that suit you." : "Reply to our email with a couple of times that suit you.",
          "Bring any recent shipment; an invoice or BL is enough.",
          "On a 30-minute call we walk through it in EximFlow together.",
        ];
  return (
    <div ref={ref} tabIndex={-1} className="flex scroll-mt-[calc(var(--header-h)+24px)] flex-col items-start outline-none" data-testid="lead-success">
      <span aria-hidden className="grid size-11 place-items-center rounded-full bg-cyan/12 text-[#0a7f92] ring-1 ring-cyan/30">
        <svg viewBox="0 0 20 20" className="size-5" fill="none">
          <path d="m5 10.5 3.2 3.2L15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h2 className="mt-5 text-[1.625rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
        {state.intent === "partner"
          ? first
            ? `Thanks, ${first}. Your application is in.`
            : "Thanks. Your application is in."
          : first
            ? `Thanks, ${first}. Your request is in.`
            : "Thanks. Your request is in."}
      </h2>
      <p className="mt-3 max-w-[46ch] text-[0.9875rem] leading-relaxed text-muted">
        We will email {state.email ? <span className="font-medium text-ink">{state.email}</span> : "you"} soon. Here is what
        happens next.
      </p>

      <ol className="mt-7 grid w-full gap-px overflow-hidden rounded-[12px] border border-line bg-line">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-4 bg-paper/60 px-4 py-3.5">
            <span className="pt-px font-mono text-[0.8125rem] tabular-nums text-[#0a7f92]">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[0.9375rem] leading-relaxed text-ink">{step}</span>
          </li>
        ))}
      </ol>

      {cal && (
        <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:items-center">
          <a href={cal} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
            Pick a time now
            <Arrow />
          </a>
          <span className="text-center text-[0.875rem] text-muted sm:text-left">Opens our calendar in a new tab.</span>
        </div>
      )}
    </div>
  );
}

/* ---------- form ---------- */

export function DemoForm({ intent, submitLabel }: { intent: CtaIntent; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(submitLead, initialLeadState);
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const errId = (f: string) => `${uid}-${f}-error`;

  const formRef = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  const [errors, setErrors] = useState<LeadFieldErrors>({});
  const [formError, setFormError] = useState("");
  const [announce, setAnnounce] = useState("");

  // Fold each new server result into local state during render (no effect round trip).
  const [seen, setSeen] = useState<LeadFormState>(state);
  if (state !== seen) {
    setSeen(state);
    if (state.status === "error") {
      setErrors(state.fieldErrors ?? {});
      setFormError(state.message);
      setAnnounce(state.message);
    } else if (state.status === "success") {
      setFormError("");
      setAnnounce("Thanks. Your application has been sent. We will email you soon.");
    }
  }

  // Side effects of a server result: analytics, focus, Turnstile reset.
  useEffect(() => {
    if (state.status === "success") {
      track("form_submit", { intent: state.intent });
    } else if (state.status === "error") {
      if (TURNSTILE_SITE_KEY && widgetId.current) window.turnstile?.reset(widgetId.current);
      const first = leadFields.find((f) => state.fieldErrors?.[f]);
      if (first && formRef.current) focusField(formRef.current, first);
    }
  }, [state]);

  const renderTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !widget.current || widgetId.current || !window.turnstile) return;
    widgetId.current = window.turnstile.render(widget.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "light",
      size: "flexible",
      action: "partner_application",
      "response-field-name": TURNSTILE_FIELD,
    });
  }, []);

  useEffect(() => {
    renderTurnstile();
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [renderTurnstile]);

  /** Re-validates one field against the whole form (cheap; the schema is tiny). */
  const validateField = (el: FieldEl) => {
    const form = el.form;
    const field = el.name as LeadField;
    if (!form || !(leadFields as readonly string[]).includes(field)) return;
    const result = parseLead(leadFromFormData(new FormData(form)));
    const msg = result.ok ? undefined : result.fieldErrors[field];
    setErrors((prev) => (prev[field] === msg ? prev : { ...prev, [field]: msg }));
  };

  /** On blur: check fields the person has typed into (no errors for merely tabbing past). */
  const onFieldBlur = (e: FocusEvent<FieldEl>) => {
    const el = e.currentTarget;
    if (el.value.trim() || errors[el.name as LeadField]) validateField(el);
  };

  /** On change: once a field shows an error, clear it as soon as it is fixed. */
  const onFieldChange = (e: ChangeEvent<FieldEl>) => {
    if (errors[e.currentTarget.name as LeadField]) validateField(e.currentTarget);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const result = parseLead(leadFromFormData(fd));
    if (!result.ok) {
      setErrors(result.fieldErrors);
      const count = Object.keys(result.fieldErrors).length;
      const msg = count === 1 ? "One field needs attention." : `${count} fields need attention.`;
      setFormError("");
      setAnnounce(msg);
      const first = leadFields.find((f) => result.fieldErrors[f]);
      if (first) focusField(form, first);
      return;
    }
    if (TURNSTILE_SITE_KEY && !fd.get(TURNSTILE_FIELD)) {
      const msg = "The spam check is still loading. Give it a second, then send again.";
      setFormError(msg);
      setAnnounce(msg);
      return;
    }
    setErrors({});
    setFormError("");
    setAnnounce("Sending your request…");
    // Called by hand (not via <form action>) so React does not reset the fields if the server says no.
    startTransition(() => formAction(fd));
  };

  const onFirstInput = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { intent });
  };

  const a11y = (field: LeadField, hint?: string) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": [errors[field] ? errId(field) : null, hint ?? null].filter(Boolean).join(" ") || undefined,
  });

  return (
    <>
      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announce}
      </p>

      {state.status === "success" ? (
        <SuccessPanel state={state} />
      ) : (
        <form
          ref={formRef}
          action={formAction}
          onSubmit={onSubmit}
          onInput={onFirstInput}
          noValidate
          aria-describedby={formError ? id("form-error") : undefined}
          className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2"
          data-testid="demo-form"
        >
          <input type="hidden" name="intent" value={intent} />

          {/* Honeypot: hidden from people and assistive tech; bots tend to fill every field. */}
          <div aria-hidden className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
            <label>
              Website
              <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>

          <div>
            <Label htmlFor={id("name")}>Your name</Label>
            <input
              id={id("name")}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={leadLimits.name}
              placeholder="Your full name"
              className={`${control} h-12 px-3.5`}
              onBlur={onFieldBlur}
              onChange={onFieldChange}
              {...a11y("name")}
            />
            <FieldError id={errId("name")}>{errors.name}</FieldError>
          </div>

          <div>
            <Label htmlFor={id("email")}>Work email</Label>
            <input
              id={id("email")}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              maxLength={leadLimits.email}
              placeholder="you@company.com"
              className={`${control} h-12 px-3.5`}
              onBlur={onFieldBlur}
              onChange={onFieldChange}
              {...a11y("email")}
            />
            <FieldError id={errId("email")}>{errors.email}</FieldError>
          </div>

          <div>
            <Label htmlFor={id("company")}>Company</Label>
            <input
              id={id("company")}
              name="company"
              type="text"
              autoComplete="organization"
              required
              maxLength={leadLimits.company}
              placeholder="Your company name"
              className={`${control} h-12 px-3.5`}
              onBlur={onFieldBlur}
              onChange={onFieldChange}
              {...a11y("company")}
            />
            <FieldError id={errId("company")}>{errors.company}</FieldError>
          </div>

          <div>
            <Label htmlFor={id("country")}>Country</Label>
            <div className="relative">
              <select
                id={id("country")}
                name="country"
                autoComplete="country-name"
                required
                defaultValue=""
                className={`${control} h-12 cursor-pointer appearance-none pl-3.5 pr-10`}
                onChange={onFieldChange}
                {...a11y("country")}
              >
                <option value="" disabled>
                  Choose a country
                </option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                fill="none"
              >
                <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <FieldError id={errId("country")}>{errors.country}</FieldError>
          </div>

          <div>
            <Label htmlFor={id("role")}>Your role</Label>
            <div className="relative">
              <select
                id={id("role")}
                name="role"
                required
                defaultValue=""
                className={`${control} h-12 cursor-pointer appearance-none pl-3.5 pr-10`}
                onChange={onFieldChange}
                {...a11y("role")}
              >
                <option value="" disabled>
                  Choose your role
                </option>
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <svg aria-hidden viewBox="0 0 16 16" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" fill="none">
                <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <FieldError id={errId("role")}>{errors.role}</FieldError>
          </div>

          <div>
            <Label id={id("trade")}>You mostly</Label>
            <div role="radiogroup" aria-labelledby={id("trade")} aria-required="true" {...a11y("trade")} className="grid grid-cols-3 gap-2">
              {trades.map((t) => (
                <label key={t} className="relative">
                  <input type="radio" name="trade" value={t} className="peer sr-only" onChange={onFieldChange} />
                  <span className={`${pill} ${errors.trade ? "border-[#b44a2c]/70" : ""}`}>{t}</span>
                </label>
              ))}
            </div>
            <FieldError id={errId("trade")}>{errors.trade}</FieldError>
          </div>

          <div className="sm:col-span-2">
            <Label id={id("shipments")}>Shipments per month</Label>
            <div
              role="radiogroup"
              aria-labelledby={id("shipments")}
              aria-required="true"
              {...a11y("shipments")}
              className="grid grid-cols-4 gap-2"
            >
              {shipmentBands.map((band) => (
                <label key={band} className="relative">
                  <input
                    type="radio"
                    name="shipments"
                    value={band}
                    className="peer sr-only"
                    onChange={onFieldChange}
                  />
                  <span
                    className={`${pill} whitespace-nowrap px-1 font-mono text-[0.8125rem] tabular-nums tracking-[-0.03em] min-[400px]:px-3 min-[400px]:text-[0.875rem] ${errors.shipments ? "border-[#b44a2c]/70" : ""}`}
                  >
                    {band}
                  </span>
                </label>
              ))}
            </div>
            <FieldError id={errId("shipments")}>{errors.shipments}</FieldError>
          </div>

          <fieldset className="sm:col-span-2">
            <legend className="mb-1.5 flex w-full items-baseline justify-between text-[0.875rem] font-medium text-ink">
              Tools you use today
              <span className="text-[0.8125rem] font-normal text-muted">Pick any</span>
            </legend>
            <div className="grid grid-cols-2 gap-2 min-[420px]:grid-cols-4">
              {tools.map((tool) => (
                <label key={tool} className="relative">
                  <input type="checkbox" name="tools" value={tool} className="peer sr-only" />
                  <span className={`${pill} peer-checked:[&_svg]:text-cyan peer-checked:[&_svg]:opacity-100`}>
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className="size-3.5 opacity-35 transition-opacity"
                      fill="none"
                    >
                      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {tool}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="sm:col-span-2">
            <Label htmlFor={id("message")} optional>
              What takes most of your week?
            </Label>
            <textarea
              id={id("message")}
              name="message"
              rows={3}
              maxLength={leadLimits.message}
              placeholder="What you trade, which countries and ports, and which paperwork or follow-ups eat your time."
              className={`${control} min-h-[104px] resize-y px-3.5 py-3 leading-relaxed`}
              onChange={onFieldChange}
              {...a11y("message")}
            />
            <FieldError id={errId("message")}>{errors.message}</FieldError>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={id("consent")} className="flex cursor-pointer items-start gap-3">
              <span className="relative mt-0.5 grid size-5 shrink-0">
                <input
                  id={id("consent")}
                  name="consent"
                  type="checkbox"
                  required
                  className={
                    "peer size-5 cursor-pointer appearance-none rounded-[6px]! border border-ink/25 bg-white transition-colors " +
                    "hover:border-ink/45 checked:border-action checked:bg-action focus-visible:outline-offset-2! " +
                    "aria-[invalid=true]:border-[#b44a2c]"
                  }
                  onChange={onFieldChange}
                  {...a11y("consent")}
                />
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute inset-0 m-auto size-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                  fill="none"
                >
                  <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-[0.875rem] leading-relaxed text-muted">
                EximFlow may contact me about my application. We never share your details.{" "}
                <Link href="/privacy" className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                  Privacy policy
                </Link>
                .
              </span>
            </label>
            <FieldError id={errId("consent")}>{errors.consent}</FieldError>
          </div>

          {TURNSTILE_SITE_KEY && (
            <div className="sm:col-span-2">
              <div ref={widget} className="min-h-[65px]" />
              <Script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                strategy="lazyOnload"
                onReady={renderTurnstile}
              />
            </div>
          )}

          {formError && (
            <div
              id={id("form-error")}
              className="rounded-[10px] border border-[#b44a2c]/30 bg-coral/[0.07] px-4 py-3 text-[0.875rem] leading-relaxed text-[#8f3a22] sm:col-span-2"
            >
              {formError}
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={pending}
              aria-disabled={pending || undefined}
              className={buttonClass("primary", "lg", "w-full sm:w-auto sm:min-w-[220px]")}
            >
              {pending ? (
                <>
                  <Spinner />
                  Sending…
                </>
              ) : (
                <>
                  {submitLabel}
                  <Arrow />
                </>
              )}
            </button>
            <p className="text-center text-[0.8125rem] text-muted sm:text-right">We reply within one working day.</p>
          </div>
        </form>
      )}
    </>
  );
}
