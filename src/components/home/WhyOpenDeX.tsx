import React from "react";
import {
  ShieldCheck,
  Unlock,
  Terminal,
  Code2,
  Lock,
  Check,
  X,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";

export function WhyOpenDeX() {
  return (
    <section className="py-24 border-t border-white/[0.06] bg-[#08090D] relative">
      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Why Open Android DeX
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            A truly open alternative to proprietary ecosystems
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Proprietary desktop modes lock you to specific phone manufacturers and exclude Linux workstations. Open Android DeX is built on open standards for every developer and power user.
          </p>
        </div>

        {/* Comparison Grid: Proprietary vs Open Android DeX */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Proprietary DeX Solutions */}
          <div className="rounded-2xl bg-[#0D1018]/60 p-6 sm:p-8 border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-4 text-[#929BAA]">
              <Lock className="h-5 w-5 text-rose-400" />
              <h3 className="text-base font-semibold text-[#F5F7FA]">
                Proprietary Manufacturer Solutions
              </h3>
            </div>
            <p className="text-xs text-[#929BAA] leading-relaxed mb-6">
              Features like OEM DeX or Ready For are tied to high-tier flagship phones and restrictive desktop apps.
            </p>

            <ul className="flex flex-col gap-3.5 text-xs text-[#929BAA]">
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Locked to a single phone brand and specific flagship hardware</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>No native Linux desktop client (unsupported on Wayland/X11)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Closed-source binaries with undocumented network telemetry</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Vendor discontinuation or depreciation risks over time</span>
              </li>
            </ul>
          </div>

          {/* Open Android DeX */}
          <div className="rounded-2xl bg-[#111621] p-6 sm:p-8 border border-[#5B8CFF]/30 shadow-[0_4px_30px_-5px_rgba(91,140,255,0.15)] relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[#5B8CFF]">
                <Unlock className="h-5 w-5" />
                <h3 className="text-base font-semibold text-[#F5F7FA]">
                  Open Android DeX
                </h3>
              </div>
              <Badge variant="accent" size="sm">
                Open Source
              </Badge>
            </div>
            <p className="text-xs text-[#929BAA] leading-relaxed mb-6">
              100% clean-room, protocol-driven architecture that functions universally across Android devices and PC workstations.
            </p>

            <ul className="flex flex-col gap-3.5 text-xs text-[#F5F7FA]">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                <span>Works with any Android 10+ device (Pixel, Xiaomi, Motorola, Samsung, OnePlus, etc.)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                <span>First-class Linux support (Wayland &amp; X11 AppImage) plus Windows 11 (x64)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                <span>100% GPL-3.0 licensed &mdash; transparent, community-driven, inspectable codebase</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                <span>Completely local execution with zero cloud telemetry or data transmission</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3 Developer-Centric Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-[#5B8CFF] mb-3">
              <Code2 className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-semibold text-[#F5F7FA] mb-1.5">
              Clean-Room Architecture
            </h4>
            <p className="text-xs text-[#929BAA] leading-relaxed">
              Based exclusively on public protocols including scrcpy and Android Open Source Project (AOSP) documentation. No proprietary assets or code used.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-[#8B75FF] mb-3">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-semibold text-[#F5F7FA] mb-1.5">
              100% Local Privacy
            </h4>
            <p className="text-xs text-[#929BAA] leading-relaxed">
              Video decoding, window compositing, and keyboard/mouse mapping occur entirely on your local machine over your trusted USB cable or Wi-Fi socket.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-emerald-400 mb-3">
              <Terminal className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-semibold text-[#F5F7FA] mb-1.5">
              Developer-First Tooling
            </h4>
            <p className="text-xs text-[#929BAA] leading-relaxed">
              Pre-configured dev containers, zero-dependency test runner, build scripts for Windows and Linux, and open contribution guidelines.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default WhyOpenDeX;
