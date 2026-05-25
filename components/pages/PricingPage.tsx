"use client";

import { useState } from "react";

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <main className="pt-32 pb-24">
      {/* Hero Section */}
      <section className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center mb-16">
        <h1 className="font-display-lg text-display-lg mb-6 text-on-background">
          Intelligence that scales with your{" "}
          <span className="text-primary">ambition.</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
          Transparent pricing for high-performance affiliate teams. Optimize
          your operations with AI-driven insights and institutional-grade data.
        </p>

        {/* Billing Toggle */}
        <div className="flex justify-center items-center gap-4 mb-16">
          <span className="font-label-md text-label-md text-on-surface-variant">
            Monthly
          </span>
          <button
            type="button"
            onClick={() => setIsAnnual((v) => !v)}
            aria-pressed={isAnnual}
            aria-label="Toggle annual billing"
            className={`w-14 h-8 rounded-full p-1 transition-all relative ${
              isAnnual ? "bg-primary-container" : "bg-surface-container-highest"
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full shadow-sm transform transition-transform ${
                isAnnual
                  ? "bg-on-primary translate-x-6"
                  : "bg-primary translate-x-0"
              }`}
            />
          </button>
          <span className="font-label-md text-label-md text-on-surface flex items-center gap-2">
            Annual{" "}
            <span className="bg-secondary-container text-on-secondary-container text-[10px] px-2 py-0.5 rounded-full font-bold">
              SAVE 20%
            </span>
          </span>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-gutter items-stretch">
        {/* Startup Tier */}
        <div className="bg-surface border border-outline-variant/30 rounded-xl p-8 flex flex-col transition-transform hover:-translate-y-1 shadow-sm">
          <div className="mb-8">
            <h3 className="font-headline-md text-headline-md mb-2">Startup</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
              For emerging teams automating their first workflows.
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-on-background">$</span>
              <span className="text-5xl font-extrabold text-on-background transition-all duration-150">
                {isAnnual ? 39 : 49}
              </span>
              <span className="text-on-surface-variant font-label-md">/mo</span>
            </div>
          </div>
          <div className="space-y-4 mb-8 flex-grow">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Up to 5 Active Partners
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Basic AI Link Optimization
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Daily Performance Reports
              </span>
            </div>
            <div className="flex items-start gap-3 opacity-40">
              <span className="material-symbols-outlined text-on-surface-variant text-lg">
                block
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Advanced API Access
              </span>
            </div>
          </div>
          <button
            type="button"
            className="w-full py-3 px-6 rounded-xl border-2 border-outline text-on-surface font-label-md hover:bg-surface-container-low transition-all"
          >
            Start 14-day Trial
          </button>
        </div>

        {/* Professional Tier (Highlighted) */}
        <div className="bg-surface border-2 border-primary rounded-xl p-8 flex flex-col transition-transform hover:-translate-y-1 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary text-on-primary px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-bl-lg">
            Most Popular
          </div>
          <div className="mb-8">
            <h3 className="font-headline-md text-headline-md mb-2 text-primary">
              Professional
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
              Built for scaling agencies and mature performance teams.
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-on-background">$</span>
              <span className="text-5xl font-extrabold text-on-background transition-all duration-150">
                {isAnnual ? 119 : 149}
              </span>
              <span className="text-on-surface-variant font-label-md">/mo</span>
            </div>
          </div>
          <div className="space-y-4 mb-8 flex-grow">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-primary text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span className="font-body-md text-body-md text-on-surface font-semibold">
                Everything in Startup, plus:
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Unlimited Active Partners
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                API Access (Standard Rate)
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Custom Commissions Logic
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Real-time Fraud Detection
              </span>
            </div>
          </div>
          <button
            type="button"
            className="w-full py-4 px-6 rounded-xl bg-primary text-on-primary font-label-md shadow-lg shadow-primary/30 hover:shadow-xl transition-all"
          >
            Get Professional Now
          </button>
        </div>

        {/* Enterprise Tier */}
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-8 flex flex-col transition-transform hover:-translate-y-1 shadow-sm">
          <div className="mb-8">
            <h3 className="font-headline-md text-headline-md mb-2">
              Enterprise
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
              Institutional solutions for global affiliate ecosystems.
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-on-background italic">
                Custom
              </span>
            </div>
          </div>
          <div className="space-y-4 mb-8 flex-grow">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-secondary text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                auto_awesome
              </span>
              <span className="font-body-md text-body-md text-on-surface font-semibold">
                Tailored for Scale:
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Dedicated Engineering Support
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                High-Volume API Access
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Custom Data Warehouse Sync
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-lg">
                check_circle
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                SLA &amp; Priority Response
              </span>
            </div>
          </div>
          <button
            type="button"
            className="w-full py-3 px-6 rounded-xl border-2 border-primary text-primary font-label-md hover:bg-primary/5 transition-all"
          >
            Contact Sales
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mt-32 max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 className="font-headline-lg text-headline-lg text-center mb-12">
          Implementation &amp; Migration
        </h2>
        <div className="space-y-4">
          <details
            className="group bg-surface border border-outline-variant/30 rounded-xl overflow-hidden"
            open
          >
            <summary className="flex justify-between items-center p-6 cursor-pointer list-none hover:bg-surface-container-low transition-colors">
              <span className="font-label-md text-label-md text-on-background">
                How difficult is the migration from legacy platforms?
              </span>
              <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                expand_more
              </span>
            </summary>
            <div className="p-6 pt-0 text-on-surface-variant font-body-md border-t border-outline-variant/10">
              Our specialized engineering team handles the heavy lifting. We
              provide automated mapping tools that ingest your historical data
              from CSV or direct API connections, ensuring zero downtime during
              your transition to Affiliate.ai.
            </div>
          </details>
          <details className="group bg-surface border border-outline-variant/30 rounded-xl overflow-hidden">
            <summary className="flex justify-between items-center p-6 cursor-pointer list-none hover:bg-surface-container-low transition-colors">
              <span className="font-label-md text-label-md text-on-background">
                Does the API Access include webhooks?
              </span>
              <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                expand_more
              </span>
            </summary>
            <div className="p-6 pt-0 text-on-surface-variant font-body-md border-t border-outline-variant/10">
              Yes. Professional and Enterprise plans include full access to our
              Real-time Webhook infrastructure, allowing you to trigger external
              events for payouts, CRM updates, and marketing automation based on
              live conversion data.
            </div>
          </details>
          <details className="group bg-surface border border-outline-variant/30 rounded-xl overflow-hidden">
            <summary className="flex justify-between items-center p-6 cursor-pointer list-none hover:bg-surface-container-low transition-colors">
              <span className="font-label-md text-label-md text-on-background">
                What defines &quot;Dedicated Engineering Support&quot;?
              </span>
              <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                expand_more
              </span>
            </summary>
            <div className="p-6 pt-0 text-on-surface-variant font-body-md border-t border-outline-variant/10">
              For Enterprise clients, we assign a Technical Account Manager and a
              Lead Software Engineer who are briefed on your specific
              architectural requirements. They participate in your technical
              planning sessions and provide custom code reviews for your
              integrations.
            </div>
          </details>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-32 max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="relative rounded-3xl overflow-hidden bg-primary px-12 py-16 text-center text-on-primary shadow-2xl">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10">
            <h2 className="font-headline-lg text-headline-lg mb-4">
              Ready to unlock precision intelligence?
            </h2>
            <p className="font-body-lg text-body-lg mb-8 opacity-90 max-w-xl mx-auto">
              Join the 400+ affiliate teams who have modernized their
              performance tracking with AI.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                type="button"
                className="bg-on-primary text-primary font-label-md px-8 py-3.5 rounded-xl hover:shadow-lg transition-all"
              >
                Start Free Trial
              </button>
              <button
                type="button"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-on-primary font-label-md px-8 py-3.5 rounded-xl hover:bg-white/20 transition-all"
              >
                Book Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
