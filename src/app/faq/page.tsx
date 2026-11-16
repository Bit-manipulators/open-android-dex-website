import { Metadata } from "next";
import { FAQView } from "./FAQView";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Comprehensive FAQ and troubleshooting knowledge base for Open Android DeX on Windows 11 and Linux hosts.",
};

export default function FAQPage() {
  return <FAQView />;
}
