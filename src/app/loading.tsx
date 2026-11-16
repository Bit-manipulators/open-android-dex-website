import React from "react";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <div className="flex-1 flex items-center justify-center py-32">
      <Container size="narrow" className="flex flex-col items-center">
        <div className="relative flex h-10 w-10">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5B8CFF] opacity-30" />
          <span className="relative inline-flex rounded-full h-10 w-10 bg-[#0D1018] border border-white/[0.1] items-center justify-center text-[#5B8CFF]">
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </span>
        </div>
        <span className="mt-4 text-xs font-mono text-[#929BAA] animate-pulse">
          Loading Open Android DeX...
        </span>
      </Container>
    </div>
  );
}
