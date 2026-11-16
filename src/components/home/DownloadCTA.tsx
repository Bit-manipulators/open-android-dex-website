"use client";

import React, { useState } from "react";
import {
  Download,
  Terminal,
  Cpu,
  ExternalLink,
  Copy,
  Check,
  Package,
  Archive,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function DownloadCTA() {
  const [copied, setCopied] = useState<boolean>(false);
  const linuxCommand =
    "chmod +x Open-Android-DeX-Linux-x86_64.AppImage && ./Open-Android-DeX-Linux-x86_64.AppImage";

  const handleCopy = () => {
    navigator.clipboard.writeText(linuxCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="downloads" className="py-24 border-t border-white/[0.06] bg-[#08090D] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-t from-[#5B8CFF]/[0.05] via-transparent to-transparent blur-2xl pointer-events-none -z-10" />

      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Get Started Today
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Download Open Android DeX
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-lg leading-relaxed">
            Free and open-source release packages for Windows 11 and Linux workstations. Pre-bundled with everything you need to run out of the box.
          </p>
        </div>

        {/* 2 Main Package Cards: Windows 11 and Linux */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Windows 11 Download Card */}
          <Card className="p-6 sm:p-8 flex flex-col justify-between border-white/[0.08] bg-[#111621]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D1018] border border-white/[0.08] text-[#5B8CFF]">
                  <Cpu className="h-6 w-6" />
                </div>
                <Badge variant="accent" size="sm">
                  Windows 11 (x64)
                </Badge>
              </div>

              <h3 className="text-lg font-bold text-[#F5F7FA]">
                Windows 11 Package
              </h3>
              <p className="mt-1 text-xs text-[#929BAA] leading-relaxed">
                Includes Setup installer and zero-install portable ZIP with pre-bundled ADB, scrcpy, and MSVC runtimes.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <Button
                  href="https://github.com/Bit-manipulators/open-android-dex/releases/latest/download/Open-Android-DeX-Windows-x64-Setup.exe"
                  external
                  variant="primary"
                  size="md"
                  fullWidth
                  leftIcon={<Download className="h-4 w-4" />}
                >
                  Download Setup.exe
                </Button>

                <Button
                  href="https://github.com/Bit-manipulators/open-android-dex/releases/latest/download/Open-Android-DeX-v2.0.3-Windows-x64-Portable.zip"
                  external
                  variant="secondary"
                  size="md"
                  fullWidth
                  leftIcon={<Archive className="h-4 w-4 text-[#929BAA]" />}
                >
                  Portable ZIP Archive
                </Button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] text-[11px] text-[#929BAA] flex items-center justify-between">
              <span>Compatibility</span>
              <span className="font-mono text-[#F5F7FA]">Windows 11 (64-bit)</span>
            </div>
          </Card>

          {/* Linux AppImage Download Card */}
          <Card className="p-6 sm:p-8 flex flex-col justify-between border-white/[0.08] bg-[#111621]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D1018] border border-white/[0.08] text-[#8B75FF]">
                  <Terminal className="h-6 w-6" />
                </div>
                <Badge variant="secondary" size="sm">
                  Linux (x86_64)
                </Badge>
              </div>

              <h3 className="text-lg font-bold text-[#F5F7FA]">
                Linux AppImage
              </h3>
              <p className="mt-1 text-xs text-[#929BAA] leading-relaxed">
                Self-contained portable executable compatible with Ubuntu, Debian, Fedora, Arch, and all major distributions.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <Button
                  href="https://github.com/Bit-manipulators/open-android-dex/releases/latest/download/Open-Android-DeX-Linux-x86_64.AppImage"
                  external
                  variant="primary"
                  size="md"
                  fullWidth
                  leftIcon={<Download className="h-4 w-4" />}
                >
                  Download .AppImage
                </Button>

                <Button
                  href="https://github.com/Bit-manipulators/open-android-dex/releases/latest"
                  external
                  variant="secondary"
                  size="md"
                  fullWidth
                  leftIcon={<Package className="h-4 w-4 text-[#929BAA]" />}
                >
                  All Release Packages
                </Button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] text-[11px] text-[#929BAA] flex items-center justify-between">
              <span>Display Servers</span>
              <span className="font-mono text-[#F5F7FA]">Wayland &amp; X11</span>
            </div>
          </Card>
        </div>

        {/* Linux Quick Launch Terminal Snippet */}
        <div className="mt-10 max-w-4xl mx-auto rounded-xl bg-[#0D1018] border border-white/[0.06] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-[#929BAA]">
              Quick Start (Linux Terminal)
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs text-[#929BAA] hover:text-[#F5F7FA] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="font-mono text-xs text-[#5B8CFF] overflow-x-auto p-2 bg-[#08090D] rounded border border-white/[0.04]">
            {linuxCommand}
          </pre>
        </div>

        {/* GitHub Source Link & Notes */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-[#929BAA]">
          <span className="text-center">
            Prefer building from source or reviewing the code?
          </span>
          <Button
            href="https://github.com/Bit-manipulators/open-android-dex"
            external
            variant="outline"
            size="sm"
            leftIcon={<GithubIcon className="h-3.5 w-3.5 text-[#F5F7FA]" />}
            rightIcon={<ExternalLink className="h-3 w-3" />}
          >
            Star on GitHub
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default DownloadCTA;
