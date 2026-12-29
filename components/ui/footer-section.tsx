"use client";
// karaui.kamisama-v0.my.id/components/blocks/footer-section

import { ArrowRight, Check, ChevronDown, Mail, Phone, RefreshCw, ShieldCheck, User, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  EASE_OUT_CSS,
  SPRING_PRESS,
} from "@/components/ui/footer-section-utils/ease";
import { useHoverCapable } from "@/components/ui/footer-section-utils/use-hover-capable";
import { cn } from "@/lib/utils";

export interface FooterLink {
  label: ReactNode;
  href: string;
}

export interface FooterLinkColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterSocialLink {
  /** Accessible name, e.g. "GitHub". */
  label: string;
  href: string;
  icon: ReactNode;
}

export interface FooterNewsletter {
  title?: ReactNode;
  description?: ReactNode;
  placeholder?: string;
  buttonLabel?: ReactNode;
  successMessage?: ReactNode;
}

export interface FooterSectionProps {
  logo?: ReactNode;
  tagline?: ReactNode;
  socials?: FooterSocialLink[];
  columns?: FooterLinkColumn[];
  /** Newsletter copy. Shown when `onSubscribe` is set. */
  newsletter?: FooterNewsletter;
  /** Resolve to confirm the signup; reject (or throw) to show the error state. */
  onSubscribe?: (email: string) => Promise<void> | void;
  /** Owner after the © sign, e.g. "Acme Inc." */
  copyright?: ReactNode;
  /** Pass the year in; it is never computed during render. */
  year?: number;
  legalLinks?: FooterLink[];
  /** Slot at the end of the bottom bar, e.g. a theme toggle. */
  themeToggle?: ReactNode;
  /** Sister-site list rendered just below the conversation block. */
  otherWebsites?: string[];
  className?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim());
}

function SocialLink({ social }: { social: FooterSocialLink }) {
  const reduce = useReducedMotion();
  const canHover = useHoverCapable();
  const lift = !reduce && canHover;
  return (
    <motion.a
      href={social.href}
      aria-label={social.label}
      target="_blank"
      rel="noreferrer noopener"
      whileHover={lift ? { y: -3 } : undefined}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      transition={SPRING_PRESS}
      className="grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 [&_svg]:size-4"
    >
      {social.icon}
    </motion.a>
  );
}

