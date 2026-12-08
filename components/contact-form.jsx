"use client";

import { useState } from "react";

const services = [
  "Website Design",
  "Website Development",
  "WordPress Development",
  "Shopify Development",
  "SEO Services",
  "Local SEO",
  "Technical SEO",
  "AI SEO",
  "AEO / GEO",
  "Social Media Management",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(result.error || "Something went wrong. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[20px] border border-line bg-white p-8">
        <h3 className="text-[22px] font-semibold text-ink">Enquiry received.</h3>
        <p className="mt-2 text-[15px] text-muted">
          Thanks for reaching out. We&apos;ll review your message and get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex h-[42px] cursor-pointer items-center rounded-full border-[1.5px] border-ink px-5 text-[14px] font-semibold text-ink hover:bg-ink hover:text-white"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "h-[46px] w-full rounded-[10px] border border-[#d3d8de] bg-white px-3.5 text-[14px] font-normal text-ink outline-none transition-colors placeholder:text-[#9aa1ac] focus:border-ink";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-[20px] border border-line bg-white p-[22px] md:grid-cols-2 md:p-8"
    >
      <label className="grid gap-1.5 text-[13px] font-semibold text-ink">
        Name
        <input type="text" name="name" required placeholder="Your name" className={inputClass} />
      </label>

      <label className="grid gap-1.5 text-[13px] font-semibold text-ink">
        Email
        <input type="email" name="email" required placeholder="you@company.com" className={inputClass} />
      </label>

      <label className="grid gap-1.5 text-[13px] font-semibold text-ink">
        Phone (optional)
        <input type="tel" name="phone" placeholder="+00 000 000 0000" className={inputClass} />
      </label>

      <label className="grid gap-1.5 text-[13px] font-semibold text-ink">
        Company / website
        <input type="url" name="website" placeholder="https://" className={inputClass} />
      </label>

      <label className="grid gap-1.5 text-[13px] font-semibold text-ink md:col-span-2">
        Service interested in
        <select name="service" defaultValue="" required className={inputClass}>
          <option value="" disabled>
            Select one of our services
          </option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-1.5 text-[13px] font-semibold text-ink md:col-span-2">
        Country / region
        <input type="text" name="region" placeholder="India, UK, USA, UAE, Europe…" className={inputClass} />
      </label>

      <label className="grid gap-1.5 text-[13px] font-semibold text-ink md:col-span-2">
        Message
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell us about your project"
          className="w-full rounded-[10px] border border-[#d3d8de] bg-white px-3.5 py-2.5 text-[14px] font-normal leading-relaxed text-ink outline-none transition-colors placeholder:text-[#9aa1ac] focus:border-ink"
        />
      </label>

      <input
        type="text"
        name="company_fax"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="md:col-span-2">
        {error && (
          <p role="alert" className="mb-3 text-[14px] text-brand-red">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={sending}
          className="inline-flex h-[50px] cursor-pointer items-center gap-2.5 rounded-full bg-brand-red px-[26px] text-[15px] font-semibold text-white transition-colors hover:bg-[#e02300] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send Enquiry →"}
        </button>
      </div>
    </form>
  );
}