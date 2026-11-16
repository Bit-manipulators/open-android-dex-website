import React from "react";
import {
  Zap,
  LayoutGrid,
  MousePointer2,
  Cpu,
  ShieldCheck,
  Move,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

export interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
}

export const FEATURES: FeatureItem[] = [
  {
    icon: <Move className="h-5 w-5 text-[#5B8CFF]" />,
    title: "True Multi-Window Workspace",
    description:
      "Float, drag, resize, maximize, and minimize independent Android application windows on an expansive desktop canvas without restrictive tiling constraints.",
    tag: "Compositor",
  },
  {
    icon: <Zap className="h-5 w-5 text-[#8B75FF]" />,
    title: "Low-Latency 60 FPS Streaming",
    description:
      "Decode high-frame-rate video streams in-process directly to GPU textures using hardware-accelerated pipelines powered by the scrcpy protocol and FFmpeg.",
    tag: "Hardware Video",
  },
  {
    icon: <LayoutGrid className="h-5 w-5 text-[#5B8CFF]" />,
    title: "Interactive DeX Taskbar & Drawer",
    description:
      "Quickly launch installed applications from the app drawer, manage currently running apps, access pinned favorites, and monitor status icons (WiFi, battery, clock).",
    tag: "Shell UI",
  },
  {
    icon: <MousePointer2 className="h-5 w-5 text-[#8B75FF]" />,
    title: "Desktop Input Mapping",
    description:
      "Seamless keyboard typing, mouse navigation, touchpad gestures, right-click context commands, smooth wheel scrolling, and bi-directional clipboard sync.",
    tag: "Input Pipeline",
  },
  {
    icon: <Cpu className="h-5 w-5 text-[#5B8CFF]" />,
    title: "Dual Shell Architecture",
    description:
      "Choose between the high-performance Flutter desktop compositor (primary for Linux & Windows 11) or the lightweight Python / GTK4 shell fallback.",
    tag: "Engine",
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-emerald-400" />,
    title: "Zero Root Required",
    description:
      "Operates 100% through standard Android Debug Bridge (ADB) protocols over USB or Wi-Fi. No root privileges, unlocked bootloader, or custom ROMs needed.",
    tag: "Non-Invasive",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 border-t border-white/[0.06] bg-[#08090D] relative">
      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Core Architecture
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Designed for genuine desktop productivity
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Every feature is built on open standards, low-latency video pipelines, and clean-room protocol implementations for reliable workstation computing.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <Card
              key={feature.title}
              interactive
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D1018] border border-white/[0.08]">
                    {feature.icon}
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#929BAA] border border-white/[0.06]">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-[#F5F7FA] tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs text-[#929BAA] leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] text-[#929BAA]/70">
                <span>Status</span>
                <span className="font-mono text-emerald-400">Available</span>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Features;
