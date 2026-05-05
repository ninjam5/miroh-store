import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full glass px-3 py-1 text-xs font-medium text-white/80",
        className
      )}
    >
      {children}
    </span>
  );
}
