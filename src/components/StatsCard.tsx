import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "primary" | "success" | "warning";
}

export const StatsCard = ({
  title,
  value,
  icon: Icon,
  trend,
  variant = "default",
}: StatsCardProps) => {
  const variantStyles = {
    default: "border-border",
    primary: "border-l-4 border-l-primary bg-primary/5",
    success: "border-l-4 border-l-success bg-success/5",
    warning: "border-l-4 border-l-warning bg-warning/5",
  };

  return (
    <Card className={cn("p-6", variantStyles[variant])}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
          {trend && (
            <p className="text-xs text-muted-foreground mt-1">{trend}</p>
          )}
        </div>
        <div className="p-3 bg-muted rounded-lg">
          <Icon className="h-6 w-6 text-foreground" />
        </div>
      </div>
    </Card>
  );
};
