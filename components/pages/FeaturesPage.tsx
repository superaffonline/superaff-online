export default function FeaturesPage() {
  const capabilities = [
    {
      icon: "groups",
      title: "Affiliate Partner Management",
      description:
        "Centralize partner onboarding, brand access, performance visibility and communication workflows for complex affiliate operations.",
    },
    {
      icon: "loyalty",
      title: "Retention Engines",
      description:
        "Connect affiliate acquisition with retention logic, player segmentation and lifecycle actions that support long-term value.",
    },
    {
      icon: "conversion_path",
      title: "Flexible Multi-attribution",
      description:
        "Move beyond rigid last-click logic with configurable policies for first deposit, assisted conversion and retention contribution.",
    },
    {
      icon: "payments",
      title: "Custom Commission Models",
      description:
        "Discuss CPA, revenue share, hybrid deals, tiered rules and business-specific commission structures adapted to your operation.",
    },
    {
      icon: "dashboard_customize",
      title: "Operator Dashboards",
      description:
        "Give commercial and affiliate teams actionable views into partner activity, campaign quality and value generation.",
    },
    {
      icon: "sync_alt",
      title: "Platform Migration Support",
      description:
        "Evaluate how your current setup compares to modern affiliate technology and identify a practical migration roadmap.",
    },
  ];

  return (
    <main className="mesh-bg pt-32 pb-24 px-margin-mobile md:px-margin-desktop">
      <section className="max-w-container-max-width mx-auto text-center mb-20">
        <span className="text-label-sm font-label-sm text-primary uppercase tracking-[0.2em]">
          Capabilities
        </span>
        <h1 className="font-display-lg text-display-lg text-on-background mt-4 mb-6 tracking-tight">
          Affiliate technology designed around real operator needs.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
          Affiliate.ai is built for teams that want a more intelligent affiliate stack: partner management, retention logic, attribution policies and commission flexibility in one commercial framework.
        </p>
      </section>

      <section className="max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {capabilities.map((capability) => (
          <div
            key={capability.title}
            className="glass-card rounded-2xl p-stack-lg transition-transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary">
                {capability.icon}
              </span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-background mb-3">
              {capability.title}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {capability.description}
            </p>
          </div>
        ))}
      </section>

      <section className="max-w-container-max-width mx-auto mt-24 glass-card rounded-2xl p-stack-lg text-center">
        <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">
          Looking for a MyAffiliates alternative or enhancement?
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto mb-8">
          Tell us about your current affiliate platform, operational volume and
          attribution requirements. We will contact you to discuss the right
          approach for your business.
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
