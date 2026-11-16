"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  Eye,
  CheckCircle2,
  Monitor,
  Video,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";

type PreviewTab = "video" | "desktop" | "workspace";

export function ProductPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("video");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="demo" className="py-24 border-t border-white/[0.06] bg-[#08090D] relative">
      <div id="screenshots" className="absolute -top-12" />
      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <Badge variant="accent" size="sm" className="mb-3">
            Reference Demo &amp; Showcase
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Experience the multi-window desktop in action
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Actual live video capture and interface telemetry from an active Open Android DeX workstation session with resizable floating applications and native taskbar integration.
          </p>

          {/* Toggle Controls: Video Demo vs Desktop Session vs Clean Workspace */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-xl bg-[#0D1018] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setActiveTab("video")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === "video"
                  ? "bg-[#111621] text-[#F5F7FA] shadow-sm border border-white/[0.08]"
                  : "text-[#929BAA] hover:text-[#F5F7FA]"
              }`}
            >
              <Video className="h-3.5 w-3.5 text-[#5B8CFF]" />
              <span>Live Reference Video</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#5B8CFF]/15 text-[#5B8CFF]">
                MP4
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("desktop")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === "desktop"
                  ? "bg-[#111621] text-[#F5F7FA] shadow-sm border border-white/[0.08]"
                  : "text-[#929BAA] hover:text-[#F5F7FA]"
              }`}
            >
              <Monitor className="h-3.5 w-3.5 text-[#8B75FF]" />
              <span>Desktop Session &amp; Tray</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("workspace")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === "workspace"
                  ? "bg-[#111621] text-[#F5F7FA] shadow-sm border border-white/[0.08]"
                  : "text-[#929BAA] hover:text-[#F5F7FA]"
              }`}
            >
              <Eye className="h-3.5 w-3.5 text-emerald-400" />
              <span>Multi-Window Workspace</span>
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

            <span className="font-mono text-[11px] text-[#929BAA] truncate max-w-[200px] sm:max-w-md">
              {activeTab === "video" && "open_android_dex_demo.mp4 (Live Session Video Demo)"}
              {activeTab === "desktop" && "open_android_dex_desktop_recording.jpg (Linux Wayland Session)"}
              {activeTab === "workspace" && "open_android_dex_screenshort.png (Multi-Window Workspace)"}
            </span>

            <div className="flex items-center gap-2">
              {activeTab === "video" && (
                <>
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.05] hover:bg-white/[0.1] text-[#F5F7FA] transition-colors"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="flex items-center text-[11px] font-mono p-1 rounded bg-white/[0.05] hover:bg-white/[0.1] text-[#929BAA] hover:text-[#F5F7FA] transition-colors"
                    aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  >
                    {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                  </button>
                </>
              )}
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
            {activeTab === "video" && (
              <video
                ref={videoRef}
                src="/screenshots/open_android_dex_demo.mp4"
                poster="/screenshots/open_android_dex_desktop_recording.jpg"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                controls
                className="w-full h-full object-cover object-top"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src="/screenshots/open_android_dex_demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}

            {activeTab === "desktop" && (
              <Image
                src="/screenshots/open_android_dex_desktop_recording.jpg"
                alt="Open Android DeX Linux Wayland Desktop Environment with App Drawer and Status Tray"
                fill
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-cover object-top"
              />
            )}

            {activeTab === "workspace" && (
              <Image
                src="/screenshots/open_android_dex_screenshort.png"
                alt="Open Android DeX actual multi-window desktop capture"
                fill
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
              Run and reposition multiple Android apps side-by-side with independent window sizing, smooth dragging, and standard window controls.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex items-center gap-2 text-[#8B75FF] text-xs font-semibold mb-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Integrated DeX Taskbar &amp; Tray</span>
            </div>
            <p className="text-[11px] text-[#929BAA] leading-relaxed">
              Familiar desktop taskbar with active application switcher, connected device indicator (Moto g54 5G), battery telemetry, and app launcher.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold mb-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Zero Screen Clutter</span>
            </div>
            <p className="text-[11px] text-[#929BAA] leading-relaxed">
              Dedicated virtual display canvas removes mobile status and navigation bars to maximize display area for real developer productivity.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ProductPreview;