import type { Metadata } from "next";
import FeaturesPage from "@/components/pages/FeaturesPage";

export const metadata: Metadata = {
  title: "Features | Affiliate.ai - Precision Intelligence for Affiliate Growth",
  description:
    "From dynamic commission logic to multi-touch retention tracking, Affiliate.ai provides the institutional infrastructure required for high-scale growth.",
};

export default function Page() {
  return <FeaturesPage />;
}
