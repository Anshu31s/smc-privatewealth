"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";
import { isValidEmail } from "@/components/ui/footer-section";
import { cn } from "@/lib/utils";

const OFFICES = [
  {
    title: "Corporate Office — Delhi",
    lines: ["SMC Private Wealth", "11/5B, Pusa Road, New Delhi 110005"],
  },
  {
    title: "Registered Office — Delhi",
    lines: ["SMC Global Securities Limited", "11/6B, Shanti Chambers, Pusa Road, New Delhi - 110005"],
  },
  {
    title: "Regional Office — Mumbai",
    lines: ["A/401-402, Lotus Corporate Park, Graham Firth Steel Compound,", "Off Western Express Highway, Goregaon East, Mumbai - 400063"],
  },
  {
    title: "Regional Office — Bangalore",
    lines: ["606, 3rd Floor, Sony Center Building, 80 FT Road,", "4th Block, Koramangala, Bangalore - 560034"],
  },
  {
    title: "Regional Office — Pune",
    lines: ["Goodwill House, Senapati Bapat Road,", "Shivaji Nagar, Pune - 411016"],
  },
];

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [captcha, setCaptcha] = useState<[number, number]>([3, 4]);
  const [answer, setAnswer] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setCaptcha([Math.floor(Math.random() * 9) + 1, Math.floor(Math.random() * 9) + 1]);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Name is required.";
    if (!mobile.trim()) next.mobile = "Mobile is required.";
    else if (!/^[6-9]\d{9}$/.test(mobile.replace(/[\s-]/g, "").slice(-10)))
      next.mobile = "Enter a valid 10-digit mobile number.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!message.trim()) next.message = "Please write your message.";
    if (String(Number(answer.trim())) !== String(captcha[0] + captcha[1]))
      next.answer = "Wrong answer. Try again.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const subject = encodeURIComponent(`Website enquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nMobile: ${mobile.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:contactus@smcwealth.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass = (invalid?: string) =>
    cn(
      "h-11 w-full rounded-xl border bg-[#fafaf8] px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2",
      invalid
        ? "border-red-200 focus:border-red-300 focus:ring-red-100"
        : "border-slate-200 focus:border-[#8a6b28]/50 focus:ring-[#8a6b28]/15",
    );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="How to Find Us"
        eyebrow="Contact Us"
        intro="Reach our team for investments, partnerships or support — we respond within one business day."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      >
        <div className="relative mb-8 overflow-hidden rounded-3xl">
          <span className="relative block aspect-[16/9] w-full sm:aspect-[21/8]">
            <Image
              src="/images/home-slider2.jpg"
              alt="An SMC advisor at work"
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </span>
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#082b4c]/70 via-[#082b4c]/10 to-transparent" />
          <span className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-8">
            <span className="block text-lg font-bold tracking-tight text-white sm:text-2xl">
              Talk to our team of experts.
            </span>
            <span className="mt-1 block text-[13px] font-medium text-white/75">
              Call, email or drop in — we respond within one business day.
            </span>
          </span>
        </div>
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#f5f5f4] px-5 py-3 sm:px-6">
            <p className="text-sm font-bold text-slate-900">Find us here</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=11%2F5B+Pusa+Road+Karol+Bagh+New+Delhi+110005"
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-semibold text-[#8a6b28] hover:underline"
            >
              Open in Google Maps
            </a>
          </div>
          <iframe
            title="SMC Private Wealth — Corporate Office, Pusa Road, New Delhi"
            src="https://www.google.com/maps?q=11%2F5B%20Pusa%20Road%2C%20Karol%20Bagh%2C%20New%20Delhi%20110005&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[300px] w-full border-0 sm:h-[380px]"
            allowFullScreen
          />
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-[#082b4c] p-6 text-white sm:p-7">
              <p className="flex items-center gap-2 text-[13px] font-semibold">
                <Phone aria-hidden className="size-4 text-[#e8c96a]" />
                <a href="tel:+911140815200" className="hover:underline">
                  +91-11-40815200
                </a>
              </p>
              <p className="mt-3 flex items-center gap-2 text-[13px] font-semibold">
                <Mail aria-hidden className="size-4 text-[#e8c96a]" />
                <a href="mailto:contactus@smcwealth.com" className="hover:underline">
                  contactus@smcwealth.com
                </a>
              </p>
              <p className="mt-4 text-xs leading-5 text-white/60">
                CIN L74899DL1994PLC063609 · SEBI PMS INP000006703
              </p>
            </div>
            {OFFICES.map((office) => (
              <section key={office.title} className="rounded-2xl bg-[#f5f5f4] p-6">
                <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <MapPin aria-hidden className="size-4 shrink-0 text-[#8a6b28]" />
                  {office.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </section>
            ))}
          </div>

          <section aria-labelledby="contact-form-title" className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_16px_40px_-24px_rgba(8,43,76,0.25)] sm:p-7 lg:sticky lg:top-24">
            <h2 id="contact-form-title" className="text-xl font-bold tracking-tight text-slate-900">
              Get in Touch
            </h2>
            {sent ? (
              <p className="mt-4 rounded-xl bg-[#faf6ec] px-4 py-5 text-center text-sm font-medium text-slate-700">
                Opening your email app with the enquiry pre-filled — just press send.
              </p>
            ) : (
              <form noValidate onSubmit={submit} className="mt-5 flex flex-col gap-4">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    autoComplete="name"
                    className={inputClass(errors.name)}
                  />
                  {errors.name ? <p className="mt-1.5 text-xs text-red-500">{errors.name}</p> : null}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-mobile" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                      Mobile *
                    </label>
                    <input
                      id="contact-mobile"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/[^\d+\s-]/g, ""))}
                      placeholder="10-digit mobile"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={13}
                      className={inputClass(errors.mobile)}
                    />
                    {errors.mobile ? <p className="mt-1.5 text-xs text-red-500">{errors.mobile}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={inputClass(errors.email)}
                    />
                    {errors.email ? <p className="mt-1.5 text-xs text-red-500">{errors.email}</p> : null}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    rows={4}
                    className="min-h-24 w-full rounded-xl border border-slate-200 bg-[#fafaf8] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#8a6b28]/50 focus:bg-white focus:ring-2 focus:ring-[#8a6b28]/15"
                  />
                  {errors.message ? <p className="mt-1.5 text-xs text-red-500">{errors.message}</p> : null}
                </div>
                <div>
                  <label htmlFor="contact-captcha" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                    What is {captcha[0]} + {captcha[1]} ?
                  </label>
                  <input
                    id="contact-captcha"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value.replace(/[^\d-]/g, ""))}
                    placeholder="Your answer"
                    inputMode="numeric"
                    className={inputClass(errors.answer)}
                  />
                  {errors.answer ? <p className="mt-1.5 text-xs text-red-500">{errors.answer}</p> : null}
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#8a6b28] text-sm font-semibold text-white transition hover:bg-[#6f5620]"
                >
                  Submit
                </button>
              </form>
            )}
          </section>
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
