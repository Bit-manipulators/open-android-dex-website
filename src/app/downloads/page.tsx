import { Suspense } from "react";
import { Metadata } from "next";
import { fetchLatestRelease, categorizeReleaseAssets, parseChecksumsFromBody } from "@/lib/github";
import { DownloadsView } from "./DownloadsView";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Download the latest release of Open Android DeX for Windows 11 and Linux. Free software packages under the GNU GPL-3.0 license.",
};

function DownloadsSkeleton() {
  return (
    <div className="py-20 animate-pulse">
      <Container size="default">
        <div className="h-6 w-36 bg-white/[0.06] rounded-full mx-auto mb-4" />
        <div className="h-10 w-80 bg-white/[0.06] rounded-xl mx-auto mb-12" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="h-96 rounded-2xl bg-[#0D1018] border border-white/[0.06]" />
          <div className="h-96 rounded-2xl bg-[#0D1018] border border-white/[0.06]" />
        </div>
      </Container>
    </div>
  );
}

async function DownloadsContent() {
  const release = await fetchLatestRelease();
  const assets = categorizeReleaseAssets(release);
  const checksums = release?.body ? parseChecksumsFromBody(release.body) : {};

  return <DownloadsView release={release} assets={assets} checksums={checksums} />;
}

export default function DownloadsPage() {
  return (
    <Suspense fallback={<DownloadsSkeleton />}>
      <DownloadsContent />
    </Suspense>
  );
}