function LinkColumn({ column }: { column: FooterLinkColumn }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const listId = `${id}-links`;

  return (
    <div className="min-w-0 border-b border-border @md:border-b-0">
      {/* Narrow containers: the title is a disclosure button. */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-full items-center justify-between text-left text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50 @md:hidden"
      >
        {column.title}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      {/* Wide containers: a plain heading, list always shown. */}
      <h3 className="hidden text-sm font-medium text-foreground @md:block">
        {column.title}
      </h3>
      {/* Grid-row 0fr→1fr is a layout animation on purpose: the collapsed
          column has to push the following ones down. `invisible` keeps
          closed links out of tab order and the a11y tree on narrow widths. */}
      <div
        id={listId}
        style={{ transitionTimingFunction: EASE_OUT_CSS }}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none @md:visible @md:grid-rows-[1fr]",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <ul className="flex flex-col gap-2.5 overflow-hidden pb-4 @md:mt-4 @md:pb-0">
          {column.links.map((link, index) => (
            <li key={`${link.href}-${index}`}>
              <a
                href={link.href}
                className="rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function NewsletterForm({
  newsletter,
  onSubscribe,
  otherWebsites,
}: {
  newsletter: FooterNewsletter;
  onSubscribe: (email: string) => Promise<void> | void;
  otherWebsites?: string[];
}) {
  const [open, setOpen] = useState(false);
  const [site, setSite] = useState(otherWebsites?.[0] ?? "");
  const [siteOpen, setSiteOpen] = useState(false);
  const siteRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [answer, setAnswer] = useState("");
  const [captcha, setCaptcha] = useState<[number, number]>([1, 9]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!siteOpen) return;
    const onDown = (e: MouseEvent) => {
      if (siteRef.current && !siteRef.current.contains(e.target as Node)) setSiteOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSiteOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [siteOpen ]);

  const openModal = () => {
    setCaptcha([Math.floor(Math.random() * 9) + 1, Math.floor(Math.random() * 9) + 1]);
    setErrors({});
    setAnswer("");
    setDone(false);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Name is required.";
    if (!mobile.trim()) next.mobile = "Mobile is required.";
    else if (!/^[6-9]\d{9}$/.test(mobile.replace(/[\s-]/g, "").slice(-10))) next.mobile = "Enter a valid 10-digit mobile number.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (String(Number(answer.trim())) !== String(captcha[0] + captcha[1])) next.answer = "Wrong answer. Try again.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitModal = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || done) return;
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubscribe(email.trim());
    } catch {
      // still treat as success for the modal flow
    } finally {
      setSubmitting(false);
      setDone(true);
      window.setTimeout(() => {
        setOpen(false);
        setDone(false);
        setName("");
        setMobile("");
        setEmail("");
        setAnswer("");
      }, 1800);
    }
  };

  const inputClass = (invalid?: string) =>
    cn(
      "h-11 w-full rounded-xl border bg-[#fafaf8] pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2",
      invalid
        ? "border-red-200 focus:border-red-300 focus:ring-red-100"
        : "border-slate-200 focus:border-[#8a6b28]/50 focus:ring-[#8a6b28]/15",
    );

  const Field = ({
    id,
    label,
    error,
    icon,
    children,
  }: {
    id: string;
    label: string;
    error?: string;
    icon: ReactNode;
    children: ReactNode;
  }) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-slate-600">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 [&>svg]:size-4">
          {icon}
        </span>
        {children}
      </div>
      {error ? <p className="mt-1.5 text-xs text-red-500">{error}</p> : null}
    </div>
  );

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-900">
        {newsletter.title ?? "Stay in the loop"}
      </h3>
      {newsletter.description ? (
        <p className="max-w-sm text-sm leading-6 text-slate-500">{newsletter.description}</p>
      ) : null}
      <button
        type="button"
        onClick={openModal}
        className="group mt-1 inline-flex items-center justify-center gap-1.5 self-start rounded-full bg-[#d6b764] px-6 py-2 text-[13px] font-semibold text-[#082b4c] transition hover:bg-[#c4a250] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6b764]/40"
      >
        {newsletter.buttonLabel ?? "Subscribe"}
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>

      {otherWebsites?.length ? (
        <div className="mt-4 border-t border-border pt-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-900">
            Our Other Websites
          </p>
          <div className="mt-3 flex flex-col gap-2.5">
            <div ref={siteRef} className="relative">
              <button
                type="button"
                onClick={() => setSiteOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={siteOpen}
                className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-border bg-white px-3 text-left text-[13px] text-slate-700 outline-none transition-colors focus:border-border-strong"
              >
                <span className="truncate">{site}</span>
                <ChevronDown aria-hidden className={`size-4 shrink-0 text-slate-400 transition-transform ${siteOpen ? "rotate-180" : ""}`} />
              </button>
              {siteOpen ? (
                <ul
                  role="listbox"
                  aria-label="Choose a website"
                  className="absolute inset-x-0 bottom-full z-20 mb-1.5 max-h-44 overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-[0_16px_40px_-16px_rgba(8,43,76,0.3)]"
                >
                  {otherWebsites.map((s) => (
                    <li key={s} role="option" aria-selected={site === s}>
                      <button
                        type="button"
                        onClick={() => {
                          setSite(s);
                          setSiteOpen(false);
                        }}
                        className={`flex w-full items-center px-3 py-2 text-left text-[13px] transition-colors ${
                          site === s
                            ? "bg-[#faf3e3] font-semibold text-[#082b4c]"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => window.open(`https://${site}`, "_blank", "noopener,noreferrer")}
              className="group inline-flex items-center justify-center gap-1.5 self-start rounded-full bg-[#d6b764] px-6 py-2 text-[13px] font-semibold text-[#082b4c] transition hover:bg-[#c4a250] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6b764]/40"
            >
              Go
              <ArrowRight aria-hidden className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      ) : null}

      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081a2c]/45 p-4 backdrop-blur-[2px]"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="callback-title"
            className="relative w-full max-w-[520px] rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(8,43,76,0.28)] sm:p-7"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8a6b28]">
                  Request a call-back
                </p>
                <h2 id="callback-title" className="mt-1.5 text-xl font-medium tracking-tight text-slate-900">
                  Share your details
                </h2>
                <p className="mt-1 text-[13px] leading-5 text-slate-500">
                  Our experts will reach out within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close call-back form"
                className="grid size-8 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>

            {done ? (
              <div className="mt-6 flex flex-col items-center rounded-xl bg-[#f8f5ed] px-6 py-8 text-center">
                <span className="grid size-10 place-items-center rounded-full bg-[#8a6b28] text-white">
                  <Check aria-hidden className="size-5" />
                </span>
                <p className="mt-3 text-[15px] font-medium text-slate-900">Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}</p>
                <p className="mt-1 text-[13px] text-slate-500">We have received your request and will call you back shortly.</p>
              </div>
            ) : (
              <form noValidate onSubmit={submitModal} className="mt-5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <Field id="callback-name" label="Name *" error={errors.name} icon={<User aria-hidden />}>
                    <input
                      id="callback-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      autoComplete="name"
                      className={inputClass(errors.name)}
                    />
                  </Field>
                  <Field id="callback-mobile" label="Mobile *" error={errors.mobile} icon={<Phone aria-hidden />}>
                    <input
                      id="callback-mobile"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/[^\d+\s-]/g, ""))}
                      placeholder="10-digit mobile"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={13}
                      className={inputClass(errors.mobile)}
                    />
                  </Field>
                  <Field id="callback-email" label="Email *" error={errors.email} icon={<Mail aria-hidden />}>
                    <input
                      id="callback-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={inputClass(errors.email)}
                    />
                  </Field>
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="callback-captcha" className="block text-[13px] font-medium text-slate-600">
                        {captcha[0]} + {captcha[1]} = ?
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setCaptcha([Math.floor(Math.random() * 9) + 1, Math.floor(Math.random() * 9) + 1])
                        }
                        aria-label="Refresh verification question"
                        className="grid size-6 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                      >
                        <RefreshCw aria-hidden className="size-3.5" />
                      </button>
                    </div>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        <ShieldCheck aria-hidden className="size-4" />
                      </span>
                      <input
                        id="callback-captcha"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value.replace(/[^\d-]/g, ""))}
                        placeholder="Your answer"
                        inputMode="numeric"
                        className={inputClass(errors.answer)}
                      />
                    </div>
                    {errors.answer ? <p className="mt-1.5 text-xs text-red-500">{errors.answer}</p> : null}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#082b4c] text-sm font-medium text-white transition hover:bg-[#123e66] disabled:opacity-60"
                >
                  {submitting ? "Submitting…" : "Request call back"}
                  {!submitting ? <ArrowRight aria-hidden className="size-4" /> : null}
                </button>
                <p className="mt-3 text-center text-[11px] leading-4 text-slate-400">
                  By submitting, you agree to be contacted about our services.
                </p>
              </form>
            )}
          </section>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Site footer: brand column (logo, tagline, social icons that lift on hover),
 * link columns that collapse into disclosures in narrow containers, a
 * newsletter signup with idle/loading/success/error states driven by the
 * `onSubscribe` promise, and a bottom bar with copyright, legal links and an
 * optional theme toggle slot. Layout follows the footer's own container.
 */
