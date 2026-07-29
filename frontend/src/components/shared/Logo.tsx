"use client";

import Link from "next/link";
import { Scale } from "lucide-react";

interface LogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const iconSizes = {
    sm: 18,
    md: 22,
    lg: 28,
  };

  const colorClass = variant === "light" ? "text-white" : "text-navy-900";
  const goldClass = "text-gold-500";

  return (
    <Link href="/" className={`flex items-center gap-2 group ${colorClass}`}>
      <div className={`relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-gold group-hover:shadow-lg transition-shadow duration-300`}>
        <Scale size={iconSizes[size]} className="text-navy-900" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${sizeClasses[size]} font-heading font-bold tracking-tight`}>
          Qanoun<span className={goldClass}>.ma</span>
        </span>
        <span className="text-[10px] font-arabic opacity-60 tracking-wider">قانون.ما</span>
      </div>
    </Link>
  );
}
