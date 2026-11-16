"use client";

import React, { useEffect } from "react";
import { RotateCcw, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled runtime error:", error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center py-24 sm:py-32">
      <Container size="narrow" className="text-center">
        <div className="flex flex-col items-center">
          <Badge variant="secondary" size="sm" className="mb-4 text-rose-400 border-rose-500/20">
            Runtime Error
          </Badge>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F5F7FA]">
            Something went wrong
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#929BAA] max-w-md leading-relaxed">
            An unexpected error occurred while rendering this page. You can attempt to reload the component or return to the homepage.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              onClick={() => reset()}
              variant="primary"
              size="md"
              leftIcon={<RotateCcw className="h-4 w-4" />}
            >
              Try Again
            </Button>
            <Button href="/" variant="secondary" size="md" leftIcon={<Home className="h-4 w-4" />}>
              Return Home
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
