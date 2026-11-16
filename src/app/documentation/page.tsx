import { Metadata } from "next";
import { DocumentationView } from "./DocumentationView";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Comprehensive setup guides, driver configuration, wireless ADB instructions, and troubleshooting for Open Android DeX on Windows 11 and Linux.",
};

export default function DocumentationPage() {
  return <DocumentationView />;
}
