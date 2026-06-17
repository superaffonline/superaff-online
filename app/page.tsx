import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = {
  title: "Affiliate.ai | Intelligent Affiliate Management & Attribution Platform",
  description:
    "Affiliate.ai provides intelligent affiliate management technology with flexible attribution models, retention engines and customizable commission structures designed for modern operators.",
};

export default function Page() {
  return <HomePage />;
}