"use client";

import { FormEvent, useEffect, useState } from "react";

type LeadFormState = {
  fullName: string;
  companyName: string;
  businessEmail: string;
  website: string;
  currentPlatform: string;
  affiliateVolume: string;
  mainChallenge: string;
};

const initialFormState: LeadFormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  website: "",
  currentPlatform: "",
  affiliateVolume: "",
  mainChallenge: "",
};

export default function HomePage() {
  const [form, setForm] = useState<LeadFormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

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

  const updateField = (field: keyof LeadFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    setIsError(false);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Unable to submit lead");

      setForm(initialFormState);
      setMessage("Thank you. Your details have been received and our team will contact you shortly.");
    } catch {
      setIsError(true);
      setMessage("Something went wrong while submitting the form. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mesh-bg">
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-margin-mobile md:px-margin-desktop overflow-hidden">
        <div className="max-w-container-max-width mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full mb-stack-lg border border-outline-variant/50">
            <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
            <span className="text-label-sm font-label-sm text-primary uppercase tracking-wider">Built for modern affiliate operators</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-background mb-6 reveal">Intelligent affiliate management and attribution technology</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mb-10 max-w-2xl reveal">Affiliate.ai provides intelligent affiliate management technology with flexible attribution models, retention engines and customizable commission structures designed for modern operators.</p>
          <div className="flex flex-col sm:flex-row gap-4 items-center mb-16">
            <a href="#lead-form" className="ai-gradient-button text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md shadow-lg shadow-primary/20 w-full sm:w-auto">Request a Consultation</a>
            <a href="/features" className="bg-white border border-outline-variant text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md hover:bg-surface-container-low transition-all w-full sm:w-auto">Explore Capabilities</a>
          </div>
          <div className="w-full max-w-5xl glass-card rounded-2xl p-4 shadow-2xl reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Affiliate management and attribution dashboard" className="w-full h-auto rounded-xl border border-outline-variant/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUOQLAP8Ci2Diw6yyvE_N3_zq31GXGejAczl_xMSC96aa0UVLB-KptxdJghdSmz87t1EafVINaeqlA0fwdB4JxCHtt2MIPu4-1GNUNQBuEdJSDY-qVqagMek_wY5wfQo4y2zrZFxyeio0f6CkSXuUfvwOs14suKDCmZiHK2Firb6JZKIInGW5OuJqca89AsEncC5CCQBsoR7IyfnSQkoLmFCLwj4CdxYP5asZRpLrdvQ7PVmPwf71kUh32vq4RsKHmFZXkOoMwae0" />
          </div>
        </div>
      </header>

      <section className="py-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <p className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-[0.2em] mb-10">Designed for conversations with operators using or evaluating affiliate platforms</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background"><span className="material-symbols-outlined">hub</span> MyAffiliates</div>
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background"><span className="material-symbols-outlined">analytics</span> NetRefer</div>
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background"><span className="material-symbols-outlined">conversion_path</span> Attribution</div>
            <div className="flex items-center gap-2 font-bold text-headline-md text-on-background"><span className="material-symbols-outlined">groups</span> Retention</div>
          </div>
        </div>
      </section>

      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <div className="text-center mb-16 reveal">
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">Technology for serious affiliate operations</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">Move beyond simple tracking. Discuss a platform approach that connects partner management, player retention and configurable attribution policies.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 glass-card p-stack-lg rounded-2xl flex flex-col md:flex-row gap-8 items-center reveal">
            <div className="flex-1">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6"><span className="material-symbols-outlined text-primary">account_tree</span></div>
              <h3 className="font-headline-md text-headline-md mb-3">Affiliate platform consulting</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">Evaluate your current affiliate setup and identify where a more flexible operating model can improve onboarding, reporting, commissions and partner performance.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Partner lifecycle visibility</li>
                <li className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Migration and platform-fit assessment</li>
              </ul>
            </div>
            <div className="flex-1 w-full bg-surface-container-high rounded-xl h-64 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Affiliate platform consulting dashboard" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaUpRqaPM69XFsFKU1D49N4zzS9s46UVQH74EoZFFuqV4dXIkyrrB3HDFcLNRDOElY1o4SJzolpuPh92NFAYXCBy9r-aFTCPPjG6tHgoC6aRb-wbZYROuiG467DIM_ZjlqsUdUNpeXQxZMIq-avV2eeoGvsnw1W6zP3JN16Q28RZrDbXGmAwG-oR0rlITQFY-5VzjDe9JFL0erqK3IuDwSuBkMOGomFnlDMb2BQ5VNajVXqhMKyvCVF1KeZFRDC-kEjQCGvG4TIHU" />
            </div>
          </div>
          <div className="md:col-span-4 glass-card p-stack-lg rounded-2xl reveal">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-6"><span className="material-symbols-outlined text-secondary">loyalty</span></div>
            <h3 className="font-headline-md text-headline-md mb-3">Retention engines</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Explore player segmentation, lifecycle triggers and retention logic that can help operators increase value after the first acquisition event.</p>
          </div>
          <div className="md:col-span-12 glass-card p-stack-lg rounded-2xl reveal">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/3">
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 flex items-center justify-center mb-6"><span className="material-symbols-outlined text-tertiary">conversion_path</span></div>
                <h3 className="font-headline-md text-headline-md mb-3">Flexible multi-attribution</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Define custom attribution policies across touchpoints, affiliates, campaigns and retention milestones instead of relying on a single rigid commission rule.</p>
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {["First deposit", "Assisted conversion", "Retention value"].map((label, index) => (
                  <div key={label} className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/20">
                    <span className="text-label-sm font-label-sm text-primary uppercase">Policy {index + 1}</span>
                    <h4 className="font-headline-sm text-headline-sm mt-3 mb-2">{label}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Adjustable logic for different affiliate, campaign and customer-value scenarios.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="lead-form" className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-start">
          <div className="reveal">
            <span className="text-label-sm font-label-sm text-primary uppercase tracking-[0.2em]">Start the conversation</span>
            <h2 className="font-headline-lg text-headline-lg text-on-background mt-4 mb-4">Tell us about your affiliate operation</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">Share a few details and we will contact you to discuss how Affiliate.ai can support affiliate management, retention and custom attribution models for your business.</p>
            <div className="space-y-4">
              <div className="flex gap-3"><span className="material-symbols-outlined text-primary">done</span><p className="font-body-md text-body-md text-on-surface-variant">No self-service account creation or trial flow.</p></div>
              <div className="flex gap-3"><span className="material-symbols-outlined text-primary">done</span><p className="font-body-md text-body-md text-on-surface-variant">A specialist will review your current setup before contacting you.</p></div>
              <div className="flex gap-3"><span className="material-symbols-outlined text-primary">done</span><p className="font-body-md text-body-md text-on-surface-variant">Ideal for teams using MyAffiliates, NetRefer, Income Access or custom tools.</p></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-stack-lg reveal space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block"><span className="font-label-sm text-label-sm text-on-surface">Full Name *</span><input required value={form.fullName} onChange={(event) => updateField("fullName", event.target.value)} className="mt-2 w-full bg-surface-container rounded-xl border border-outline-variant/40 px-4 py-3 focus:ring-primary" placeholder="John Smith" /></label>
              <label className="block"><span className="font-label-sm text-label-sm text-on-surface">Company Name *</span><input required value={form.companyName} onChange={(event) => updateField("companyName", event.target.value)} className="mt-2 w-full bg-surface-container rounded-xl border border-outline-variant/40 px-4 py-3 focus:ring-primary" placeholder="Company Ltd" /></label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block"><span className="font-label-sm text-label-sm text-on-surface">Business Email *</span><input required type="email" value={form.businessEmail} onChange={(event) => updateField("businessEmail", event.target.value)} className="mt-2 w-full bg-surface-container rounded-xl border border-outline-variant/40 px-4 py-3 focus:ring-primary" placeholder="name@company.com" /></label>
              <label className="block"><span className="font-label-sm text-label-sm text-on-surface">Website</span><input value={form.website} onChange={(event) => updateField("website", event.target.value)} className="mt-2 w-full bg-surface-container rounded-xl border border-outline-variant/40 px-4 py-3 focus:ring-primary" placeholder="https://company.com" /></label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block"><span className="font-label-sm text-label-sm text-on-surface">Current Affiliate Platform</span><select value={form.currentPlatform} onChange={(event) => updateField("currentPlatform", event.target.value)} className="mt-2 w-full bg-surface-container rounded-xl border border-outline-variant/40 px-4 py-3 focus:ring-primary"><option value="">Select one</option><option>MyAffiliates</option><option>NetRefer</option><option>Income Access</option><option>Cellxpert</option><option>Custom platform</option><option>No current platform</option><option>Other</option></select></label>
              <label className="block"><span className="font-label-sm text-label-sm text-on-surface">Monthly Affiliate Activity</span><select value={form.affiliateVolume} onChange={(event) => updateField("affiliateVolume", event.target.value)} className="mt-2 w-full bg-surface-container rounded-xl border border-outline-variant/40 px-4 py-3 focus:ring-primary"><option value="">Select one</option><option>Less than 50 affiliates</option><option>50 - 200 affiliates</option><option>200 - 500 affiliates</option><option>500+ affiliates</option><option>Not sure yet</option></select></label>
            </div>
            <label className="block"><span className="font-label-sm text-label-sm text-on-surface">What are you looking to improve?</span><textarea value={form.mainChallenge} onChange={(event) => updateField("mainChallenge", event.target.value)} rows={5} className="mt-2 w-full bg-surface-container rounded-xl border border-outline-variant/40 px-4 py-3 focus:ring-primary" placeholder="Tell us about your affiliate setup, retention goals, attribution requirements or migration plans..." /></label>
            <button type="submit" disabled={isSubmitting} className="w-full ai-gradient-button text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md shadow-lg shadow-primary/20 disabled:opacity-60">{isSubmitting ? "Submitting..." : "Request a Consultation"}</button>
            {message ? <p className={`font-body-sm text-body-sm ${isError ? "text-error" : "text-primary"}`}>{message}</p> : null}
          </form>
        </div>
      </section>
    </div>
  );
}
