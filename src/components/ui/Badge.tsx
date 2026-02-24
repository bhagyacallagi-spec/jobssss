"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "accent" | "subtle";
  size?: "sm" | "md";
}

export default function Badge({
  children,
  variant = "default",
  size = "md",
}: BadgeProps) {
  const variants = {
    default: "bg-[#F7F6F3] text-[#111111] border-[#E5E4E0]",
    success: "bg-[#4A7C59]/10 text-[#4A7C59] border-[#4A7C59]/20",
    warning: "bg-[#B8860B]/10 text-[#B8860B] border-[#B8860B]/20",
    accent: "bg-[#8B0000]/10 text-[#8B0000] border-[#8B0000]/20",
    subtle: "bg-white text-[#6B6B6B] border-[#E5E4E0]",
  };

  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
  };

  return (
    <span
      className={`
        inline-flex items-center font-medium border rounded
        ${variants[variant]}
        ${sizes[size]}
      `}
    >
      {children}
    </span>
  );
}
