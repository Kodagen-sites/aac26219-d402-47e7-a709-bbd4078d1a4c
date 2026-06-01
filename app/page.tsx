import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import assetManifest from "@/content/asset-manifest.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import InquiryForm from "@/components/InquiryForm";
import {
  FadeUp,
  StaggerChildren,
  TextReveal,
  MagneticButton,
  CardTiltLayer,
  NumberCounter,
  Marquee,
} from "@/components/motion";

const img = (slot: string): string | undefined =>
  (assetManifest.images as Record<string, string>)[slot];
const heroVideo = (assetManifest.videos as Record<string, string>)["scene-1"];
const heroPoster = img("scene-1-start");

const galleryShots = [
  { slot: "gallery-1", caption: "Guanaco country, the Patagonian steppe" },
  { slot: "gallery-2", caption: "Camp under the southern sky" },
  { slot: "gallery-3", caption: "The Grey Glacier calving face" },
  { slot: "section-approach", caption: "On the trail with your guide" },
];

const stats: Array<{ to: number; suffix?: string; label: string }> = [
  { to: 14, label: "Years guiding the south" },
  { to: 8, label: "Guests, maximum" },
  { to: 3, suffix: "%", label: "Of bookings to land trusts" },
  { to: 100, suffix: "%", label: "Local certified guides" },
];

