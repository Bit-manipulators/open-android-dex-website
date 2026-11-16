"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  PlayCircle,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";

export function ProductPreview() {
  const [activeTab, setActiveTab] = useState<"screenshot" | "demo">("screenshot");

  return (
    <section id="screenshots" className="py-24 border-t border-white/[0.06] bg-[#08090D] relative">
      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <Badge variant="accent" size="sm" className="mb-3">
            Interface Showcase
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Experience the multi-window desktop
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Actual captures from the Open Android DeX workstation environment running live with resizable floating applications, interactive taskbar, and zero clutter.
          </p>

          {/* Toggle Controls: Still Screenshot vs Live Demo */}
          <div className="mt-8 flex items-center p-1 rounded-xl bg-[#0D1018] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setActiveTab("screenshot")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === "screenshot"
                  ? "bg-[#111621] text-[#F5F7FA] shadow-sm border border-white/[0.08]"
                  : "text-[#929BAA] hover:text-[#F5F7FA]"
              }`}
            >
              <Eye className="h-3.5 w-3.5 text-[#5B8CFF]" />
              <span>Multi-Window Workspace</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("demo")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === "demo"
                  ? "bg-[#111621] text-[#F5F7FA] shadow-sm border border-white/[0.08]"
                  : "text-[#929BAA] hover:text-[#F5F7FA]"
              }`}
            >
              <PlayCircle className="h-3.5 w-3.5 text-[#8B75FF]" />
              <span>Live Interaction Demo</span>
            </button>
          </div>
        </div>

        {/* Showcase Frame */}
        <div className="relative rounded-2xl bg-[#0D1018] p-2 sm:p-3 border border-white/[0.08] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Header bar */}
          <div className="flex items-center justify-between px-3 py-2 bg-[#08090D] rounded-t-xl border-b border-white/[0.06] text-xs text-[#929BAA]">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
            </div>
            <span className="font-mono text-[11px] text-[#929BAA]">
              {activeTab === "screenshot"
                ? "open_android_dex_screenshort.png (Clean Multi-Window Workspace)"
                : "open_android_dex_demo.gif (Interactive Multi-Window Session)"}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-emerald-400">
                60 FPS
              </span>
            </div>
          </div>

          {/* Media Canvas */}
          <div
            style={{ position: "relative", aspectRatio: "16 / 9" }}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-b-xl bg-[#08090D]"
          >
            {activeTab === "screenshot" ? (
              <Image
                src="/screenshots/open_android_dex_screenshort.png"
                alt="Open Android DeX actual multi-window desktop capture"
                fill
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-cover object-top"
              />
            ) : (
              <Image
                src="/screenshots/open_android_dex_demo.gif"
                alt="Open Android DeX live interaction demo"
                fill
                unoptimized
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-cover object-top"
              />
            )}
          </div>
        </div>

        {/* 3 Callouts Explaining What's on Screen */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex items-center gap-2 text-[#5B8CFF] text-xs font-semibold mb-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Floating App Windows</span>
            </div>
            <p className="text-[11px] text-[#929BAA] leading-relaxed">
              Run and reposition multiple Android apps side-by-side with independent window sizing and standard window controls.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex items-center gap-2 text-[#8B75FF] text-xs font-semibold mb-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Integrated DeX Taskbar</span>
            </div>
            <p className="text-[11px] text-[#929BAA] leading-relaxed">
              Familiar desktop taskbar featuring active application management, pinned app shortcuts, and quick status indicators.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold mb-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Zero Screen Clutter</span>
            </div>
            <p className="text-[11px] text-[#929BAA] leading-relaxed">
              Virtual desktop canvas removes mobile navigation and notification bars to maximize display area for real productivity.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ProductPreview;
