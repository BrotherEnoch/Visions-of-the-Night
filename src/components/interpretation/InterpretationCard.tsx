// src/components/interpretation/InterpretationCard.tsx
import { Card } from "@/components/common/Card";

interface InterpretationCardProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const InterpretationCard = ({ title, children, icon }: InterpretationCardProps) => {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-2xl font-bold text-white">{title}</h3>
      </div>
      <div className="prose prose-invert max-w-none">
        {children}
      </div>
    </Card>
  );
};