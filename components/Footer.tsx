import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { SocialLinks } from "@/components/social-icons";

const year = new Date().getFullYear();

const NAV = [
  { href: "#expeditions", label: "Expeditions" },
  { href: "#approach", label: "Approach" },
  { href: "#journal", label: "Journal" },
  { href: "#inquiry", label: "Inquire" },
];
const LEGAL = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

// FT3 — Giant wordmark, minimal links. Dark olive ground, cream type.
export default function Footer() {
  const { email, location } = siteConfig.company;
  return (
    <footer className="relative z-20 bg-bg-contrast text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div
          className="font-display uppercase tracking-tight leading-[0.85] text-[#EDE6CE]"
          style={{ fontSize: "clamp(44px, 12vw, 200px)" }}
        >
          {siteConfig.company.name}
        </div>

        <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="space-y-4">
            <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/75 font-mono uppercase tracking-[0.15em]">
              {NAV.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-primary transition-colors">
                  {l.label}
                </Link>
              ))}
            </nav>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                <span>{location}</span>
              </li>
            </ul>
          </div>
          <SocialLinks socials={siteConfig.socials} className="gap-4 text-white/80" iconClassName="h-5 w-5" />
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-xs text-white/40 font-mono">
          <div>© {year} {siteConfig.company.name}. All rights reserved.</div>
          <div className="flex gap-6">
            {LEGAL.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white/70">{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
