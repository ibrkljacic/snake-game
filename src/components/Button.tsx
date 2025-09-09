import type React from "react";
import { cn } from "../utils/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) => {
  const variantClasses = {
    primary:
      "border-green-400/20 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600",
    secondary:
      "border-slate-500/20 bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800",
    success:
      "border-emerald-400/20 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600",
    danger:
      "border-red-400/20 bg-gradient-to-br from-red-500 via-pink-500 to-red-600",
  };

  const sizeClasses = {
    sm: "px-6 py-3 text-sm",
    md: "px-12 py-6 text-xl",
    lg: "px-16 py-8 text-2xl",
  };

  return (
    <button
      className={cn(
        cn(
          "inline-flex cursor-pointer items-center justify-center rounded-3xl border font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95",
          props.disabled && "pointer-events-none cursor-not-allowed opacity-40",
          className
        ),
        variantClasses[variant],
        sizeClasses[size]
      )}
      {...props}
    >
      <span className="flex items-center gap-3">{children}</span>
    </button>
  );
};

export default Button;
