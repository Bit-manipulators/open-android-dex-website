"use client";

import React, { useState } from "react";
import {
  Download,
  Terminal,
  Cpu,
  ExternalLink,
  Copy,
  Check,
  Archive,
  ShieldCheck,
  AlertCircle,
  FileCode,
  Calendar,
  Tag,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GitHubRelease, CategorizedAssets } from "@/types/github";
import { formatBytes, formatDate } from "@/lib/github";

interface DownloadsViewProps {
  release: GitHubRelease | null;
  assets: CategorizedAssets;
  checksums: Record<string, string>;
}

export function DownloadsView({ release, assets, checksums }: DownloadsViewProps) {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const getChecksum = (assetName: string, digest?: string): string | null => {
    if (checksums[assetName]) return checksums[assetName];
    // check if asset has a sha256: digest
    if (digest && digest.startsWith("sha256:")) {
      return digest.replace("sha256:", "");
    }
    // lookup by partial name match
    for (const [key, val] of Object.entries(checksums)) {
      if (assetName.includes(key) || key.includes(assetName)) {
        return val;
      }
    }
    return null;
  };

  if (!release) {
    return (
      <Container size="narrow" className="py-20 text-center">
        <div className="rounded-2xl bg-[#0D1018] border border-white/[0.08] p-10 flex flex-col items-center">
          <AlertCircle className="h-10 w-10 text-amber-400 mb-4" />
          <h2 className="text-xl font-bold text-[#F5F7FA]">Release Data Unavailable</h2>
          <p className="mt-2 text-xs text-[#929BAA] max-w-md">
            Unable to communicate with the GitHub Releases API at this moment. You can browse all releases directly on GitHub.
          </p>
          <div className="mt-6">
            <Button
              href="https://github.com/Bit-manipulators/open-android-dex/releases"
              external
              variant="primary"
              size="md"
            >
              Browse Releases on GitHub
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  const windowsSetupSha = assets.windowsSetup
    ? getChecksum(assets.windowsSetup.name, assets.windowsSetup.digest)
    : null;
  const windowsPortableSha = assets.windowsPortable
    ? getChecksum(assets.windowsPortable.name, assets.windowsPortable.digest)
    : null;
  const linuxAppImageSha = assets.linuxAppImage
    ? getChecksum(assets.linuxAppImage.name, assets.linuxAppImage.digest)
    : null;

  return (
    <div className="py-12 sm:py-20">
      <Container size="default">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Official Packages
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Download Open Android DeX
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Pre-compiled release packages verified with cryptographic SHA-256 checksums. Free software under the GNU GPL-3.0 license.
          </p>

          {/* Release info chip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#F5F7FA] font-mono">
              <Tag className="h-3.5 w-3.5 text-[#5B8CFF]" />
              Latest: {release.tag_name}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#929BAA]">
              <Calendar className="h-3.5 w-3.5 text-[#8B75FF]" />
              {formatDate(release.published_at)}
            </span>
            <a
              href={release.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#929BAA] hover:text-[#F5F7FA] transition-colors"
            >
              <span>View on GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* 2 Main Platform Cards: Windows 11 and Linux */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Windows 11 Section */}
          <Card className="p-6 sm:p-8 flex flex-col justify-between border-white/[0.08] bg-[#111621]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D1018] border border-white/[0.08] text-[#5B8CFF]">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#F5F7FA]">
                      Windows 11 (64-bit)
                    </h2>
                    <span className="text-xs text-[#929BAA]">
                      x86_64 &bull; Direct3D / OpenGL
                    </span>
                  </div>
                </div>
                <Badge variant="accent" size="sm">
                  Windows 11
                </Badge>
              </div>

              <p className="text-xs text-[#929BAA] leading-relaxed mb-6">
                Native desktop compositor pre-bundled with ADB, scrcpy, FFmpeg, and MSVC runtime dependencies.
              </p>

              <div className="flex flex-col gap-4">
                {/* Windows Setup Installer */}
                <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.07] flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-[#F5F7FA]">
                          Setup Installer (.exe)
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Recommended
                        </span>
                      </div>
                      <span className="text-[11px] text-[#929BAA] block mt-0.5">
                        Standard installer with Start Menu &amp; Desktop shortcuts
                      </span>
                    </div>
                    {assets.windowsSetup ? (
                      <span className="text-xs font-mono text-[#F5F7FA] shrink-0">
                        {formatBytes(assets.windowsSetup.size)}
                      </span>
                    ) : (
                      <span className="text-xs text-amber-400 shrink-0">Unavailable</span>
                    )}
                  </div>

                  {assets.windowsSetup ? (
                    <Button
                      href={assets.windowsSetup.browser_download_url}
                      variant="primary"
                      size="sm"
                      fullWidth
                      leftIcon={<Download className="h-4 w-4" />}
                    >
                      Download Setup.exe
                    </Button>
                  ) : (
                    <Button variant="secondary" size="sm" fullWidth disabled>
                      Asset Unavailable
                    </Button>
                  )}

                  {windowsSetupSha && (
                    <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-[#929BAA] font-mono">
                      <span className="truncate max-w-[240px] sm:max-w-[320px]">
                        SHA-256: {windowsSetupSha}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(windowsSetupSha, "win-setup")}
                        className="text-[#929BAA] hover:text-[#F5F7FA] transition-colors p-1"
                        title="Copy SHA-256 Checksum"
                      >
                        {copiedHash === "win-setup" ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Windows Portable ZIP */}
                <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.07] flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs sm:text-sm font-semibold text-[#F5F7FA]">
                        Portable Standalone (.zip)
                      </span>
                      <span className="text-[11px] text-[#929BAA] block mt-0.5">
                        Zero-install standalone archive. Extract and run directly.
                      </span>
                    </div>
                    {assets.windowsPortable ? (
                      <span className="text-xs font-mono text-[#F5F7FA] shrink-0">
                        {formatBytes(assets.windowsPortable.size)}
                      </span>
                    ) : (
                      <span className="text-xs text-amber-400 shrink-0">Unavailable</span>
                    )}
                  </div>

                  {assets.windowsPortable ? (
                    <Button
                      href={assets.windowsPortable.browser_download_url}
                      variant="secondary"
                      size="sm"
                      fullWidth
                      leftIcon={<Archive className="h-4 w-4" />}
                    >
                      Download Portable ZIP
                    </Button>
                  ) : (
                    <Button variant="secondary" size="sm" fullWidth disabled>
                      Asset Unavailable
                    </Button>
                  )}

                  {windowsPortableSha && (
                    <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-[#929BAA] font-mono">
                      <span className="truncate max-w-[240px] sm:max-w-[320px]">
                        SHA-256: {windowsPortableSha}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(windowsPortableSha, "win-port")}
                        className="text-[#929BAA] hover:text-[#F5F7FA] transition-colors p-1"
                        title="Copy SHA-256 Checksum"
                      >
                        {copiedHash === "win-port" ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] text-[11px] text-[#929BAA] flex items-center justify-between">
              <span>Operating System</span>
              <span className="font-mono text-[#F5F7FA]">Windows 11 (64-bit)</span>
            </div>
          </Card>

          {/* Linux Section */}
          <Card className="p-6 sm:p-8 flex flex-col justify-between border-white/[0.08] bg-[#111621]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D1018] border border-white/[0.08] text-[#8B75FF]">
                    <Terminal className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#F5F7FA]">
                      Linux (64-bit)
                    </h2>
                    <span className="text-xs text-[#929BAA]">
                      x86_64 &bull; Wayland &amp; X11
                    </span>
                  </div>
                </div>
                <Badge variant="secondary" size="sm">
                  Linux
                </Badge>
              </div>

              <p className="text-xs text-[#929BAA] leading-relaxed mb-6">
                Self-contained portable AppImage compatible with Ubuntu, Debian, Fedora, Arch Linux, openSUSE, and Pop!_OS.
              </p>

              <div className="flex flex-col gap-4">
                {/* Linux AppImage */}
                <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.07] flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-[#F5F7FA]">
                          Portable .AppImage
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Universal
                        </span>
                      </div>
                      <span className="text-[11px] text-[#929BAA] block mt-0.5">
                        Single binary execution without root package managers
                      </span>
                    </div>
                    {assets.linuxAppImage ? (
                      <span className="text-xs font-mono text-[#F5F7FA] shrink-0">
                        {formatBytes(assets.linuxAppImage.size)}
                      </span>
                    ) : (
                      <span className="text-xs text-amber-400 shrink-0">Unavailable</span>
                    )}
                  </div>

                  {assets.linuxAppImage ? (
                    <Button
                      href={assets.linuxAppImage.browser_download_url}
                      variant="primary"
                      size="sm"
                      fullWidth
                      leftIcon={<Download className="h-4 w-4" />}
                    >
                      Download .AppImage
                    </Button>
                  ) : (
                    <Button variant="secondary" size="sm" fullWidth disabled>
                      Asset Unavailable
                    </Button>
                  )}

                  {linuxAppImageSha && (
                    <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-[#929BAA] font-mono">
                      <span className="truncate max-w-[240px] sm:max-w-[320px]">
                        SHA-256: {linuxAppImageSha}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(linuxAppImageSha, "linux-app")}
                        className="text-[#929BAA] hover:text-[#F5F7FA] transition-colors p-1"
                        title="Copy SHA-256 Checksum"
                      >
                        {copiedHash === "linux-app" ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Quick Launch Terminal */}
                <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.07] flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F5F7FA]">
                      Terminal Execution
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          "chmod +x Open-Android-DeX-Linux-x86_64.AppImage && ./Open-Android-DeX-Linux-x86_64.AppImage",
                          "linux-cmd"
                        )
                      }
                      className="text-xs text-[#929BAA] hover:text-[#F5F7FA] flex items-center gap-1 transition-colors"
                    >
                      {copiedHash === "linux-cmd" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400 text-[11px]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span className="text-[11px]">Copy Command</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="font-mono text-[11px] text-[#5B8CFF] bg-[#08090D] p-2.5 rounded border border-white/[0.04] overflow-x-auto">
                    chmod +x Open-Android-DeX-Linux-x86_64.AppImage && ./Open-Android-DeX-Linux-x86_64.AppImage
                  </pre>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] text-[11px] text-[#929BAA] flex items-center justify-between">
              <span>Display Server</span>
              <span className="font-mono text-[#F5F7FA]">Wayland &amp; X11</span>
            </div>
          </Card>
        </div>

        {/* Release Notes Section */}
        {release.body && (
          <div className="rounded-2xl bg-[#0D1018] border border-white/[0.08] p-6 sm:p-8 mb-12">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-6">
              <div className="flex items-center gap-2.5">
                <FileCode className="h-4 w-4 text-[#5B8CFF]" />
                <h3 className="text-sm font-semibold text-[#F5F7FA]">
                  Release Notes &mdash; {release.name || release.tag_name}
                </h3>
              </div>
              <a
                href={release.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#929BAA] hover:text-[#F5F7FA] flex items-center gap-1 transition-colors"
              >
                <span>Full Changelog</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="text-xs text-[#929BAA] leading-relaxed font-mono whitespace-pre-wrap bg-[#08090D] p-4 rounded-xl border border-white/[0.04] max-h-96 overflow-y-auto">
              {release.body}
            </div>
          </div>
        )}

        {/* Platform Notice */}
        <div className="rounded-xl bg-[#0D1018] border border-white/[0.06] p-4 text-xs text-[#929BAA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#5B8CFF] shrink-0" />
            <span>
              <strong>Platform Notice:</strong> Open Android DeX runs strictly on Windows 11 (x64) and Linux (x86_64). macOS is not supported.
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#F5F7FA] shrink-0">
            GPL-3.0 Licensed
          </span>
        </div>
      </Container>
    </div>
  );
}

export default DownloadsView;
