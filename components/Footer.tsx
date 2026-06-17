import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/20 w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-stack-lg max-w-container-max-width mx-auto">
        <div className="md:col-span-1">
          <Link href="/" className="font-headline-md text-headline-md font-bold text-primary block mb-4">
            Affiliate.ai
          </Link>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Affiliate management technology for operators who need stronger partner control, retention intelligence and flexible attribution.
          </p>
        </div>
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">Platform</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">Overview</Link></li>
            <li><Link href="/features" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">Capabilities</Link></li>
            <li><Link href="/pricing" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">Custom Solutions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">Technology</h4>
          <ul className="space-y-2">
            <li className="font-label-sm text-label-sm text-on-surface-variant">Multi-attribution</li>
            <li className="font-label-sm text-label-sm text-on-surface-variant">Retention engines</li>
            <li className="font-label-sm text-label-sm text-on-surface-variant">Partner management</li>
            <li className="font-label-sm text-label-sm text-on-surface-variant">Custom commission logic</li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">Start a Conversation</h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
            Share a few details about your affiliate operation and we will contact you with a tailored recommendation.
          </p>
          <a href="/#lead-form" className="inline-flex bg-primary text-on-primary px-4 py-2 rounded-lg font-label-sm text-label-sm">Request a Consultation</a>
        </div>
      </div>
      <div className="border-t border-outline-variant/10 py-8 px-margin-mobile md:px-margin-desktop text-center">
        <p className="font-label-sm text-label-sm text-on-surface-variant/60">
          © 2026 Affiliate.ai. All rights reserved. Affiliate management, retention and attribution technology.
        </p>
      </div>
    </footer>
  );
}
