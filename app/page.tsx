import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = {
  title: "Affiliate.ai | Precision Intelligence for Affiliate Growth",
  description:
    "Multi-touch attribution and retention tracking designed for the modern affiliate operator. Scale your revenue with institutional-grade data accuracy.",
};

export default function Page() {
  return <HomePage />;
}
