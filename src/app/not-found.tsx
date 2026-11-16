import React from "react";
import { Home, Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center py-24 sm:py-32">
      <Container size="narrow" className="text-center">
        <div className="flex flex-col items-center">
          <Badge variant="accent" size="sm" className="mb-4">
            Error 404
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Page Not Found
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#929BAA] max-w-md leading-relaxed">
            The page you are looking for doesn&apos;t exist or has been moved. Use the navigation links below to return to the workstation experience.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/" variant="primary" size="md" leftIcon={<Home className="h-4 w-4" />}>
              Return Home
            </Button>
            <Button
              href="/downloads"
              variant="secondary"
              size="md"
              leftIcon={<Download className="h-4 w-4" />}
            >
              Downloads
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
