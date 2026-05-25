import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";

export const metadata: Metadata = {
  title: "Pricing | Affiliate.ai - Precision Affiliate Intelligence",
  description:
    "Transparent pricing for high-performance affiliate teams. Optimize your operations with AI-driven insights and institutional-grade data.",
};

export default function Page() {
  return <PricingPage />;
}
