import React from "react";
import Link from "next/link";
import {
  ExternalLink,
  Terminal,
  Cpu,
} from "lucide-react";
import { Container } from "../ui/Container";

function DexLogoMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="3"
        width="20"
        height="13"
        rx="2"
        stroke="#F5F7FA"
        strokeWidth="1.5"
        strokeOpacity="0.8"
      />
      <path
        d="M9 20h6M12 16v4"
        stroke="#929BAA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="13.5"
        y="6.5"
        width="6"
        height="10.5"
        rx="1.2"
        fill="#08090D"
        stroke="#5B8CFF"
        strokeWidth="1.3"
      />
      <circle cx="16.5" cy="15" r="0.6" fill="#5B8CFF" />
    </svg>
  );
}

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

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.06] bg-[#08090D] text-[#929BAA] relative overflow-hidden">
      <Container size="default" className="pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/[0.06]">
          {/* Brand Info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5 group focus:outline-none w-fit">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D1018] border border-white/[0.08] group-hover:border-white/[0.18] transition-colors">
                <DexLogoMark className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold tracking-tight text-[#F5F7FA]">
                Open Android DeX
              </span>
            </Link>

            <p className="text-xs text-[#929BAA] leading-relaxed max-w-sm">
              An open-source desktop mode companion that transforms Android devices into workstation-class computing environments on Linux and Windows.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-[#929BAA]/80">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5B8CFF]" />
                Open Source
              </span>
              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">
                GPL-3.0 License
              </span>
            </div>
          </div>

          {/* Product links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              Product
            </h4>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link href="/downloads" className="hover:text-[#F5F7FA] transition-colors">
                  Downloads
                </Link>
              </li>
              <li>
                <Link href="/screenshots" className="hover:text-[#F5F7FA] transition-colors">
                  Screenshots &amp; Demo
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-[#F5F7FA] transition-colors">
                  Changelog &amp; Releases
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F5F7FA] transition-colors">
                  About the Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              Documentation
            </h4>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link href="/documentation" className="hover:text-[#F5F7FA] transition-colors">
                  Setup Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#F5F7FA] transition-colors">
                  FAQ &amp; Troubleshooting
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Bit-manipulators/open-android-dex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F7FA] transition-colors flex items-center gap-1"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Bit-manipulators/open-android-dex/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F7FA] transition-colors flex items-center gap-1"
                >
                  <span>Issue Tracker</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Supported Platforms (Windows & Linux Only) */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]">
              Supported Hosts
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-2 rounded-lg bg-[#0D1018] p-2 border border-white/[0.06]">
                <Terminal className="h-3.5 w-3.5 text-[#5B8CFF] shrink-0" />
                <div>
                  <span className="font-medium text-[#F5F7FA] block text-xs">Linux (x86_64)</span>
                  <span className="text-[10px] text-[#929BAA]">Ubuntu, Debian, Arch, Fedora</span>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-[#0D1018] p-2 border border-white/[0.06]">
                <Cpu className="h-3.5 w-3.5 text-[#8B75FF] shrink-0" />
                <div>
                  <span className="font-medium text-[#F5F7FA] block text-xs">Windows 11 (x64)</span>
                  <span className="text-[10px] text-[#929BAA]">Setup &amp; Portable Packages</span>
                </div>
              </div>
              <span className="text-[10px] text-[#929BAA]/60 italic">
                macOS is not supported.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#929BAA]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-center sm:text-left">
            <p>&copy; <CopyrightYear /> Bit-manipulators. All rights reserved.</p>
            <span className="hidden sm:inline text-white/[0.15]">&bull;</span>
            <p>Released under the GNU General Public License v3.0.</p>
          </div>

          <a
            href="https://github.com/Bit-manipulators/open-android-dex"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#929BAA] hover:text-[#F5F7FA] transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
