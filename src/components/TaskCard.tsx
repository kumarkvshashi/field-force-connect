import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  title: string;
  location: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "in-progress" | "completed";
  time: string;
  onStatusChange?: () => void;
}

export const TaskCard = ({
  title,
  location,
  priority,
  status,
  time,
  onStatusChange,
}: TaskCardProps) => {
  const priorityColors = {
    high: "bg-destructive text-destructive-foreground",
    medium: "bg-warning text-warning-foreground",
    low: "bg-success text-success-foreground",
  };

  const statusIcons = {
    pending: <Circle className="h-5 w-5" />,
    "in-progress": <Clock className="h-5 w-5 text-warning" />,
    completed: <CheckCircle2 className="h-5 w-5 text-success" />,
  };

  return (
    <Card
      className={cn(
        "p-4 border-l-4 transition-all hover:shadow-md",
        status === "completed" && "opacity-70",
        priority === "high" && "border-l-destructive",
        priority === "medium" && "border-l-warning",
        priority === "low" && "border-l-success"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">{title}</h3>
            <Badge className={cn("text-xs", priorityColors[priority])}>
              {priority.toUpperCase()}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{location}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {time}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onStatusChange}
          className="shrink-0"
        >
          {statusIcons[status]}
        </Button>
      </div>
    </Card>
  );
};
