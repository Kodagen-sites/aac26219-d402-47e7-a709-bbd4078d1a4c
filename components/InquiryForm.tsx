"use client";

import { useState } from "react";
import { siteConfig } from "@/content/site-config";

export default function InquiryForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    trip: siteConfig.services[0]?.name ?? "",
    dates: "",
    message: "",
  });

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Expedition inquiry — ${form.trip}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nExpedition: ${form.trip}\nPreferred dates: ${form.dates}\n\n${form.message}`,
    );
    // No backend in landing mode — open the traveller's mail client, pre-filled.
    window.location.href = `mailto:${siteConfig.company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const fieldCls =
    "w-full bg-transparent border-b border-white/25 py-3 text-white placeholder-white/40 focus:border-primary focus:outline-none transition-colors";
  const labelCls = "block font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-1";

  if (sent) {
    return (
      <div className="rounded-2xl border border-white/15 bg-white/5 p-10 text-center">
        <h3 className="font-display text-3xl text-white mb-3">Your line is drafted.</h3>
        <p className="text-white/70 max-w-md mx-auto">
          Your mail client should have opened with the details ready to send. If not, write to us
          directly at{" "}
          <a href={`mailto:${siteConfig.company.email}`} className="text-primary underline">
            {siteConfig.company.email}
          </a>
          . A guide will reply within two days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7">
      <div>
        <label className={labelCls} htmlFor="name">Name</label>
        <input id="name" required value={form.name} onChange={update("name")} className={fieldCls} placeholder="Your name" />
      </div>
      <div>
        <label className={labelCls} htmlFor="email">Email</label>
        <input id="email" type="email" required value={form.email} onChange={update("email")} className={fieldCls} placeholder="you@email.com" />
      </div>
      <div>
        <label className={labelCls} htmlFor="trip">Expedition</label>
        <select id="trip" value={form.trip} onChange={update("trip")} className={`${fieldCls} appearance-none`}>
          {siteConfig.services.map((s) => (
            <option key={s.slug} value={s.name} className="bg-bg-contrast text-white">
              {s.name}
            </option>
          ))}
          <option value="Not sure yet" className="bg-bg-contrast text-white">Not sure yet — help me choose</option>
        </select>
      </div>
      <div>
        <label className={labelCls} htmlFor="dates">Preferred dates</label>
        <input id="dates" value={form.dates} onChange={update("dates")} className={fieldCls} placeholder="e.g. early March 2027" />
      </div>
      <div className="md:col-span-2">
        <label className={labelCls} htmlFor="message">Anything we should know?</label>
        <textarea id="message" rows={3} value={form.message} onChange={update("message")} className={`${fieldCls} resize-none`} placeholder="Experience level, group size, what's pulling you south…" />
      </div>
      <div className="md:col-span-2">
        <button
          type="submit"
          className="min-h-[48px] px-8 py-4 rounded-full bg-primary text-bg-contrast font-display font-medium text-base hover:brightness-110 transition"
        >
          {siteConfig.cta.primary}
        </button>
      </div>
    </form>
  );
}
