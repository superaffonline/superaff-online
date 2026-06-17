export default function PricingPage() {
  const solutionAreas = [
    {
      title: "Affiliate Management",
      description:
        "Partner onboarding, brand access, campaign visibility, reporting workflows and operational controls.",
      points: ["Partner lifecycle", "Brand-level permissions", "Performance reporting"],
    },
    {
      title: "Retention & Value Engines",
      description:
        "Retention logic connected to affiliate contribution, customer value and lifecycle milestones.",
      points: ["Player segmentation", "Lifecycle triggers", "Retention contribution"],
    },
    {
      title: "Custom Attribution Policies",
      description:
        "Configurable attribution and commission policies designed around your business model.",
      points: ["Multi-touch rules", "Hybrid commissions", "Adjustable policy logic"],
    },
  ];

  return (
    <main className="mesh-bg pt-32 pb-24 px-margin-mobile md:px-margin-desktop">
      <section className="max-w-container-max-width mx-auto text-center mb-20">
        <span className="text-label-sm font-label-sm text-primary uppercase tracking-[0.2em]">
          Custom Solutions
        </span>
        <h1 className="font-display-lg text-display-lg text-on-background mt-4 mb-6 tracking-tight">
          No fixed pricing. Start with a conversation.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
          Affiliate technology requirements change depending on your brands,
          affiliate volume, platform setup, retention strategy and attribution
          model. Share your needs and we will prepare a tailored recommendation.
        </p>
      </section>

      <section className="max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter items-stretch">
        {solutionAreas.map((area) => (
          <div
            key={area.title}
            className="bg-surface border border-outline-variant/30 rounded-xl p-8 flex flex-col transition-transform hover:-translate-y-1 shadow-sm"
          >
            <h2 className="font-headline-md text-headline-md mb-3">
              {area.title}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-8">
              {area.description}
            </p>
            <div className="space-y-4 mb-8 flex-grow">
              {area.points.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">
                    check_circle
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    {point}
                  </span>
                </div>
              ))}
            </div>
            <a
              href="/#lead-form"
              className="w-full text-center py-3 px-6 rounded-xl border-2 border-primary text-primary font-label-md hover:bg-primary/5 transition-all"
            >
              Discuss Requirements
            </a>
          </div>
        ))}
      </section>

      <section className="mt-24 max-w-4xl mx-auto glass-card rounded-2xl p-stack-lg text-center">
        <h2 className="font-headline-lg text-headline-lg mb-4">
          What happens after you submit the form?
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-8">
          We review your current affiliate platform, operational size and growth
          goals. Then we contact you to discuss whether Affiliate.ai can support
          your affiliate management, retention and attribution needs.
        </p>
        <a
          href="/#lead-form"
          className="inline-flex ai-gradient-button text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md shadow-lg shadow-primary/20"
        >
          Request a Consultation
        </a>
      </section>
    </main>
  );
}
