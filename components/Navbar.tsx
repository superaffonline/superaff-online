"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/* Top navigation links. `href` maps to a real page route. */
const NAV_LINKS = [
  { label: "Product", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max-width mx-auto">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="font-headline-md text-headline-md font-bold text-primary"
          >
            Affiliate.ai
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    isActive
                      ? "font-label-md text-label-md text-primary border-b-2 border-primary pb-1"
                      : "font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="hidden sm:block font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low px-4 py-2 rounded-lg transition-all"
          >
            Login
          </button>
          <button
            type="button"
            className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2.5 rounded-xl ai-gradient-button hover:opacity-90 transition-all"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
