import React from "react";
import {
  Terminal,
  Cpu,
  ShieldCheck,
  GitPullRequest,
  ExternalLink,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Badge } from "../ui/Badge";

interface DocLink {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

const DOC_LINKS: DocLink[] = [
  {
    icon: <Cpu className="h-4 w-4 text-[#5B8CFF]" />,
    title: "Windows 11 Setup Guide",
    description: "Driver setup, ADB port forwarding, and standalone package configuration.",
    href: "https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/WINDOWS_SETUP.md",
  },
  {
    icon: <Terminal className="h-4 w-4 text-[#8B75FF]" />,
    title: "Linux AppImage Guide",
    description: "AppImage execution, Wayland and X11 compositor integration.",
    href: "https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/APPIMAGE_GUIDE.md",
  },
  {
    icon: <ShieldCheck className="h-4 w-4 text-emerald-400" />,
    title: "Security & Threat Model",
    description: "Socket isolation, least-privilege review, and clean-room provenance.",
    href: "https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/SECURITY.md",
  },
  {
    icon: <GitPullRequest className="h-4 w-4 text-[#5B8CFF]" />,
    title: "Good First Issues",
    description: "Bite-sized starter issues and code pointers for new contributors.",
    href: "https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/GOOD_FIRST_ISSUES.md",
  },
];

export function DocumentationPreview() {
  return (
    <section id="documentation" className="py-24 border-t border-white/[0.06] bg-[#08090D] relative">
      <Container size="default">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Developer Resources
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Comprehensive technical documentation
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-lg leading-relaxed">
            Detailed guides covering system architecture, host setup, protocol flow, and contribution workflows.
          </p>
        </div>

        {/* Documentation cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {DOC_LINKS.map((doc) => (
            <a
              key={doc.title}
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl bg-[#0D1018] border border-white/[0.07] hover:border-white/[0.18] hover:bg-[#111621] transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04]">
                    {doc.icon}
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-[#929BAA] group-hover:text-[#F5F7FA] transition-colors" />
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-[#F5F7FA] group-hover:text-[#5B8CFF] transition-colors">
                  {doc.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#929BAA] leading-relaxed">
                  {doc.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.04] text-[11px] font-mono text-[#929BAA] flex items-center justify-between">
                <span>View Guide</span>
                <span>&rarr;</span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default DocumentationPreview;
