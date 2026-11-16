"use client";

import React from "react";
import {
  Tag,
  Calendar,
  ExternalLink,
  Terminal,
  Cpu,
  Package,
  AlertCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GitHubRelease } from "@/types/github";
import { formatDate, formatBytes } from "@/lib/github";

interface ChangelogViewProps {
  releases: GitHubRelease[];
}

export function ChangelogView({ releases }: ChangelogViewProps) {

  if (!releases || releases.length === 0) {
    return (
      <Container size="narrow" className="py-20 text-center">
        <div className="rounded-2xl bg-[#0D1018] border border-white/[0.08] p-10 flex flex-col items-center">
          <AlertCircle className="h-10 w-10 text-amber-400 mb-4" />
          <h2 className="text-xl font-bold text-[#F5F7FA]">No Releases Available</h2>
          <p className="mt-2 text-xs text-[#929BAA] max-w-md">
            No release history could be retrieved from GitHub. Please visit the repository directly.
          </p>
          <div className="mt-6">
            <Button
              href="https://github.com/Bit-manipulators/open-android-dex/releases"
              external
              variant="primary"
              size="md"
            >
              View on GitHub
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <div className="py-12 sm:py-20">
      <Container size="narrow">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Version History
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Changelog &amp; Releases
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Full record of all official Open Android DeX releases, enhancements, bug fixes, and distributed binaries.
          </p>
        </div>

        {/* Timeline of Releases */}
        <div className="relative border-l border-white/[0.08] ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-12">
          {releases.map((rel, index) => {
            const isLatest = index === 0;
            return (
              <div key={rel.id} className="relative">
                {/* Timeline node icon */}
                <div
                  className={`absolute -left-[35px] sm:-left-[43px] top-1 flex h-6 w-6 items-center justify-center rounded-full border ${
                    isLatest
                      ? "bg-[#5B8CFF] border-[#5B8CFF] text-white"
                      : "bg-[#08090D] border-white/[0.15] text-[#929BAA]"
                  }`}
                >
                  <Tag className="h-3 w-3" />
                </div>

                {/* Release Card */}
                <Card className="p-6 sm:p-8">
                  {/* Title & metadata bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.06] mb-5">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h2 className="text-base sm:text-lg font-bold text-[#F5F7FA]">
                          {rel.name || rel.tag_name}
                        </h2>
                        {isLatest && (
                          <Badge variant="accent" size="sm">
                            Latest Release
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-[#929BAA] mt-1 font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(rel.published_at)}
                        </span>
                        <span>&bull;</span>
                        <span>Tag: {rel.tag_name}</span>
                      </div>
                    </div>

                    <Button
                      href={rel.html_url}
                      external
                      variant="outline"
                      size="sm"
                      rightIcon={<ExternalLink className="h-3 w-3" />}
                    >
                      GitHub Release
                    </Button>
                  </div>

                  {/* Body / Release Notes */}
                  {rel.body ? (
                    <div className="text-xs text-[#929BAA] leading-relaxed font-mono whitespace-pre-wrap bg-[#08090D] p-4 rounded-xl border border-white/[0.04] mb-6 max-h-80 overflow-y-auto">
                      {rel.body}
                    </div>
                  ) : (
                    <p className="text-xs text-[#929BAA] italic mb-6">
                      No release notes provided for this version.
                    </p>
                  )}

                  {/* Assets list for this release */}
                  {rel.assets && rel.assets.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#F5F7FA] mb-3">
                        Release Assets ({rel.assets.length})
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {rel.assets.map((asset) => (
                          <a
                            key={asset.id}
                            href={asset.browser_download_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-lg bg-[#0D1018] border border-white/[0.06] hover:border-white/[0.14] hover:bg-[#141B28] transition-all flex items-center justify-between text-xs group"
                          >
                            <div className="flex items-center gap-2 truncate pr-2">
                              {asset.name.endsWith(".exe") ? (
                                <Cpu className="h-3.5 w-3.5 text-[#5B8CFF] shrink-0" />
                              ) : asset.name.endsWith(".AppImage") ? (
                                <Terminal className="h-3.5 w-3.5 text-[#8B75FF] shrink-0" />
                              ) : (
                                <Package className="h-3.5 w-3.5 text-[#929BAA] shrink-0" />
                              )}
                              <span className="text-[#F5F7FA] truncate group-hover:text-[#5B8CFF] transition-colors">
                                {asset.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-mono text-[#929BAA] shrink-0">
                              {formatBytes(asset.size)}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}

export default ChangelogView;
