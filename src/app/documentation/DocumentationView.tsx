"use client";

import React, { useState } from "react";
import {
  Terminal,
  Cpu,
  ExternalLink,
  Copy,
  Check,
  AlertTriangle,
  Wifi,
  ChevronRight,
  Code2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type DocSection = "windows" | "linux" | "wireless" | "troubleshooting" | "architecture";

export function DocumentationView() {
  const [activeSection, setActiveSection] = useState<DocSection>("windows");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const navItems = [
    { id: "windows" as DocSection, label: "Windows 11 Setup", icon: <Cpu className="h-4 w-4" /> },
    { id: "linux" as DocSection, label: "Linux AppImage", icon: <Terminal className="h-4 w-4" /> },
    { id: "wireless" as DocSection, label: "Wireless ADB Setup", icon: <Wifi className="h-4 w-4" /> },
    { id: "troubleshooting" as DocSection, label: "Troubleshooting", icon: <AlertTriangle className="h-4 w-4" /> },
    { id: "architecture" as DocSection, label: "Architecture & Data Flow", icon: <Code2 className="h-4 w-4" /> },
  ];

  return (
    <div className="py-12 sm:py-20">
      <Container size="default">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <Badge variant="accent" size="sm" className="mb-3">
            Technical Guides
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Documentation &amp; User Guides
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-[#929BAA] max-w-xl leading-relaxed">
            Detailed technical setup instructions, prerequisites, driver configuration, and troubleshooting for Windows 11 and Linux hosts.
          </p>
        </div>

        {/* Layout with Sidebar Navigation and Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-2">
            <div className="rounded-xl bg-[#0D1018] border border-white/[0.08] p-2 flex flex-col gap-1 sticky top-24">
              <span className="text-[11px] font-mono uppercase text-[#929BAA] px-3 py-2">
                Table of Contents
              </span>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                      isActive
                        ? "bg-[#111621] text-[#F5F7FA] border border-white/[0.08] shadow-sm"
                        : "text-[#929BAA] hover:bg-white/[0.03] hover:text-[#F5F7FA]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={isActive ? "text-[#5B8CFF]" : "text-[#929BAA]"}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {isActive && <ChevronRight className="h-3.5 w-3.5 text-[#5B8CFF]" />}
                  </button>
                );
              })}

              <div className="mt-4 pt-3 border-t border-white/[0.06] px-3 pb-1">
                <a
                  href="https://github.com/Bit-manipulators/open-android-dex/tree/main/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#929BAA] hover:text-[#F5F7FA] flex items-center justify-between transition-colors"
                >
                  <span>Raw GitHub Docs</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Windows 11 Guide */}
            {activeSection === "windows" && (
              <div className="flex flex-col gap-6">
                <Card className="p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-6">
                    <div className="flex items-center gap-2.5">
                      <Cpu className="h-5 w-5 text-[#5B8CFF]" />
                      <h2 className="text-lg font-bold text-[#F5F7FA]">
                        Windows 11 Setup Guide
                      </h2>
                    </div>
                    <a
                      href="https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/WINDOWS_SETUP.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#929BAA] hover:text-[#F5F7FA] flex items-center gap-1"
                    >
                      <span>View on GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex flex-col gap-6 text-xs text-[#929BAA] leading-relaxed">
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">
                        1. System Requirements
                      </h3>
                      <ul className="list-disc list-inside space-y-1 pl-1">
                        <li><strong>Host OS:</strong> Windows 11 (64-bit x64) or Windows 10 Build 19041+</li>
                        <li><strong>Android:</strong> Android 10 through Android 16 (API 29&ndash;36)</li>
                        <li><strong>Hardware:</strong> CPU with AVX2 support and Direct3D 11+ capable GPU</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">
                        2. Installation Methods
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
                          <span className="font-semibold text-[#F5F7FA] block mb-1">
                            Option A: Graphical Setup Installer
                          </span>
                          <p className="text-[11px] mb-3">
                            Download <code>Open-Android-DeX-Windows-x64-Setup.exe</code>, run the wizard, and launch from the Start Menu.
                          </p>
                          <Button href="/downloads" variant="primary" size="sm">
                            Get Setup.exe
                          </Button>
                        </div>

                        <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
                          <span className="font-semibold text-[#F5F7FA] block mb-1">
                            Option B: Portable ZIP
                          </span>
                          <p className="text-[11px] mb-3">
                            Download <code>Open-Android-DeX-Windows-x64-Portable.zip</code>, extract to any folder, and run <code>open_android_dex.exe</code>.
                          </p>
                          <Button href="/downloads" variant="secondary" size="sm">
                            Get Portable ZIP
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">
                        3. Android Device Preparation
                      </h3>
                      <ol className="list-decimal list-inside space-y-1.5 pl-1">
                        <li>Open phone <strong>Settings &gt; About Phone</strong> and tap <strong>Build Number</strong> 7 times to enable Developer Options.</li>
                        <li>Navigate to <strong>Settings &gt; System &gt; Developer Options</strong> and toggle <strong>USB Debugging</strong> to ON.</li>
                        <li>Plug your Android device into your Windows PC via a certified USB data cable.</li>
                        <li>When prompted on your phone with <em>&quot;Allow USB debugging?&quot;</em>, check <strong>Always allow from this computer</strong> and tap <strong>OK</strong>.</li>
                      </ol>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Linux Guide */}
            {activeSection === "linux" && (
              <div className="flex flex-col gap-6">
                <Card className="p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-6">
                    <div className="flex items-center gap-2.5">
                      <Terminal className="h-5 w-5 text-[#8B75FF]" />
                      <h2 className="text-lg font-bold text-[#F5F7FA]">
                        Linux AppImage Guide
                      </h2>
                    </div>
                    <a
                      href="https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/APPIMAGE_GUIDE.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#929BAA] hover:text-[#F5F7FA] flex items-center gap-1"
                    >
                      <span>View on GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex flex-col gap-6 text-xs text-[#929BAA] leading-relaxed">
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">
                        1. Distribution Compatibility
                      </h3>
                      <p>
                        The standalone AppImage is compatible with <strong>x86_64</strong> systems running:
                      </p>
                      <ul className="list-disc list-inside space-y-1 pl-1 mt-1">
                        <li>Ubuntu 20.04 LTS / 22.04 LTS / 24.04 LTS</li>
                        <li>Debian 11 (Bullseye) / 12 (Bookworm)</li>
                        <li>Fedora 36+</li>
                        <li>Arch Linux &amp; Manjaro</li>
                        <li>Display servers: <strong>Wayland</strong> (GNOME, KDE Plasma, Hyprland, Sway) &amp; <strong>X11</strong></li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">
                        2. Install ADB on Host
                      </h3>
                      <p className="mb-2">Install the standard Android tools from your distribution&apos;s package repository:</p>
                      <div className="space-y-2">
                        <div className="p-2.5 rounded bg-[#0D1018] border border-white/[0.06] font-mono text-[11px] text-[#5B8CFF]">
                          # Ubuntu / Debian / Pop!_OS<br />
                          sudo apt update &amp;&amp; sudo apt install -y adb
                        </div>
                        <div className="p-2.5 rounded bg-[#0D1018] border border-white/[0.06] font-mono text-[11px] text-[#5B8CFF]">
                          # Fedora / RHEL<br />
                          sudo dnf install -y android-tools
                        </div>
                        <div className="p-2.5 rounded bg-[#0D1018] border border-white/[0.06] font-mono text-[11px] text-[#5B8CFF]">
                          # Arch Linux / Manjaro<br />
                          sudo pacman -S android-tools
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">
                        3. Make Executable and Run
                      </h3>
                      <div className="p-3 rounded bg-[#0D1018] border border-white/[0.06] font-mono text-xs text-[#5B8CFF] flex items-center justify-between">
                        <span>chmod +x Open-Android-DeX-Linux-x86_64.AppImage &amp;&amp; ./Open-Android-DeX-Linux-x86_64.AppImage</span>
                        <button
                          type="button"
                          onClick={() => handleCopy("chmod +x Open-Android-DeX-Linux-x86_64.AppImage && ./Open-Android-DeX-Linux-x86_64.AppImage", "appimage-cmd")}
                          className="text-[#929BAA] hover:text-[#F5F7FA]"
                        >
                          {copiedId === "appimage-cmd" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Wireless ADB */}
            {activeSection === "wireless" && (
              <div className="flex flex-col gap-6">
                <Card className="p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.06] mb-6">
                    <Wifi className="h-5 w-5 text-emerald-400" />
                    <h2 className="text-lg font-bold text-[#F5F7FA]">
                      Wireless ADB Connection Setup
                    </h2>
                  </div>

                  <div className="flex flex-col gap-5 text-xs text-[#929BAA] leading-relaxed">
                    <p>
                      Open Android DeX supports untethered wireless sessions over local Wi-Fi networks (5 GHz recommended for optimal 60 FPS streaming).
                    </p>

                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">
                        Initial Setup via USB
                      </h3>
                      <ol className="list-decimal list-inside space-y-2 pl-1">
                        <li>Connect phone to PC with USB cable once.</li>
                        <li>Ensure phone and PC are connected to the same Wi-Fi network.</li>
                        <li>
                          Enable TCP/IP mode on port 5555:
                          <div className="mt-1 p-2 rounded bg-[#0D1018] font-mono text-[#5B8CFF]">
                            adb tcpip 5555
                          </div>
                        </li>
                        <li>
                          Find your phone&apos;s Wi-Fi IP address in <strong>Settings &gt; Wi-Fi &gt; Network details</strong>, then connect:
                          <div className="mt-1 p-2 rounded bg-[#0D1018] font-mono text-[#5B8CFF]">
                            adb connect &lt;phone-ip-address&gt;:5555
                          </div>
                        </li>
                        <li>Disconnect the USB cable. Launch Open Android DeX!</li>
                      </ol>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Troubleshooting */}
            {activeSection === "troubleshooting" && (
              <div className="flex flex-col gap-6">
                <Card className="p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.06] mb-6">
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                    <h2 className="text-lg font-bold text-[#F5F7FA]">
                      Troubleshooting &amp; Common Issues
                    </h2>
                  </div>

                  <div className="flex flex-col gap-5 text-xs text-[#929BAA] leading-relaxed">
                    <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
                      <h4 className="font-semibold text-[#F5F7FA] mb-1">
                        1. Device Shows &quot;unauthorized&quot; in ADB
                      </h4>
                      <p>
                        Disconnect and reconnect USB. Look at your phone display and accept the prompt <em>&quot;Allow USB debugging&quot;</em>. Check <em>&quot;Always allow from this computer&quot;</em>.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
                      <h4 className="font-semibold text-[#F5F7FA] mb-1">
                        2. Windows: ADB Device Not Detected
                      </h4>
                      <p>
                        Ensure you installed the OEM USB drivers (Google USB driver or manufacturer driver from Samsung/Xiaomi/Motorola). Verify in Windows Device Manager that your phone appears under &quot;Android Device&quot;.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#0D1018] border border-white/[0.06]">
                      <h4 className="font-semibold text-[#F5F7FA] mb-1">
                        3. Linux: Permission Denied on /dev/bus/usb
                      </h4>
                      <p>
                        Add your user to the <code>adbusers</code> group and install udev rules:
                        <code className="block mt-1 font-mono text-[#5B8CFF]">sudo usermod -aG plugdev $USER</code>
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Architecture */}
            {activeSection === "architecture" && (
              <div className="flex flex-col gap-6">
                <Card className="p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-6">
                    <div className="flex items-center gap-2.5">
                      <Code2 className="h-5 w-5 text-[#5B8CFF]" />
                      <h2 className="text-lg font-bold text-[#F5F7FA]">
                        System Architecture &amp; Data Flow
                      </h2>
                    </div>
                    <a
                      href="https://github.com/Bit-manipulators/open-android-dex/blob/main/docs/ARCHITECTURE.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#929BAA] hover:text-[#F5F7FA] flex items-center gap-1"
                    >
                      <span>Full Specs</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex flex-col gap-5 text-xs text-[#929BAA] leading-relaxed">
                    <p>
                      Open Android DeX uses a clean-room, decoupled architecture separating the video texture pipeline, IPC input mapping, and the desktop window compositor:
                    </p>

                    <ul className="list-disc list-inside space-y-2 pl-1">
                      <li>
                        <strong>Compositor Engine:</strong> Flutter desktop engine rendering multi-window canvases at 60 FPS using Direct3D on Windows 11 and OpenGL/Vulkan on Linux.
                      </li>
                      <li>
                        <strong>Video Streaming Pipeline:</strong> In-process scrcpy server protocol encoding H.264/H.265 video on the Android device and decoding via FFmpeg directly into shared GPU textures.
                      </li>
                      <li>
                        <strong>Virtual Display Controller:</strong> Dynamically creates secondary virtual displays for Android 10&ndash;16 so workstation windows do not duplicate phone screen constraints.
                      </li>
                      <li>
                        <strong>Input Forwarding Layer:</strong> Captures PC mouse clicks, drags, mouse wheel deltas, keyboard scancodes, and clipboard events, translating them into Android input events.
                      </li>
                    </ul>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default DocumentationView;
