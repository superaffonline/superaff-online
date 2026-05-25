import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/20 w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-stack-lg max-w-container-max-width mx-auto">
        {/* Brand */}
        <div className="md:col-span-1">
          <Link
            href="/"
            className="font-headline-md text-headline-md font-bold text-primary block mb-4"
          >
            Affiliate.ai
          </Link>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            The precision intelligence platform for modern affiliate operators.
          </p>
        </div>

        {/* Product */}
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">
            Product
          </h4>
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Product
              </Link>
            </li>
            <li>
              <Link
                href="/features"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Features
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Pricing
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">
            Company
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                API Docs
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Careers
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">
            Newsletter
          </h4>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="bg-surface-container rounded-lg border-none text-body-sm focus:ring-primary w-full"
            />
            <button
              type="button"
              className="bg-primary text-on-primary px-4 py-2 rounded-lg"
              aria-label="Subscribe"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-outline-variant/10 py-8 px-margin-mobile md:px-margin-desktop text-center">
        <p className="font-label-sm text-label-sm text-on-surface-variant/60">
          © 2026 Affiliate.ai. All rights reserved. Precision Intelligence for
          Affiliate Growth.
        </p>
      </div>
    </footer>
  );
}
