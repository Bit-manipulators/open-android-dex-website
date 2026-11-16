import React from "react";
import { Container } from "./Container";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerSize?: "default" | "small" | "narrow" | "fluid";
  spacing?: "sm" | "md" | "lg" | "none";
  contained?: boolean;
}

export function Section({
  id,
  children,
  className = "",
  containerSize = "default",
  spacing = "md",
  contained = true,
  ...props
}: SectionProps) {
  const spacingClasses = {
    none: "",
    sm: "py-10 sm:py-14",
    md: "py-16 sm:py-24",
    lg: "py-24 sm:py-32",
  };

  const content = contained ? (
    <Container size={containerSize}>{children}</Container>
  ) : (
    children
  );

  return (
    <section
      id={id}
      className={`relative w-full ${spacingClasses[spacing]} ${className}`}
      {...props}
    >
      {content}
    </section>
  );
}

export default Section;