export default function HomePage() {
  return (
    <>
      <Header />

      {/* ── Section 1 · HERO (dark, video loop) ─────────────────────── */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-bg-contrast">
        {heroVideo ? (
          <video
            className="absolute inset-0 w-full h-full object-cover opacity-70"
            src={heroVideo}
            poster={heroPoster}
            autoPlay
            loop
            muted
            playsInline
          />
        ) : heroPoster ? (
          <img src={heroPoster} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70" />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-contrast via-bg-contrast/30 to-bg-contrast/40" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
          <div className="font-mono text-[11px] tracking-[0.4em] text-primary uppercase mb-6">
            {siteConfig.company.tagline}
          </div>
          <h1 className="font-display font-light leading-[0.92] text-[#F4EFE3] text-5xl md:text-7xl lg:text-8xl max-w-4xl">
            {siteConfig.hero.h1.map((line, i) => (
              <span key={i} className={`block ${line.accent ? "italic text-primary" : ""}`}>
                {line.text}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-xl text-base md:text-lg text-white/75">
            {siteConfig.company.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton
              as="a"
              href="#inquiry"
              className="min-h-[48px] px-8 py-4 rounded-full bg-primary text-bg-contrast font-display font-medium text-sm"
            >
              {siteConfig.cta.primary}
            </MagneticButton>
            <Link
              href="#expeditions"
              className="min-h-[48px] inline-flex items-center px-8 py-4 rounded-full border border-white/25 bg-white/5 text-white font-display font-medium text-sm backdrop-blur-md hover:border-primary transition-colors"
            >
              {siteConfig.cta.secondary}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 md:right-10 z-10 text-white/50">
          <ArrowDown size={20} className="animate-bounce" />
        </div>
      </section>

      {/* ── Section 2 · MANIFESTO + STATS (cream) ───────────────────── */}
      <section className="relative bg-bg section-pad px-6 md:px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="font-mono text-xs tracking-[0.4em] text-ink/45 uppercase mb-4">
            {siteConfig.whyUs.heading}
          </div>
          <h2 className="font-display font-light text-ink tracking-tight leading-[0.9] text-[20vw] md:text-[200px] lg:text-[260px] break-words">
            {siteConfig.sectionThemeWord}
          </h2>
          <div className="mt-8 grid md:grid-cols-2 gap-10 items-start">
            <FadeUp>
              <p className="text-ink/80 text-lg md:text-xl leading-relaxed max-w-lg">
                We don&rsquo;t sell scenery. We carry small groups into the places maps stop
                describing — and we bring everyone home with the kind of story that doesn&rsquo;t
                fit in a caption.
              </p>
            </FadeUp>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-5xl md:text-6xl text-primary">
                    <NumberCounter to={s.to} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 3 · EXPEDITIONS (dark) ──────────────────────────── */}
      <section id="expeditions" className="relative bg-bg-contrast section-pad px-6 md:px-10 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase mb-3">
                Our expeditions
              </div>
              <TextReveal as="h2" className="font-display font-light text-4xl md:text-6xl text-[#F4EFE3] max-w-2xl">
                {siteConfig.servicesHeading}
              </TextReveal>
            </div>
            <p className="text-white/60 max-w-sm text-sm">
              Six routes across Patagonia and the deep south. Every one runs in small groups, on
              narrow weather windows, with a local guide.
            </p>
          </div>

          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {siteConfig.services.map((svc) => (
              <div key={svc.slug}>
                <ServiceCard service={svc} imageSrc={img(`service-${svc.slug}`)} />
                <div className="mt-3 flex flex-wrap gap-2">
                  {(svc.highlights ?? []).map((h) => (
                    <span
                      key={h}
                      className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/55 border border-white/15 rounded-full px-3 py-1"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ── Section 4 · APPROACH (camel) ────────────────────────────── */}
      <section id="approach" className="relative bg-surface section-pad px-6 md:px-10 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <CardTiltLayer className="relative" intensity={0.25}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              {img("section-approach") && (
                <img
                  src={img("section-approach")}
                  alt="A WildFront guide leading a group through Patagonian backcountry"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
            </div>
          </CardTiltLayer>

          <div>
            <div className="font-mono text-[11px] tracking-[0.3em] text-bg-contrast/60 uppercase mb-3">
              Our approach
            </div>
            <TextReveal as="h2" className="font-display font-light text-4xl md:text-5xl text-bg-contrast mb-8">
              {siteConfig.whyUs.heading}
            </TextReveal>
            <div className="space-y-7 mb-12">
              {siteConfig.whyUs.items.map((item) => (
                <FadeUp key={item.title}>
                  <h3 className="font-display text-xl text-bg-contrast mb-1">{item.title}</h3>
                  <p className="text-bg-contrast/75 text-sm md:text-base leading-relaxed max-w-md">
                    {item.description}
                  </p>
                </FadeUp>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-bg-contrast/15 pt-8">
              {siteConfig.process.map((p) => (
                <div key={p.step} className="flex gap-3">
                  <span className="font-display text-2xl text-primary leading-none">0{p.step}</span>
                  <div>
                    <div className="font-display text-base text-bg-contrast">{p.title}</div>
                    <p className="text-bg-contrast/65 text-sm leading-snug">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 5 · GALLERY MARQUEE (cream) ─────────────────────── */}
      <section className="relative bg-bg py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-8">
          <div className="font-mono text-[11px] tracking-[0.3em] text-ink/45 uppercase">
            From the field
          </div>
        </div>
        <Marquee speed={45} gap="gap-5">
          {galleryShots.map((g) => (
            <figure key={g.slot} className="relative w-[300px] md:w-[420px] aspect-[3/2] rounded-xl overflow-hidden">
              {img(g.slot) && (
                <img src={img(g.slot)} alt={g.caption} className="absolute inset-0 w-full h-full object-cover" />
              )}
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4 font-mono text-[10px] uppercase tracking-[0.15em] text-white/90">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </section>

      {/* ── Section 6 · JOURNAL (cream, editorial) ──────────────────── */}
      <section id="journal" className="relative bg-bg section-pad px-6 md:px-10 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex items-end justify-between gap-6">
            <TextReveal as="h2" className="font-display font-light text-4xl md:text-6xl text-ink">
              From the journal
            </TextReveal>
            <span className="hidden md:block font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">
              Field notes &amp; dispatches
            </span>
          </div>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.1}>
            {siteConfig.journal.map((post) => (
              <article key={post.slug} className="group">
                <div className="relative aspect-[3/2] rounded-xl overflow-hidden mb-4">
                  {img(`journal-${post.slug}`) && (
                    <img
                      src={img(`journal-${post.slug}`)}
                      alt={post.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-2">
                  {post.kicker}
                </div>
                <h3 className="font-display text-2xl text-ink leading-tight mb-2">{post.title}</h3>
                <p className="text-ink/70 text-sm leading-relaxed mb-3">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink/50 group-hover:text-primary transition-colors">
                  Read dispatch <ArrowUpRight size={13} />
                </span>
              </article>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ── Section 7 · INQUIRY (dark, image-backed) ────────────────── */}
      <section id="inquiry" className="relative bg-bg-contrast section-pad px-6 md:px-10 overflow-hidden scroll-mt-20">
        {img("section-cta") && (
          <img
            src={img("section-cta")}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-contrast/80 via-bg-contrast/70 to-bg-contrast" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <FadeUp>
              <h2 className="font-display font-light text-4xl md:text-6xl text-[#F4EFE3] mb-4">
                {siteConfig.ctaBlock.heading}
              </h2>
              <p className="text-white/70 max-w-xl mx-auto">{siteConfig.ctaBlock.description}</p>
            </FadeUp>
          </div>
          <InquiryForm />
        </div>
      </section>

      <Footer />
    </>
  );
}
