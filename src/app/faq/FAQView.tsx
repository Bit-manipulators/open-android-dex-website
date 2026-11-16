"use client";

import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

interface FAQItem {
  category: "compatibility" | "installation" | "adb" | "performance" | "security" | "troubleshooting";
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  // Compatibility
  {
    category: "compatibility",
    question: "Which host operating systems are supported?",
    answer:
      "Open Android DeX strictly supports Windows 11 (64-bit x64) and modern Linux distributions on x86_64 architectures (Ubuntu, Debian, Fedora, Arch Linux, openSUSE, etc.) running either Wayland or X11. macOS is not supported.",
  },
  {
    category: "compatibility",
    question: "Which Android devices and OS versions work?",
    answer:
      "All Android smartphones and tablets running Android 10 through Android 16 (API levels 29 to 36) are supported. It is completely brand-agnostic and works with Google Pixel, Samsung, Xiaomi, Motorola, OnePlus, Vivo, Oppo, Nothing, and others.",
  },
  {
    category: "compatibility",
    question: "Do I need to root my Android device?",
    answer:
      "No. Open Android DeX requires zero root access, zero bootloader unlocking, and zero ROM flashing. It functions 100% via standard Android Debug Bridge (ADB) user permissions.",
  },

  // Installation
  {
    category: "installation",
    question: "How do I install Open Android DeX on Windows 11?",
    answer:
      "You can choose between the graphical Setup installer (Open-Android-DeX-Windows-x64-Setup.exe) with Start Menu integration, or the standalone Portable ZIP archive (Open-Android-DeX-Windows-x64-Portable.zip) which requires no installation.",
  },
  {
    category: "installation",
    question: "How do I install and run the Linux AppImage?",
    answer:
      "Download Open-Android-DeX-Linux-x86_64.AppImage, make it executable via 'chmod +x Open-Android-DeX-Linux-x86_64.AppImage', and execute it directly. Make sure 'adb' is installed on your host system.",
  },

  // ADB & Connectivity
  {
    category: "adb",
    question: "Can I use Open Android DeX wirelessly over Wi-Fi?",
    answer:
      "Yes. You can initiate a wireless session by connecting your phone via USB once, running 'adb tcpip 5555', and then executing 'adb connect <phone-ip>:5555'. A 5 GHz Wi-Fi router is recommended for smooth 60 FPS streaming.",
  },
  {
    category: "adb",
    question: "Why does my device show 'unauthorized' in ADB?",
    answer:
      "When connecting USB debugging for the first time, check your phone display for the RSA fingerprint prompt. Tap 'Always allow from this computer' and tap OK.",
  },

  // Performance
  {
    category: "performance",
    question: "How does Open Android DeX achieve 60 FPS with low latency?",
    answer:
      "Video frames are encoded on your phone's hardware encoder via the lightweight scrcpy server protocol, transmitted via USB/Wi-Fi sockets, and decoded in-process directly into GPU textures via hardware-accelerated FFmpeg pipelines.",
  },
  {
    category: "performance",
    question: "What are the minimal hardware requirements for host PCs?",
    answer:
      "A dual-core x86_64 processor with AVX2 instruction support, 4 GB of RAM, and a GPU supporting Direct3D 11+ on Windows or OpenGL 3.3+ / Vulkan on Linux.",
  },

  // Security
  {
    category: "security",
    question: "What open-source license governs Open Android DeX?",
    answer:
      "Open Android DeX is licensed under the GNU General Public License v3.0 (GPL-3.0). It is 100% free and open-source software with clean-room protocol implementations.",
  },
  {
    category: "security",
    question: "Does Open Android DeX send any telemetry or cloud analytics?",
    answer:
      "No. Open Android DeX contains zero telemetry, zero analytics tracking, and zero cloud dependencies. All video streaming and input injection operate entirely on your local workstation.",
  },

  // Troubleshooting
  {
    category: "troubleshooting",
    question: "Why is my Android device not recognized on Windows 11?",
    answer:
      "Ensure you have OEM USB drivers installed for your device manufacturer (Google, Samsung, Xiaomi, etc.). Verify in Windows Device Manager that your phone appears as an Android Device without warning flags.",
  },
  {
    category: "troubleshooting",
    question: "On Linux, why do I get a permission denied error connecting to USB?",
    answer:
      "Your user needs udev permissions for Android devices. Add your user to the plugdev or adbusers group via 'sudo usermod -aG plugdev $USER' and restart your session.",
  },
];

export function FAQView() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "compatibility", label: "Compatibility" },
    { id: "installation", label: "Installation" },
    { id: "adb", label: "ADB & Wireless" },
    { id: "performance", label: "Performance" },
    { id: "security", label: "Security & Privacy" },
    { id: "troubleshooting", label: "Troubleshooting" },
  ];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory =
      selectedCategory === "all" || faq.category === selectedCategory;
    const matchesQuery =
      searchQuery === "" ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-12 sm:py-20">
      <Container size="narrow">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <Badge variant="accent" size="sm" className="mb-3">
            Knowledge Base
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-lg leading-relaxed">
            Verified technical answers regarding compatibility, setup, wireless ADB, security, and troubleshooting.
          </p>

          {/* Search bar */}
          <div className="mt-8 relative w-full max-w-lg">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#929BAA]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or keywords (e.g. Wi-Fi, root, Linux, ADB)..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#0D1018] border border-white/[0.08] text-xs text-[#F5F7FA] placeholder-[#929BAA]/60 focus:outline-none focus:border-[#5B8CFF] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#929BAA] hover:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-xl bg-[#0D1018] border border-white/[0.08]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "bg-[#111621] text-[#F5F7FA] border border-white/[0.08] shadow-sm"
                    : "text-[#929BAA] hover:text-[#F5F7FA]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl border border-white/[0.07] bg-[#0D1018] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-medium text-[#F5F7FA] hover:text-[#5B8CFF] transition-colors focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="pr-4">{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#929BAA] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#5B8CFF]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-[#929BAA] leading-relaxed border-t border-white/[0.04]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 text-center rounded-xl bg-[#0D1018] border border-white/[0.08] text-xs text-[#929BAA]">
            No questions found matching &ldquo;{searchQuery}&rdquo;. Try another search term or select All Questions.
          </div>
        )}
      </Container>
    </div>
  );
}

export default FAQView;
