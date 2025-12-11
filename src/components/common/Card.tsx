// src/components/common/Card.tsx
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card = ({ children, className, hover = true }: CardProps) => {
  return (
    <div className={cn(
      "rounded-2xl bg-gray-900/50 backdrop-blur-xl border border-gray-800",
      "transition-all duration-300",
      hover && "hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10",
      className
    )}>
      {children}
    </div>
  );
};