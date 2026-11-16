import React from "react";
import { Metadata } from "next";
import {
  Code2,
  GitBranch,
  Terminal,
  Cpu,
  ExternalLink,
  Users,
  FileCheck,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Open Android DeX",
  description:
    "Learn about Open Android DeX, our clean-room open-source architecture, technology stack, and mission to deliver workstation desktop computing for Android.",
};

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

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20">
      <Container size="default">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Open Source Philosophy
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            About Open Android DeX
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Independent, clean-room software engineered to liberate mobile computing through desktop multi-window workstations on Linux and Windows 11.
          </p>
        </div>

        {/* Mission & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="p-6 sm:p-8">
            <h2 className="text-base sm:text-lg font-bold text-[#F5F7FA] mb-3">
              The Project Vision
            </h2>
            <p className="text-xs text-[#929BAA] leading-relaxed mb-4">
              Modern smartphones carry formidable multi-core processors, high-performance GPUs, and ample RAM. However, OEM desktop modes (like Samsung DeX and Motorola Ready For) remain locked to proprietary flagships and actively exclude the Linux desktop ecosystem.
            </p>
            <p className="text-xs text-[#929BAA] leading-relaxed">
              <strong>Open Android DeX</strong> was founded by <strong>Bit-manipulators</strong> to dismantle these artificial boundaries. We provide an open, universal, multi-window environment that turns any Android device (Android 10&ndash;16) into a desktop workstation on Windows 11 and Linux hosts without root access or vendor lock-in.
            </p>
          </Card>

          <Card className="p-6 sm:p-8">
            <h2 className="text-base sm:text-lg font-bold text-[#F5F7FA] mb-3">
              Clean-Room Implementation
            </h2>
            <p className="text-xs text-[#929BAA] leading-relaxed mb-4">
              Open Android DeX is built on transparency. All code is implemented from scratch using public, documented open-source specifications:
            </p>
            <ul className="text-xs text-[#929BAA] space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                <span>Exclusively utilizes the open <strong>scrcpy</strong> streaming protocol.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                <span>Complies strictly with <strong>AOSP</strong> (Android Open Source Project) display standards.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                <span>No proprietary assets, closed-source binaries, or trademarked assets are distributed.</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Technology Stack Grid */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#F5F7FA]">
              Technology &amp; Architecture
            </h2>
            <p className="text-xs text-[#929BAA] mt-1">
              Built on battle-tested open-source libraries and hardware-accelerated graphics engines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.07]">
              <Cpu className="h-5 w-5 text-[#5B8CFF] mb-2" />
              <h3 className="text-sm font-semibold text-[#F5F7FA]">Flutter Desktop</h3>
              <p className="mt-1 text-xs text-[#929BAA] leading-relaxed">
                Primary multi-window compositor rendering fluent 60 FPS interfaces via Direct3D &amp; OpenGL.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.07]">
              <Terminal className="h-5 w-5 text-[#8B75FF] mb-2" />
              <h3 className="text-sm font-semibold text-[#F5F7FA]">GTK4 / Python Shell</h3>
              <p className="mt-1 text-xs text-[#929BAA] leading-relaxed">
                Lightweight fallback compositor for native Linux desktop integration without Flutter overhead.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.07]">
              <Code2 className="h-5 w-5 text-[#5B8CFF] mb-2" />
              <h3 className="text-sm font-semibold text-[#F5F7FA]">scrcpy Protocol</h3>
              <p className="mt-1 text-xs text-[#929BAA] leading-relaxed">
                In-process server socket managing low-latency H.264/H.265 video frames and raw touch events.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.07]">
              <FileCheck className="h-5 w-5 text-emerald-400 mb-2" />
              <h3 className="text-sm font-semibold text-[#F5F7FA]">FFmpeg Video SDK</h3>
              <p className="mt-1 text-xs text-[#929BAA] leading-relaxed">
                Hardware-accelerated real-time frame decoding directly into shared GPU textures.
              </p>
            </div>
          </div>
        </div>

        {/* Contributing & Community */}
        <div className="rounded-2xl bg-[#0D1018] border border-white/[0.08] p-6 sm:p-10 mb-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2 text-[#5B8CFF]">
                <Users className="h-5 w-5" />
                <h3 className="text-lg font-bold text-[#F5F7FA]">
                  Join the Community &amp; Contribute
                </h3>
              </div>
              <p className="text-xs text-[#929BAA] max-w-xl leading-relaxed">
                We welcome contributors from all backgrounds! Whether you want to improve Flutter window management, write Linux display scripts, or improve documentation, check out our curated starter issues.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                href="https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/GOOD_FIRST_ISSUES.md"
                external
                variant="primary"
                size="md"
                leftIcon={<GitBranch className="h-4 w-4" />}
              >
                Good First Issues
              </Button>

              <Button
                href="https://github.com/Bit-manipulators/open-android-dex"
                external
                variant="secondary"
                size="md"
                leftIcon={<GithubIcon className="h-4 w-4" />}
                rightIcon={<ExternalLink className="h-3 w-3" />}
              >
                GitHub Repository
              </Button>
            </div>
          </div>
        </div>

        {/* License & Attribution Note */}
        <div className="rounded-xl bg-[#08090D] border border-white/[0.06] p-4 text-xs text-[#929BAA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span>
            Open Android DeX is licensed under the <strong>GNU General Public License v3.0 (GPL-3.0)</strong>.
          </span>
          <span className="font-mono text-[11px] text-[#F5F7FA]">
            &copy; 2026 Bit-manipulators. All rights reserved.
          </span>
        </div>
      </Container>
    </div>
  );
}
