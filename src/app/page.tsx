import React from "react";
import { Hero } from "@/components/home/Hero";
import { PlatformSupport } from "@/components/home/PlatformSupport";
import { Features } from "@/components/home/Features";
import { ProductPreview } from "@/components/home/ProductPreview";
import { WhyOpenDeX } from "@/components/home/WhyOpenDeX";
import { DocumentationPreview } from "@/components/home/DocumentationPreview";
import { FAQ } from "@/components/home/FAQ";
import { DownloadCTA } from "@/components/home/DownloadCTA";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-[#08090D] relative">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Platform Support (Windows 11 & Linux Only) */}
      <PlatformSupport />

      {/* 3. Actual Project Features */}
      <Features />

      {/* 4. Product Showcase (Actual Screenshots & Demo) */}
      <ProductPreview />

      {/* 5. Why Open Android DeX */}
      <WhyOpenDeX />

      {/* 6. Technical Documentation Guides */}
      <DocumentationPreview />

      {/* 7. Frequently Asked Questions */}
      <FAQ />

      {/* 8. Final Download CTA */}
      <DownloadCTA />
    </div>
  );
}
