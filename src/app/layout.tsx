import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MainLayout } from "@/components/layout/MainLayout";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://open-android-dex.vercel.app";

export const viewport: Viewport = {
  themeColor: "#08090D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Open Android DeX | Desktop Experience for Android",
    template: "%s | Open Android DeX",
  },
  description:
    "Open Android DeX transforms your Android smartphone or tablet into a multi-window desktop computing workstation on Windows 11 and Linux with hardware-accelerated 60 FPS streaming, keyboard & mouse mapping, and zero root required.",
  keywords: [
    "Open Android DeX",
    "Android Desktop Mode",
    "Samsung DeX Alternative",
    "Linux Android DeX",
    "Windows 11 Android DeX",
    "Android Workstation",
    "scrcpy desktop",
    "Multi-window Android",
    "Open Source DeX",
  ],
  authors: [{ name: "Bit Manipulators", url: "https://github.com/Bit-manipulators/open-android-dex" }],
  creator: "Bit Manipulators",
  publisher: "Bit Manipulators",
  applicationName: "Open Android DeX",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/app_icon.png",
    apple: "/app_icon.png",
  },
  openGraph: {
    title: "Open Android DeX | Desktop Experience for Android",
    description:
      "Transform your Android device into a complete desktop computing environment on Windows 11 and Linux. Free software under GNU GPL-3.0.",
    url: siteUrl,
    siteName: "Open Android DeX",
    images: [
      {
        url: "/screenshots/open_android_dex_screenshort.png",
        width: 1920,
        height: 1080,
        alt: "Open Android DeX Multi-Window Desktop Workspace",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Android DeX | Desktop Experience for Android",
    description:
      "Multi-window desktop mode for Android on Windows 11 and Linux. Free, open-source, and privacy-first.",
    images: ["/screenshots/open_android_dex_screenshort.png"],
    creator: "@BitManipulators",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#08090D] text-[#F5F7FA] antialiased">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