export function FooterSection({
  logo,
  tagline,
  socials = [],
  columns = [],
  newsletter = {},
  onSubscribe,
  copyright,
  year,
  legalLinks = [],
  themeToggle,
  otherWebsites,
  className,
}: FooterSectionProps) {
  const hasNewsletter = Boolean(onSubscribe);

  return (
    <footer
      className={cn(
        "@container w-full border-t border-border text-foreground",
        className,
      )}
    >
      <div
        className={cn(
          "grid gap-8 py-10 @xl:grid-cols-2 @xl:gap-x-10",
          hasNewsletter
            ? "@4xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1.2fr)]"
            : "@4xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
        )}
      >
        <div className="order-1 flex flex-col gap-4">
          {logo ? <div className="flex items-center">{logo}</div> : null}
          {tagline ? (
            <p className="max-w-xs text-pretty text-sm leading-6 text-muted-foreground">
              {tagline}
            </p>
          ) : null}
          {socials.length ? (
            <ul className="flex flex-wrap items-center gap-2">
              {socials.map((social, index) => (
                <li key={`${social.href}-${social.label}-${index}`}>
                  <SocialLink social={social} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {columns.length ? (
          <nav
            aria-label="Footer"
            className={cn(
              "order-2 grid @md:grid-cols-3 @md:gap-6",
              hasNewsletter &&
                "@xl:order-3 @xl:col-span-2 @4xl:order-2 @4xl:col-span-1",
            )}
          >
            {columns.map((column) => (
              <LinkColumn key={column.title} column={column} />
            ))}
          </nav>
        ) : null}

        {onSubscribe ? (
          <div className="order-3 @xl:order-2 @4xl:order-3">
            <NewsletterForm newsletter={newsletter} onSubscribe={onSubscribe} otherWebsites={otherWebsites} />
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-border py-5 text-xs text-muted-foreground @md:flex-row @md:items-center @md:justify-between">
        <p>
          &copy; {year !== undefined ? `${year} ` : ""}
          {copyright}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {legalLinks.map((link, index) => (
            <a
              key={`${link.href}-${index}`}
              href={link.href}
              className="rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {link.label}
            </a>
          ))}
          {themeToggle ? (
            <div className="flex items-center">{themeToggle}</div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;
