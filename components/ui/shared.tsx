import Link from "next/link";
import { ClosingCta } from "@/components/ui/closing-cta";
import { AnimatedHeroContent } from "@/components/ui/animated-hero-content";

interface CtaSectionProps {
  heading?: string;
  subheading?: string;
}

export function CtaSection({
  heading = "Ready to grow your business with AI?",
  subheading = "Book a free 30-minute strategy call. We'll map out exactly what AI marketing can do for your business — no fluff, no hard sell.",
}: CtaSectionProps) {
  return (
    <section className="bg-brand-bg border-y border-brand-blue/15 py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <ClosingCta heading={heading} subheading={subheading} />
    </section>
  );
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs?: { label: string; href: string }[];
  /** Optional background video for this page's hero only (e.g. /videos/about-hero.mp4). */
  videoSrc?: string;
  videoPoster?: string;
  /** Opt-in entrance animation (text reveal + floating glow) for the badge/heading/subtitle. Defaults to off, so every existing call site is unaffected. */
  animated?: boolean;
}

export function PageHero({ title, subtitle, badge, breadcrumbs, videoSrc, videoPoster, animated = false }: PageHeroProps) {
  // Falls back to a lightweight generated placeholder (no real video frame
  // available — ffmpeg isn't available in this environment to extract one)
  // so there's an instant paint instead of a blank/black flash before the
  // 13MB hero video loads. TODO: compress about-hero.mp4 and generate a
  // real poster frame from it once ffmpeg (or similar) is available.
  const poster = videoPoster ?? (videoSrc ? "/videos/hero-poster.jpg" : undefined);

  return (
    <section className="pt-36 pb-20 px-4 bg-brand-bg border-b border-brand-blue/15 relative overflow-hidden">
      {videoSrc && (
        <>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          {/* Light scrim so dark text stays readable over the video */}
          <div className="absolute inset-0 bg-brand-bg/80" />
        </>
      )}
      <div className="max-w-5xl mx-auto relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 font-mono text-xs text-brand-ink/50 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-blue transition-colors">HOME</Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.href} className="flex items-center gap-2">
                <span>/</span>
                <Link href={crumb.href} className="hover:text-brand-blue transition-colors uppercase">
                  {crumb.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        {animated ? (
          <AnimatedHeroContent badge={badge} title={title} subtitle={subtitle} />
        ) : (
          <>
            {badge && (
              <span className="inline-block font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 border border-brand-blue/25 rounded-full px-4 py-1.5 mb-6">
                // {badge}
              </span>
            )}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-brand-ink uppercase tracking-tighter leading-none mb-6">
              {title}
            </h1>
            {subtitle && (
              <p className="font-mono text-lg text-brand-ink/70 max-w-3xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/** Placeholder card for client logos — to be filled with real approved logos */
export function ClientLogoPlaceholder({ label }: { label: string }) {
  return (
    <div className="rounded-md border border-brand-blue/15 bg-brand-bg p-6 flex items-center justify-center shadow-soft-sm hover:border-brand-blue/40 transition-all duration-300">
      <span className="font-mono text-xs text-brand-ink/40 uppercase tracking-wider text-center">
        {/* TODO: replace with actual client logo */}
        [LOGO: {label}]
      </span>
    </div>
  );
}

/** Placeholder for testimonials — real approved quotes only */
export function TestimonialPlaceholder() {
  return (
    <div className="rounded-md border border-brand-blue/15 bg-brand-surface/40 shadow-soft-sm p-8 flex flex-col justify-between">
      {/* TODO: replace with real approved testimonial quote, name, business name, city */}
      <p className="font-mono text-brand-ink/70 text-sm italic leading-relaxed mb-6">
        &quot;[Real client testimonial to be added here — name, business name, city]&quot;
      </p>
      <div className="pt-4 border-t border-brand-ink/10 flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold text-brand-blue uppercase">Verified Client</span>
        <span className="font-mono text-[10px] text-brand-ink/40">GDS MEDIA MSME</span>
      </div>
    </div>
  );
}
