"use client";

import { useEffect } from "react";

export default function HomePage() {
  /* Scroll-reveal: add `.active` to `.reveal` elements as they enter view. */
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mesh-bg">
      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-margin-mobile md:px-margin-desktop overflow-hidden">
        <div className="max-w-container-max-width mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full mb-stack-lg border border-outline-variant/50">
            <span className="material-symbols-outlined text-primary text-[18px]">
              verified
            </span>
            <span className="text-label-sm font-label-sm text-primary uppercase tracking-wider">
              v2.0 Intelligence Now Live
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg text-on-background mb-stack-md max-w-4xl tracking-tight">
            Revolutionize Your Affiliate Intelligence.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-2xl">
            Multi-touch attribution and retention tracking designed for the
            modern affiliate operator. Scale your revenue with
            institutional-grade data accuracy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center mb-16">
            <button
              type="button"
              className="ai-gradient-button text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md shadow-lg shadow-primary/20 w-full sm:w-auto"
            >
              Start Free Trial
            </button>
            <button
              type="button"
              className="bg-white border border-outline-variant text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md hover:bg-surface-container-low transition-all w-full sm:w-auto"
            >
              Book Demo
            </button>
          </div>
          <div className="w-full max-w-5xl glass-card rounded-2xl p-4 shadow-2xl reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Affiliate.ai Analytics Dashboard"
              className="w-full h-auto rounded-xl border border-outline-variant/20"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUOQLAP8Ci2Diw6yyvE_N3_zq31GXGejAczl_xMSC96aa0UVLB-KptxdJghdSmz87t1EafVINaeqlA0fwdB4JxCHtt2MIPu4-1GNUNQBuEdJSDY-qVqagMek_wY5wfQo4y2zrZFxyeio0f6CkSXuUfvwOs14suKDCmZiHK2Firb6JZKIInGW5OuJqca89AsEncC5CCQBsoR7IyfnSQkoLmFCLwj4CdxYP5asZRpLrdvQ7PVmPwf71kUh32vq4RsKHmFZXkOoMwae0"
            />
          </div>
        </div>
      </header>

      {/* Integration Section */}
      <section className="py-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <p className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-[0.2em] mb-10">
            Trusted &amp; Integrated With Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background">
              <span className="material-symbols-outlined">chat</span> Slack
            </div>
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background">
              <span className="material-symbols-outlined">google</span> G-Suite
            </div>
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background">
              <span className="material-symbols-outlined">bolt</span> Zapier
            </div>
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background">
              <span className="material-symbols-outlined">hub</span> N8N
            </div>
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background">
              <span className="material-symbols-outlined">pinboard</span> Jira
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <div className="text-center mb-16 reveal">
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">
            The New Standard for Affiliate Ops
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">
            Powerful features built for performance, designed to provide
            absolute clarity on every dollar spent and earned.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Multi-Brand */}
          <div className="md:col-span-8 glass-card p-stack-lg rounded-2xl flex flex-col md:flex-row gap-8 items-center reveal">
            <div className="flex-1">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">
                  layers
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3">
                Multi-brand Portfolio Support
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                Manage unlimited brands under a single interface. Perfect for
                performance agencies and multi-vertical operators requiring
                segregated reporting with a unified view.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">
                    check_circle
                  </span>{" "}
                  Isolated Brand Databases
                </li>
                <li className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">
                    check_circle
                  </span>{" "}
                  Cross-Brand Benchmarking
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full bg-surface-container-high rounded-xl h-64 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Multi-brand Dashboard"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaUpRqaPM69XFsFKU1D49N4zzS9s46UVQH74EoZFFuqV4dXIkyrrB3HDFcLNRDOElY1o4SJzolpuPh92NFAYXCBy9r-aFTCPPjG6tHgoC6aRb-wbZYROuiG467DIM_ZjlqsUdUNpeXQxZMIq-avV2eeoGvsnw1W6zP3JN16Q28RZrDbXGmAwG-oR0rlITQFY-5VzjDe9JFL0erqK3IuDwSuBkMOGomFnlDMb2BQ5VNajVXqhMKyvCVF1KeZFRDC-kEjQCGvG4TIHU"
              />
            </div>
          </div>

          {/* Multi-Currency */}
          <div className="md:col-span-4 glass-card p-stack-lg rounded-2xl reveal">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-secondary">
                payments
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-3">
              Global Multi-currency
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Real-time FX conversion for accurate global reporting. Track
              earnings in over 160 currencies with historic rate locking.
            </p>
            <div className="mt-8 pt-8 border-t border-outline-variant/30">
              <div className="flex justify-between items-center mb-4">
                <span className="text-label-sm font-label-sm text-on-surface-variant uppercase">
                  Conversion Rate
                </span>
                <span className="text-label-sm font-label-sm text-secondary">
                  +2.4% Today
                </span>
              </div>
              <div className="h-1 w-full bg-outline-variant/20 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-3/4" />
              </div>
            </div>
          </div>

          {/* Multi-Attribution */}
          <div className="md:col-span-12 glass-card p-stack-lg rounded-2xl reveal">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/3">
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-tertiary">
                    analytics
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-3">
                  Advanced Multi-attribution
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Stop guessing where your conversions come from. Move beyond
                  last-click with linear, time-decay, and custom position-based
                  models tailored to your funnel.
                </p>
                <button
                  type="button"
                  className="mt-8 flex items-center gap-2 text-primary font-label-md text-label-md hover:underline"
                >
                  Explore Attribution Engine{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </button>
              </div>
              <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-gutter">
                <div className="bg-surface-container p-6 rounded-xl border-l-4 border-primary">
                  <div className="text-label-sm font-label-sm text-on-surface-variant mb-2">
                    First-Touch
                  </div>
                  <div className="text-headline-md font-bold text-primary">
                    32.4%
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded-xl border-l-4 border-secondary">
                  <div className="text-label-sm font-label-sm text-on-surface-variant mb-2">
                    Linear
                  </div>
                  <div className="text-headline-md font-bold text-secondary">
                    48.1%
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded-xl border-l-4 border-tertiary">
                  <div className="text-label-sm font-label-sm text-on-surface-variant mb-2">
                    Time-Decay
                  </div>
                  <div className="text-headline-md font-bold text-tertiary">
                    19.5%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Support Section */}
      <section className="py-24 bg-on-background text-on-primary overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary rounded-full blur-[120px]" />
        </div>
        <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 reveal">
            <h2 className="font-headline-lg text-headline-lg mb-6">
              Implementation without friction.
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary/80 mb-8">
              Migration shouldn&apos;t be a hurdle. Our engineers are with you
              before, during, and after migration. We handle the heavy lifting
              of data architecture so you can focus on growth.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white">
                    terminal
                  </span>
                </div>
                <div>
                  <h4 className="font-label-md text-label-md mb-1">
                    Custom API Integration
                  </h4>
                  <p className="text-body-sm text-on-primary/60">
                    Bespoke hooks for your existing tech stack, no matter how
                    complex.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white">
                    support_agent
                  </span>
                </div>
                <div>
                  <h4 className="font-label-md text-label-md mb-1">
                    24/7 Priority Migration
                  </h4>
                  <p className="text-body-sm text-on-primary/60">
                    Zero downtime guarantee during your transition to
                    Affiliate.ai.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full reveal">
            <div className="glass-card bg-white/5 border-white/10 p-8 rounded-2xl font-mono text-sm overflow-hidden">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="text-primary-fixed-dim">
                const <span className="text-white">config</span> = {"{"}
              </div>
              <div className="pl-4 text-primary-fixed-dim">
                brand_id:{" "}
                <span className="text-secondary-fixed">
                  &quot;affiliate_alpha&quot;
                </span>
                ,
              </div>
              <div className="pl-4 text-primary-fixed-dim">
                attribution:{" "}
                <span className="text-secondary-fixed">
                  &quot;multi_touch&quot;
                </span>
                ,
              </div>
              <div className="pl-4 text-primary-fixed-dim">
                currency: [
                <span className="text-secondary-fixed">&quot;USD&quot;</span>,{" "}
                <span className="text-secondary-fixed">&quot;EUR&quot;</span>,{" "}
                <span className="text-secondary-fixed">&quot;GBP&quot;</span>],
              </div>
              <div className="pl-4 text-primary-fixed-dim">
                hooks: <span className="text-white">async</span> () =&gt; {"{"}
              </div>
              <div className="pl-8 text-secondary-fixed-dim">
                await <span className="text-white">AffiliateAI</span>.
                <span className="text-on-tertiary-container">sync</span>
                (database);
              </div>
              <div className="pl-4 text-primary-fixed-dim">{"}"}</div>
              <div className="text-primary-fixed-dim">{"}"};</div>
              <div className="mt-6 pt-4 border-t border-white/10 text-on-primary/40 text-[12px]">
                {"// Our engineering team handles the deployment"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center px-margin-mobile md:px-margin-desktop">
        <div className="max-w-3xl mx-auto reveal">
          <h2 className="font-display-lg text-display-lg mb-6">
            Ready to upgrade your intelligence?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">
            Join over 450+ high-growth affiliate operators today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              className="ai-gradient-button text-on-primary px-10 py-5 rounded-xl font-headline-md text-headline-md shadow-xl w-full sm:w-auto"
            >
              Start Your Free Trial
            </button>
          </div>
          <p className="mt-6 text-label-sm font-label-sm text-on-surface-variant">
            No credit card required. 14-day full access.
          </p>
        </div>
      </section>
    </div>
  );
}
