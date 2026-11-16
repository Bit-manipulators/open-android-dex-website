import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5B8CFF] focus-visible:ring-offset-1 focus-visible:ring-offset-[#08090D] disabled:opacity-40 disabled:pointer-events-none select-none active:scale-[0.99]";

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      "bg-[#5B8CFF] text-white hover:bg-[#4C7AF0] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.32),0_1px_3px_0_rgba(0,0,0,0.5)] border border-[#5B8CFF]/50",
    secondary:
      "bg-[#0D1018] text-[#F5F7FA] hover:bg-[#141926] hover:border-white/[0.16] border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_1px_2px_0_rgba(0,0,0,0.3)]",
    outline:
      "bg-transparent text-[#929BAA] hover:text-[#F5F7FA] hover:bg-white/[0.04] border border-white/[0.1] hover:border-white/[0.2]",
    ghost:
      "bg-transparent text-[#929BAA] hover:text-[#F5F7FA] hover:bg-white/[0.04]",
  };

  const sizeClasses: Record<ButtonSize, string> = {
    sm: "text-xs px-3 py-1.5 gap-1.5 rounded-lg",
    md: "text-sm px-4 py-2 gap-2 rounded-lg",
    lg: "text-sm px-5 py-2.5 gap-2.5 rounded-xl",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </Link>
    );
  }

  return (
    <button
      type={props.type || "button"}
      disabled={disabled}
      className={combinedClasses}
      {...props}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}

export default Button;
