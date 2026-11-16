import React from "react";
import {
  Terminal,
  Cpu,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  PackageCheck,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

export function PlatformSupport() {
  return (
    <section id="platforms" className="py-20 border-t border-white/[0.06] bg-[#08090D] relative">
      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <Badge variant="accent" size="sm" className="mb-3">
            Cross-Platform Support
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F7FA]">
            Built specifically for Windows 11 and Linux
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl">
            Engineered from clean-room open-source specifications for workstation hosts. No vendor lock-in and zero root access needed on your smartphone.
          </p>
        </div>

        {/* 3 Columns: Windows 11, Linux, Android Phone */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Windows 11 Host */}
          <Card className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D1018] border border-white/[0.08] text-[#5B8CFF]">
                  <Cpu className="h-5 w-5" />
                </div>
                <Badge variant="accent" size="sm">
                  Windows 11
                </Badge>
              </div>

              <h3 className="text-base font-semibold text-[#F5F7FA]">
                Windows 11 (x64)
              </h3>
              <p className="mt-2 text-xs text-[#929BAA] leading-relaxed">
                Native Flutter desktop compositor with hardware-accelerated Direct3D / OpenGL rendering.
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 text-xs text-[#929BAA]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#5B8CFF] shrink-0" />
                  <span>Setup.exe installer with start menu shortcuts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#5B8CFF] shrink-0" />
                  <span>Portable zero-install standalone ZIP</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#5B8CFF] shrink-0" />
                  <span>Pre-bundled ADB, scrcpy &amp; FFmpeg runtimes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#5B8CFF] shrink-0" />
                  <span>Full keyboard &amp; mouse input forwarding</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#929BAA]">
              <span>Architecture</span>
              <span className="font-mono text-[#F5F7FA]">x86_64</span>
            </div>
          </Card>

          {/* Linux Host */}
          <Card className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D1018] border border-white/[0.08] text-[#8B75FF]">
                  <Terminal className="h-5 w-5" />
                </div>
                <Badge variant="secondary" size="sm">
                  Linux
                </Badge>
              </div>

              <h3 className="text-base font-semibold text-[#F5F7FA]">
                Linux (x86_64)
              </h3>
              <p className="mt-2 text-xs text-[#929BAA] leading-relaxed">
                Seamless compositor integration across modern Linux distributions under both Wayland and X11.
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 text-xs text-[#929BAA]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8B75FF] shrink-0" />
                  <span>Universal self-contained AppImage</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8B75FF] shrink-0" />
                  <span>Ubuntu, Debian, Fedora, Arch, and more</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8B75FF] shrink-0" />
                  <span>Wayland &amp; X11 native desktop integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8B75FF] shrink-0" />
                  <span>Lightweight Python / GTK4 fallback shell</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#929BAA]">
              <span>Distribution</span>
              <span className="font-mono text-[#F5F7FA]">Standalone .AppImage</span>
            </div>
          </Card>

          {/* Android Smartphone Compatibility */}
          <Card className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D1018] border border-white/[0.08] text-emerald-400">
                  <Smartphone className="h-5 w-5" />
                </div>
                <Badge variant="success" size="sm">
                  Universal
                </Badge>
              </div>

              <h3 className="text-base font-semibold text-[#F5F7FA]">
                Android Devices
              </h3>
              <p className="mt-2 text-xs text-[#929BAA] leading-relaxed">
                Works with smartphones and tablets across major brands without brand exclusivity or hardware restrictions.
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 text-xs text-[#929BAA]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Android 10 through Android 16 (API 29&ndash;36)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Google Pixel, Samsung, Xiaomi, Motorola, OnePlus, etc.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Standard USB debugging or Wireless ADB</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Zero root required &mdash; 100% non-invasive</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#929BAA]">
              <span>Connectivity</span>
              <span className="font-mono text-[#F5F7FA]">USB / Wi-Fi ADB</span>
            </div>
          </Card>
        </div>

        {/* Explicit Platform Disclaimer */}
        <div className="mt-8 rounded-xl bg-[#0D1018] border border-white/[0.06] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#929BAA]">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 text-[#929BAA] shrink-0" />
            <span>
              <strong>Host Compatibility Note:</strong> Open Android DeX runs strictly on <strong>Windows 11 (x64)</strong> and <strong>Linux (x86_64)</strong>. macOS is not supported.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#F5F7FA] px-2 py-0.5 rounded bg-white/[0.05]">
              <PackageCheck className="h-3 w-3 text-[#5B8CFF]" /> GPL-3.0
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default PlatformSupport;
