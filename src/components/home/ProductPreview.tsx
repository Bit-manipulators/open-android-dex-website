"use client";

import React, { useState, useRef, useEffect } from "react";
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
  Maximize2,
  Minimize2,
  RotateCcw,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";

type PreviewTab = "video" | "desktop" | "workspace";

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function ProductPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("video");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    videoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  const toggleFullscreen = () => {
    const target = playerContainerRef.current;
    if (!target) return;

    if (!document.fullscreenElement) {
      target.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleRestart = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section id="demo" className="py-20 sm:py-24 border-t border-white/[0.06] bg-[#08090D] relative">
      <div id="screenshots" className="absolute -top-12" />
      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <Badge variant="accent" size="sm" className="mb-3">
            Real Product Demonstration
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Experience the multi-window desktop in action
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Authentic screen recording demonstrating active multi-window Android multitasking, floating window controls, app launching, and system taskbar integration.
          </p>

          {/* Toggle Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-xl bg-[#0D1018] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setActiveTab("video")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === "video"
                  ? "bg-[#111621] text-[#F5F7FA] shadow-sm border border-white/[0.08]"
                  : "text-[#929BAA] hover:text-[#F5F7FA]"
              }`}
              aria-label="Switch to live product recording demo"
            >
              <Video className="h-3.5 w-3.5 text-[#5B8CFF]" />
              <span>Live Product Demo</span>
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
              aria-label="Switch to desktop environment capture"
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
              aria-label="Switch to multi-window workspace capture"
            >
              <Eye className="h-3.5 w-3.5 text-emerald-400" />
              <span>Multi-Window Workspace</span>
            </button>
          </div>
        </div>

        {/* Showcase Frame */}
        <div
          ref={playerContainerRef}
          className="relative rounded-2xl bg-[#0D1018] p-2 sm:p-3 border border-white/[0.08] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] overflow-hidden group"
        >
          {/* Header bar */}
          <div className="flex items-center justify-between px-3 py-2 bg-[#08090D] rounded-t-xl border-b border-white/[0.06] text-xs text-[#929BAA]">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
            </div>

            <span className="font-mono text-[11px] text-[#929BAA] truncate max-w-[200px] sm:max-w-md">
              {activeTab === "video" && "open_android_dex_demo.mp4 — Active Session Capture (60 FPS)"}
              {activeTab === "desktop" && "open_android_dex_desktop_recording.jpg — Linux Wayland Host"}
              {activeTab === "workspace" && "open_android_dex_screenshort.png — Window Compositor"}
            </span>

            <div className="flex items-center gap-2">
              {activeTab === "video" && (
                <>
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.05] hover:bg-white/[0.1] text-[#F5F7FA] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF]"
                    aria-label={isPlaying ? "Pause video demo" : "Play video demo"}
                  >
                    {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    className="flex items-center text-[11px] font-mono p-1 rounded bg-white/[0.05] hover:bg-white/[0.1] text-[#929BAA] hover:text-[#F5F7FA] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF]"
                    aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  >
                    {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="flex items-center text-[11px] font-mono p-1 rounded bg-white/[0.05] hover:bg-white/[0.1] text-[#929BAA] hover:text-[#F5F7FA] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF]"
                    aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  >
                    {isFullscreen ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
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
            className="relative aspect-[16/9] w-full overflow-hidden rounded-b-xl bg-[#08090D] flex items-center justify-center"
          >
            {activeTab === "video" && (
              <div className="relative w-full h-full group/video">
                <video
                  ref={videoRef}
                  src="/screenshots/open_android_dex_demo.mp4"
                  poster="/screenshots/open_android_dex_desktop_recording.jpg"
                  preload="metadata"
                  playsInline
                  loop
                  muted={isMuted}
                  className="w-full h-full object-cover object-top cursor-pointer"
                  onClick={togglePlay}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === " " || e.key === "k") {
                      e.preventDefault();
                      togglePlay();
                    } else if (e.key === "m") {
                      e.preventDefault();
                      toggleMute();
                    } else if (e.key === "f") {
                      e.preventDefault();
                      toggleFullscreen();
                    }
                  }}
                  aria-label="Open Android DeX actual video session recording"
                >
                  <source src="/screenshots/open_android_dex_demo.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Big Centered Play Button when paused */}
                {!isPlaying && (
                  <div
                    onClick={togglePlay}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition-opacity"
                    role="button"
                    tabIndex={0}
                    aria-label="Click to play demo video"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        togglePlay();
                      }
                    }}
                  >
                    <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#111621]/90 border border-white/20 shadow-2xl backdrop-blur-md hover:scale-105 transition-transform text-[#F5F7FA]">
                      <div className="h-10 w-10 rounded-full bg-[#5B8CFF] flex items-center justify-center shadow-md">
                        <Play className="h-5 w-5 fill-white text-white ml-0.5" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-semibold text-[#F5F7FA]">Play Reference Demo</div>
                        <div className="text-[10px] text-[#929BAA] font-mono">1:00 min • 60 FPS • H.264 MP4</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Custom Playback Bar */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 pt-6 flex flex-col gap-2 opacity-0 group-hover/video:opacity-100 focus-within:opacity-100 transition-opacity">
                  {/* Timeline Progress Slider */}
                  <div className="relative w-full flex items-center">
                    <input
                      type="range"
                      min={0}
                      max={duration || 60}
                      step={0.1}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#5B8CFF] focus:outline-none"
                      style={{
                        background: `linear-gradient(to right, #5B8CFF ${progressPercent}%, rgba(255,255,255,0.2) ${progressPercent}%)`,
                      }}
                      aria-label="Seek video position"
                    />
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between text-xs text-[#F5F7FA]">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="p-1 rounded hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF]"
                        aria-label={isPlaying ? "Pause video" : "Play video"}
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                      </button>

                      <button
                        type="button"
                        onClick={handleRestart}
                        className="p-1 rounded hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF]"
                        aria-label="Restart video from beginning"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>

                      <span className="font-mono text-[11px] text-[#929BAA]">
                        {formatTime(currentTime)} / {formatTime(duration || 60.6)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="p-1 rounded hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF]"
                        aria-label={isMuted ? "Unmute sound" : "Mute sound"}
                      >
                        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        className="p-1 rounded hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF]"
                        aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                      >
                        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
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