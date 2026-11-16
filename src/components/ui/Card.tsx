import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  bordered?: boolean;
  className?: string;
}

export function Card({
  children,
  interactive = false,
  bordered = true,
  className = "",
  ...props
}: CardProps) {
  const baseClasses =
    "relative rounded-xl bg-[#111621] text-[#F5F7FA] overflow-hidden transition-all duration-200 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/[0.12] before:to-transparent";
  const borderClasses = bordered
    ? "border border-white/[0.07] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)]"
    : "";
  const interactiveClasses = interactive
    ? "hover:border-white/[0.16] hover:bg-[#141B28] hover:shadow-[0_8px_32px_-6px_rgba(0,0,0,0.7)] cursor-pointer"
    : "";

  return (
    <div
      className={`${baseClasses} ${borderClasses} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 pb-3 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className = "",
  as: Component = "h3",
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & { as?: "h2" | "h3" | "h4" }) {
  return (
    <Component
      className={`text-base font-semibold tracking-tight text-[#F5F7FA] ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardDescription({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`mt-1.5 text-xs text-[#929BAA] leading-relaxed ${className}`} {...props}>
      {children}
    </p>
  );
}

export function CardContent({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-6 pt-0 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`p-6 pt-3 border-t border-white/[0.06] flex items-center ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
