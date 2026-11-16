import React from "react";

export type BadgeVariant = "accent" | "secondary" | "success" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  dotPulse?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function Badge({
  children,
  variant = "accent",
  size = "md",
  dot = false,
  dotPulse = false,
  icon,
  className = "",
  ...props
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center font-medium rounded-full transition-colors select-none";

  const variantClasses: Record<BadgeVariant, string> = {
    accent:
      "bg-[#5B8CFF]/10 text-[#5B8CFF] border border-[#5B8CFF]/20 shadow-sm",
    secondary:
      "bg-white/[0.04] text-[#929BAA] border border-white/[0.08]",
    success:
      "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    outline:
      "bg-transparent text-[#929BAA] border border-white/[0.1]",
  };

  const sizeClasses: Record<BadgeSize, string> = {
    sm: "text-[11px] px-2.5 py-0.5 gap-1.5",
    md: "text-xs px-3 py-1 gap-1.5",
  };

  const dotColorClasses: Record<BadgeVariant, string> = {
    accent: "bg-[#5B8CFF]",
    secondary: "bg-[#929BAA]",
    success: "bg-emerald-400",
    outline: "bg-[#929BAA]",
  };

  return (
    <span
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          {dotPulse && (
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${dotColorClasses[variant]}`}
            />
          )}
          <span
            className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dotColorClasses[variant]}`}
          />
        </span>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}

export default Badge;
