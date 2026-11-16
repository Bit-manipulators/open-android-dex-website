"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Download,
  BookOpen,
  Image as ImageIcon,
  HelpCircle,
  Home as HomeIcon,
  ExternalLink,
  History,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: <HomeIcon className="h-4 w-4" /> },
  { label: "Downloads", href: "/downloads", icon: <Download className="h-4 w-4" /> },
  { label: "Documentation", href: "/documentation", icon: <BookOpen className="h-4 w-4" /> },
  { label: "Screenshots", href: "/screenshots", icon: <ImageIcon className="h-4 w-4" /> },
  { label: "FAQ", href: "/faq", icon: <HelpCircle className="h-4 w-4" /> },
  { label: "Changelog", href: "/changelog", icon: <History className="h-4 w-4" /> },
  { label: "About", href: "/about", icon: <Info className="h-4 w-4" /> },
];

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

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#08090D]/90 backdrop-blur-xl border-b border-white/[0.06] py-2.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.6)]"
          : "bg-[#08090D]/60 backdrop-blur-md border-b border-white/[0.04] py-3.5"
      }`}
    >
      <Container size="default">
        <nav className="flex items-center justify-between" aria-label="Main Navigation">
          {/* Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D1018] border border-white/[0.08] group-hover:border-white/[0.18] transition-colors">
              <DexLogoMark className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight text-[#F5F7FA] group-hover:text-white transition-colors">
                Open Android DeX
              </span>
              <span className="hidden sm:inline-flex text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-[#929BAA] border border-white/[0.06]">
                v2.0.3
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#0D1018]/80 px-2 py-1 border border-white/[0.06] backdrop-blur-sm">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF] ${
                    isActive
                      ? "text-[#F5F7FA]"
                      : "text-[#929BAA] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavHighlight"
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.08]"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Action: GitHub Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <Button
              href="https://github.com/Bit-manipulators/open-android-dex"
              external
              variant="secondary"
              size="sm"
              leftIcon={<GithubIcon className="h-3.5 w-3.5 text-[#F5F7FA]" />}
              rightIcon={<ExternalLink className="h-3 w-3 text-[#929BAA]" />}
              className="hidden sm:inline-flex"
            >
              GitHub
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1018] text-[#929BAA] hover:text-[#F5F7FA] hover:border-white/[0.16] focus:outline-none focus:ring-1 focus:ring-[#5B8CFF]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="lg:hidden border-b border-white/[0.07] bg-[#08090D]/95 backdrop-blur-2xl px-4 py-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-white/[0.06] text-[#F5F7FA] border border-white/[0.08]"
                        : "text-[#929BAA] hover:bg-white/[0.03] hover:text-[#F5F7FA]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={isActive ? "text-[#5B8CFF]" : "text-[#929BAA]"}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5B8CFF]" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-white/[0.06] flex flex-col gap-2">
                <Button
                  href="https://github.com/Bit-manipulators/open-android-dex"
                  external
                  variant="secondary"
                  size="sm"
                  fullWidth
                  leftIcon={<GithubIcon className="h-3.5 w-3.5" />}
                  rightIcon={<ExternalLink className="h-3 w-3" />}
                >
                  GitHub Repository
                </Button>
                <div className="text-center text-[10px] text-[#929BAA]/70 pt-0.5">
                  Platform support: Windows &amp; Linux only
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
