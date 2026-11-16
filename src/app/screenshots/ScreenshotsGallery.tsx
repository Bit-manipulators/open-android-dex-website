"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Maximize2,
  X,
  ExternalLink,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface GalleryItem {
  id: string;
  title: string;
  category: "workspace" | "demo" | "details";
  description: string;
  src: string;
  aspect: string;
  isGif?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "clean-workspace",
    title: "Clean Multi-Window Desktop Workspace",
    category: "workspace",
    description:
      "True multi-window Android workstation running on Linux & Windows 11 with resizable floating apps, taskbar, and zero system bar clutter.",
    src: "/screenshots/open_android_dex_screenshort.png",
    aspect: "aspect-[16/9]",
  },
  {
    id: "live-demo",
    title: "Live Interactive Session & Window Dragging",
    category: "demo",
    description:
      "Real-time 60 FPS video capture demonstrating smooth window dragging, resizing, app drawer browsing, and instant taskbar switching.",
    src: "/screenshots/open_android_dex_demo.gif",
    aspect: "aspect-[16/9]",
    isGif: true,
  },
  {
    id: "app-icon-branding",
    title: "Open Android DeX Identity & Asset Design",
    category: "details",
    description:
      "Official high-resolution application branding and icon assets bundled with the Linux AppImage and Windows 11 setup installer.",
    src: "/app_icon.png",
    aspect: "aspect-square",
  },
];

export function ScreenshotsGallery() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  // Close lightbox on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredItems =
    activeFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="py-12 sm:py-20">
      <Container size="default">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Product Showcase
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Screenshots &amp; Visual Demos
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Authentic, un-retouched interface screenshots and live screen recordings extracted directly from the Open Android DeX repository.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1 rounded-xl bg-[#0D1018] border border-white/[0.08]">
            {["all", "workspace", "demo", "details"].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  activeFilter === filter
                    ? "bg-[#111621] text-[#F5F7FA] shadow-sm border border-white/[0.08]"
                    : "text-[#929BAA] hover:text-[#F5F7FA]"
                }`}
              >
                {filter === "all" ? "All Media" : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer rounded-2xl bg-[#0D1018] border border-white/[0.08] hover:border-white/[0.18] p-3 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="relative w-full rounded-xl overflow-hidden bg-[#08090D] border border-white/[0.04]">
                <div
                  style={{ position: "relative" }}
                  className={`relative w-full ${item.aspect}`}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    unoptimized={item.isGif}
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-contain object-center group-hover:scale-[1.01] transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="p-2 rounded-full bg-black/70 text-white border border-white/20 backdrop-blur-sm">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 pt-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-sm font-semibold text-[#F5F7FA] group-hover:text-[#5B8CFF] transition-colors">
                    {item.title}
                  </h3>
                  {item.isGif && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#8B75FF]/20 text-[#8B75FF] border border-[#8B75FF]/30 shrink-0">
                      Live GIF
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#929BAA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedItem && (
          <div
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-opacity"
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl bg-[#0D1018] border border-white/[0.12] p-4 sm:p-6 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#F5F7FA]">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs text-[#929BAA]">{selectedItem.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-[#929BAA] hover:text-[#F5F7FA] hover:bg-white/[0.1] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Image */}
              <div
                style={{ position: "relative", aspectRatio: "16 / 9" }}
                className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#08090D] border border-white/[0.06]"
              >
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  fill
                  unoptimized={selectedItem.isGif}
                  sizes="1200px"
                  className="object-contain"
                />
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between text-xs text-[#929BAA] pt-2">
                <span>Direct capture from Bit-manipulators/open-android-dex</span>
                <Button
                  href={selectedItem.src}
                  external
                  variant="outline"
                  size="sm"
                  rightIcon={<ExternalLink className="h-3 w-3" />}
                >
                  Open Original Image
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}

export default ScreenshotsGallery;
