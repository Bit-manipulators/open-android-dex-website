import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#08090D] text-[#F5F7FA] selection:bg-[#5B8CFF]/20 selection:text-white relative">
      {/* Background ambient radial gradient */}
      <div className="fixed inset-0 pointer-events-none radial-glow z-0" />

      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-3.5 py-1.5 bg-[#5B8CFF] text-white text-xs font-medium rounded-lg shadow-lg"
      >
        Skip to main content
      </a>

      {/* Persistent Responsive Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <div id="main-content" className="flex-1 flex flex-col pt-16 sm:pt-20 relative z-10">
        {children}
      </div>

      {/* Persistent Professional Footer */}
      <Footer />
    </div>
  );
}

export default MainLayout;
