"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "Do I need to root my Android phone or unlock the bootloader?",
    answer:
      "No. Open Android DeX is completely non-invasive and requires zero root access. It functions using standard Android Debug Bridge (ADB) authorization over USB or wireless ADB, preserving your phone's warranty and security.",
  },
  {
    question: "Is macOS supported?",
    answer:
      "No. Open Android DeX is specifically engineered for Windows 11 (x64) and Linux workstations (supporting both Wayland and X11). macOS is not supported.",
  },
  {
    question: "Which Android devices and brands are compatible?",
    answer:
      "Open Android DeX works with devices running Android 10 through Android 16 (API levels 29 to 36). It is brand-agnostic and compatible with Google Pixel, Samsung, Xiaomi, Motorola, OnePlus, Vivo, and other Android devices.",
  },
  {
    question: "How does Open Android DeX achieve low-latency 60 FPS performance?",
    answer:
      "The application leverages the in-process scrcpy video streaming protocol and decodes frames directly to GPU textures via hardware-accelerated FFmpeg pipelines, delivering responsive 60 FPS multi-window rendering.",
  },
  {
    question: "What open-source license governs Open Android DeX?",
    answer:
      "Open Android DeX is licensed under the GNU General Public License v3.0 (GPL-3.0). It is an independent, clean-room implementation built entirely on publicly documented open-source specifications.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 border-t border-white/[0.06] bg-[#08090D] relative">
      <Container size="narrow">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Frequently Asked Questions
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Everything you need to know
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-lg leading-relaxed">
            Direct answers regarding system compatibility, installation, and architectural design.
          </p>
        </div>

        {/* Accordion list */}
        <div className="flex flex-col gap-3">
          {FAQS.map((faq, index) => {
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
      </Container>
    </section>
  );
}

export default FAQ;
