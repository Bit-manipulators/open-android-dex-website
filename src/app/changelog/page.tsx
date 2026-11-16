import { Suspense } from "react";
import { Metadata } from "next";
import { fetchAllReleases } from "@/lib/github";
import { ChangelogView } from "./ChangelogView";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Official changelog, release history, new features, and bug fixes for Open Android DeX across all releases.",
};

function ChangelogSkeleton() {
  return (
    <div className="py-20 animate-pulse">
      <Container size="narrow">
        <div className="h-6 w-32 bg-white/[0.06] rounded-full mx-auto mb-4" />
        <div className="h-10 w-72 bg-white/[0.06] rounded-xl mx-auto mb-12" />
        <div className="space-y-8">
          <div className="h-64 rounded-2xl bg-[#0D1018] border border-white/[0.06]" />
          <div className="h-64 rounded-2xl bg-[#0D1018] border border-white/[0.06]" />
        </div>
      </Container>
    </div>
  );
}

async function ChangelogContent() {
  const releases = await fetchAllReleases(15);
  return <ChangelogView releases={releases} />;
}

export default function ChangelogPage() {
  return (
    <Suspense fallback={<ChangelogSkeleton />}>
      <ChangelogContent />
    </Suspense>
  );
}
