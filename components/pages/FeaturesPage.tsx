"use client";

import { useEffect, useRef } from "react";

export default function FeaturesPage() {
  const heroRef = useRef<HTMLElement>(null);

  /* Parallax + fade on the hero header, mirroring the Stitch export. */
  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.pageYOffset;
      const hero = heroRef.current;
      if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.1}px)`;
        hero.style.opacity = String(Math.max(0, 1 - scrolled / 500));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Entrance animation for the bento cards. */
  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".glass-card")
    );
    cards.forEach((card) => {
      card.classList.add(
        "transition-all",
        "duration-700",
        "opacity-0",
        "translate-y-10"
      );
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="pt-32 pb-stack-lg">
      {/* Hero Section */}
      <header
        ref={heroRef}
        className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-24"
      >
        <div className="max-w-3xl">
          <span className="px-3 py-1 bg-secondary-container/20 text-secondary rounded-full font-label-sm text-label-sm mb-6 inline-block uppercase tracking-wider">
            Intelligence Unbound
          </span>
          <h1 className="font-display-lg text-display-lg text-on-background mb-6 leading-tight">
            Precision engineering for{" "}
            <span className="text-primary">affiliate ecosystems.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            From dynamic commission logic to multi-touch retention tracking,
            Affiliate.ai provides the institutional infrastructure required for
            high-scale growth.
          </p>
        </div>
      </header>

      {/* Core Features Bento Grid */}
      <section className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop mb-32">
        <div className="bento-grid">
          {/* Commission Engine */}
          <div className="col-span-12 md:col-span-8 glass-card rounded-xl p-8 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  payments
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">
                Advanced Commission Engine
              </h3>
              <p className="text-on-surface-variant mb-6">
                Define complex payout structures including tiered performance,
                recurring revenue splits, and localized currency handling.
                Automate everything from calculation to disbursement.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">
                    check_circle
                  </span>{" "}
                  Multi-tier performance triggers
                </li>
                <li className="flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">
                    check_circle
                  </span>{" "}
                  Real-time payout estimation
                </li>
              </ul>
            </div>
            <div className="flex-1 bg-surface-container-low rounded-lg p-4 border border-outline-variant/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Commission tiers dashboard"
                className="rounded shadow-sm"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSruIdnxDp2xIoMT-g9kznVlByHsspWqcWWijdaTVZkA-BolvR6DBVCX5ZekvtNLLGUaceJZ0uI0PacBUB4u-OowfGt0qslH6h8LP0t4lTMnIeOEmV9mmkpAsblM150Q25j7tOm8w0sP8cmlYBCfI3Tto4w6BJUUKC-BNXf2OZI3NmyL9H-bTv9xjGJhNGcJn0YAeLwJD2R1wqBB4edas643L8CNpbrk2V2DH1Z9VW2PMpz4yNQzgyYg0X6nEaenoK1oaE7oIaJgw"
              />
            </div>
          </div>

          {/* Real-time Reporting */}
          <div className="col-span-12 md:col-span-4 glass-card rounded-xl p-8 flex flex-col justify-between ai-glow">
            <div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary mb-6">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  query_stats
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">
                Live Analytics
              </h3>
              <p className="text-on-surface-variant">
                Zero-latency reporting across every metric. Monitor traffic,
                conversion, and ROI in real-time as events occur.
              </p>
            </div>
            <div className="mt-8 border-t border-outline-variant/20 pt-6">
              <div className="flex justify-between items-center text-label-sm font-label-sm text-secondary mb-2">
                <span>SYSTEM LATENCY</span>
                <span>14ms</span>
              </div>
              <div className="w-full bg-surface-container h-1 rounded-full overflow-hidden">
                <div className="bg-secondary h-full w-4/5" />
              </div>
            </div>
          </div>

          {/* Admin & Affiliate Panels */}
          <div className="col-span-12 md:col-span-5 glass-card rounded-xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-tertiary/10 rounded-lg flex items-center justify-center text-tertiary mb-6">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  dashboard
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">
                Dual Panels
              </h3>
              <p className="text-on-surface-variant">
                Sophisticated Admin controls for brand managers and a
                white-labeled, high-converting Affiliate portal for your
                partners.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30 text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Admin View
                </p>
              </div>
              <div className="bg-primary/5 p-3 rounded-lg border border-primary/20 text-center">
                <p className="font-label-sm text-label-sm text-primary uppercase">
                  Partner View
                </p>
              </div>
            </div>
          </div>

          {/* API */}
          <div className="col-span-12 md:col-span-7 glass-card rounded-xl p-8 flex flex-col md:flex-row gap-8 items-center overflow-hidden">
            <div className="flex-1">
              <div className="w-12 h-12 bg-on-background/5 rounded-lg flex items-center justify-center text-on-background mb-6">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  terminal
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">
                Robust GraphQL API
              </h3>
              <p className="text-on-surface-variant mb-4">
                Integrate your existing stack with our high-throughput API.
                Fully documented and developer-first.
              </p>
              <code className="text-xs bg-inverse-surface text-inverse-on-surface p-4 rounded-lg block font-mono">
                GET /v1/affiliates/growth
                <br />
                {'{ "metric": "LTV", "period": "90d" }'}
              </code>
            </div>
            <div className="hidden md:block relative w-48 h-48">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-10 rounded-full animate-pulse" />
              <div className="absolute inset-4 border-2 border-dashed border-primary/20 rounded-full" />
              <div className="absolute inset-10 border-2 border-primary/40 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary scale-150">
                  hub
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive: Retention Tracking */}
      <section className="bg-on-background py-32 text-inverse-on-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent" />
        <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display-lg text-display-lg mb-8">
                Beyond the First Click:{" "}
                <span className="text-primary-fixed-dim">
                  The Retention Advantage
                </span>
              </h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="mt-1 text-primary-fixed">
                    <span className="material-symbols-outlined">
                      track_changes
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-headline-md mb-2">
                      Lifetime Value Attribution
                    </h4>
                    <p className="text-surface-variant/80">
                      Stop rewarding just the traffic. Our engine tracks user
                      behavior over months, attributing renewals and upsells to
                      the original affiliate source.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 text-primary-fixed">
                    <span className="material-symbols-outlined">
                      fingerprint
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-headline-md mb-2">
                      Cookieless Fingerprinting
                    </h4>
                    <p className="text-surface-variant/80">
                      Privacy-first identity mapping that survives browser
                      refreshes and cross-device transitions without relying on
                      invasive cookies.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 text-primary-fixed">
                    <span className="material-symbols-outlined">analytics</span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-headline-md mb-2">
                      Churn Prediction AI
                    </h4>
                    <p className="text-surface-variant/80">
                      Identify which affiliate channels produce the highest
                      quality, long-term retainable customers versus high-churn
                      low-value traffic.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-surface-container-highest/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 ai-glow">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-label-md font-label-md uppercase tracking-widest text-primary-fixed-dim">
                    Retention Visualization
                  </span>
                  <span className="material-symbols-outlined text-primary-fixed">
                    more_vert
                  </span>
                </div>
                {/* Visual graphic for retention */}
                <div className="space-y-6">
                  <div className="relative h-12 flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center z-10">
                      <span className="material-symbols-outlined">mouse</span>
                    </div>
                    <div className="flex-1 h-1 bg-primary/30 mx-[-1px] relative">
                      <div className="absolute top-[-4px] left-1/2 w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center z-10">
                      <span className="material-symbols-outlined">
                        shopping_cart
                      </span>
                    </div>
                    <div className="flex-1 h-1 bg-secondary/30 mx-[-1px]" />
                    <div className="w-12 h-12 border-2 border-tertiary-fixed-dim rounded-full flex items-center justify-center z-10 bg-on-background">
                      <span className="material-symbols-outlined text-tertiary-fixed-dim">
                        autorenew
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between px-2 text-label-sm text-surface-variant/60">
                    <span>First Click</span>
                    <span>Purchase</span>
                    <span>Retention</span>
                  </div>
                </div>
                <div className="mt-12 p-4 bg-white/5 rounded-lg">
                  <p className="text-body-sm text-surface-variant/80 italic">
                    &quot;Affiliate.ai identified that Partner X had 20% lower
                    conversion but 300% higher 12-month retention than our
                    top-grossing partner.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onboarding Flow */}
      <section className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop py-32">
        <div className="text-center mb-16">
          <h2 className="font-display-lg text-display-lg mb-4">
            Launch in <span className="text-primary">Minutes</span>
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">
            Our self-onboarding flow is designed for speed. No multi-week
            enterprise consulting required.
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="relative text-center group">
            <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                account_tree
              </span>
            </div>
            <h5 className="font-label-md text-label-md mb-2">
              1. Connect Data
            </h5>
            <p className="text-body-sm text-on-surface-variant">
              Link your CRM or checkout system with one click.
            </p>
            <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-outline-variant/30" />
          </div>
          <div className="relative text-center group">
            <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                rule
              </span>
            </div>
            <h5 className="font-label-md text-label-md mb-2">2. Set Logic</h5>
            <p className="text-body-sm text-on-surface-variant">
              Define commission tiers and payout schedules.
            </p>
            <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-outline-variant/30" />
          </div>
          <div className="relative text-center group">
            <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                auto_awesome
              </span>
            </div>
            <h5 className="font-label-md text-label-md mb-2">3. Whitelabel</h5>
            <p className="text-body-sm text-on-surface-variant">
              Upload your brand assets to the affiliate portal.
            </p>
            <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-outline-variant/30" />
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-primary text-on-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                rocket_launch
              </span>
            </div>
            <h5 className="font-label-md text-label-md mb-2">4. Go Live</h5>
            <p className="text-body-sm text-on-surface-variant">
              Invite your partners and start tracking growth.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop pb-32">
        <div className="bg-primary-container rounded-3xl p-12 md:p-24 text-center text-on-primary-container relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  height="40"
                  id="grid"
                  patternUnits="userSpaceOnUse"
                  width="40"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect fill="url(#grid)" height="100%" width="100%" />
            </svg>
          </div>
          <h2 className="font-display-lg text-display-lg mb-6">
            Ready for high-fidelity tracking?
          </h2>
          <p className="font-body-lg text-body-lg mb-10 max-w-xl mx-auto text-on-primary-container/80">
            Join 500+ enterprises scaling their affiliate ecosystems with
            precision intelligence.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button
              type="button"
              className="px-8 py-4 bg-white text-primary rounded-xl font-label-md text-label-md shadow-xl hover:bg-surface-container-low transition-all"
            >
              Start Free Trial
            </button>
            <button
              type="button"
              className="px-8 py-4 border border-white/30 text-white rounded-xl font-label-md text-label-md hover:bg-white/10 transition-all"
            >
              Book a Technical Demo
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
