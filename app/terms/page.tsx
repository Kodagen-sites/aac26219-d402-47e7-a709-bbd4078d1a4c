import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/content/site-config";

const company = siteConfig.company.name;
const email = siteConfig.company.email;
const jurisdiction = siteConfig.company.location;
const effectiveDate = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern your use of the ${company} website and expeditions.`,
};

export default function TermsPage() {
  return (
    <div className="bg-bg-contrast text-white min-h-screen">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 md:px-8 md:pt-40">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">Legal</p>
        <h1 className="mt-4 font-display text-4xl font-light tracking-tight md:text-5xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-white/50">Effective {effectiveDate}</p>

        <div className="mt-12 space-y-8 leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-medium [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:text-white/75 [&_li]:text-white/75 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
          <p>These terms govern your use of the {company} website and any expedition you book with us. By using this site or booking a trip, you agree to them.</p>
          <div>
            <h2>Inquiries and bookings</h2>
            <p>Submitting the inquiry form is a request, not a confirmed booking. A trip is confirmed only once we have agreed dates, issued an invoice, and received the stated deposit. Prices and availability are subject to change until confirmed in writing.</p>
          </div>
          <div>
            <h2>Risk and fitness</h2>
            <ul>
              <li>Our expeditions take place in remote, mountainous, and maritime environments that carry inherent risks. You participate voluntarily and at your own risk.</li>
              <li>You must accurately disclose your fitness, experience, and any medical conditions. We may decline or modify participation for safety reasons.</li>
              <li>Guides have final authority over route, pace, and turn-around decisions. Their instructions exist to keep the group safe and must be followed.</li>
            </ul>
          </div>
          <div>
            <h2>Weather and changes</h2>
            <p>Patagonian conditions can force route changes, delays, or cancellations. Where safety requires it, we may alter or shorten an itinerary; we will always favour your wellbeing over the published plan.</p>
          </div>
          <div>
            <h2>Cancellations and refunds</h2>
            <p>Deposit, payment, and cancellation terms are set out in your booking agreement. Travel insurance covering trip cancellation, medical evacuation, and gear is required for all expeditions.</p>
          </div>
          <div>
            <h2>Intellectual property</h2>
            <p>All content on this website — text, imagery, and branding — belongs to {company} or its licensors and may not be reproduced without permission.</p>
          </div>
          <div>
            <h2>Limitation of liability</h2>
            <p>To the fullest extent permitted by law, {company} is not liable for indirect or consequential losses arising from use of this website. Nothing in these terms limits liability that cannot be limited by law.</p>
          </div>
          <div>
            <h2>Governing law</h2>
            <p>These terms are governed by the laws applicable in {jurisdiction}.</p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>Questions about these terms? Email <a className="text-primary underline" href={`mailto:${email}`}>{email}</a>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
