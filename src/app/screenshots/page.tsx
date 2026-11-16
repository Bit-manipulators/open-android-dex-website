import { Metadata } from "next";
import { ScreenshotsGallery } from "./ScreenshotsGallery";

export const metadata: Metadata = {
  title: "Screenshots & Demo",
  description:
    "Explore actual screenshots and video captures of Open Android DeX multi-window desktop workstation in action on Linux and Windows 11.",
};

export default function ScreenshotsPage() {
  return <ScreenshotsGallery />;
}
