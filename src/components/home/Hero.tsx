"use client";

import React from "react";
import Image from "next/image";
import {
  Download,
  Terminal,
  Cpu,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Maximize2,
  Play,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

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

export function Hero() {
  return (
    <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      {/* Background ambient radial lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#5B8CFF]/10 via-[#8B75FF]/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <Container size="default">
        <div className="flex flex-col items-center text-center">
          {/* Release & Open Source Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex items-center gap-2 mb-6"
          >
            <Badge variant="accent" size="sm" dot dotPulse>
              Open Source v2.0.3
            </Badge>
            <span className="text-xs text-[#929BAA] hidden sm:inline-flex items-center gap-1.5 font-mono">
              <span className="h-1 w-1 rounded-full bg-[#929BAA]/60" />
              GPL-3.0 Licensed
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F5F7FA] max-w-4xl leading-[1.08]"
          >
            Transform your Android into a{" "}
            <span className="bg-gradient-to-r from-[#5B8CFF] via-[#7B85FF] to-[#8B75FF] bg-clip-text text-transparent">
              desktop workstation.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-6 text-base sm:text-lg text-[#929BAA] max-w-2xl leading-relaxed font-normal"
          >
            Multi-window desktop environment for your Android device running natively under{" "}
            <strong className="text-[#F5F7FA] font-medium">Windows 11</strong> and{" "}
            <strong className="text-[#F5F7FA] font-medium">Linux</strong>. Enjoy resizable floating windows, hardware-accelerated 60 FPS streaming, full mouse/keyboard input, and zero root required.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto"
          >
            <Button
              href="/downloads"
              variant="primary"
              size="lg"
              leftIcon={<Cpu className="h-4 w-4" />}
              rightIcon={<Download className="h-4 w-4" />}
            >
              Download for Windows
            </Button>

            <Button
              href="/downloads"
              variant="secondary"
              size="lg"
              leftIcon={<Terminal className="h-4 w-4 text-[#5B8CFF]" />}
              rightIcon={<Download className="h-4 w-4 text-[#929BAA]" />}
            >
              Download for Linux
            </Button>

            <Button
              href="#demo"
              variant="outline"
              size="lg"
              leftIcon={<Play className="h-4 w-4 text-[#8B75FF]" />}
            >
              Watch Video Demo
            </Button>

            <Button
              href="https://github.com/Bit-manipulators/open-android-dex"
              external
              variant="ghost"
              size="lg"
              leftIcon={<GithubIcon className="h-4 w-4" />}
              rightIcon={<ExternalLink className="h-3.5 w-3.5 text-[#929BAA]" />}
            >
              Source Code
            </Button>
          </motion.div>

          {/* Supported platform micro-bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-[#929BAA]"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              No Root Required
            </span>
            <span className="hidden sm:inline text-white/[0.2]">&bull;</span>
            <span>Windows 11 (x64)</span>
            <span className="hidden sm:inline text-white/[0.2]">&bull;</span>
            <span>Linux (Wayland &amp; X11 AppImage)</span>
            <span className="hidden sm:inline text-white/[0.2]">&bull;</span>
            <span>Android 10 &ndash; 16</span>
          </motion.div>

          {/* Product Visual Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            className="mt-12 sm:mt-16 w-full max-w-5xl"
          >
            <div className="relative rounded-2xl bg-[#0D1018] p-1.5 sm:p-2 border border-white/[0.08] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden group">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between px-3 py-2 bg-[#08090D] rounded-t-xl border-b border-white/[0.06] text-xs text-[#929BAA]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#929BAA]">
                  <Sparkles className="h-3 w-3 text-[#5B8CFF]" />
                  <span>Open Android DeX &mdash; Multi-Window Desktop Workspace</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize2 className="h-3 w-3 text-[#929BAA]" />
                </div>
              </div>

              {/* Real Screenshot Preview */}
              <div
                style={{ position: "relative", aspectRatio: "16 / 9" }}
                className="relative aspect-[16/9] w-full overflow-hidden rounded-b-xl bg-[#08090D]"
              >
                <Image
                  src="/screenshots/open_android_dex_screenshort.png"
                  alt="Open Android DeX Clean Multi-Window Desktop Workspace on Linux and Windows"
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1100px"
                  className="object-cover object-top"
                />
                {/* Subtle bottom glass gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#08090D] via-[#08090D]/40 to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
