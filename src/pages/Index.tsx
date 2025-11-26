import { useState } from "react";
import { TaskCard } from "@/components/TaskCard";
import { StatsCard } from "@/components/StatsCard";
import { TimeLogger } from "@/components/TimeLogger";
import { Button } from "@/components/ui/button";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertTriangle,
  HardHat,
  Plus,
} from "lucide-react";

type TaskStatus = "pending" | "in-progress" | "completed";

interface Task {
  id: number;
  title: string;
  location: string;
  priority: "high" | "medium" | "low";
  status: TaskStatus;
  time: string;
}

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Road Paving - Main Street",
      location: "Main St & 5th Ave",
      priority: "high",
      status: "in-progress",
      time: "08:00 - 16:00",
    },
    {
      id: 2,
      title: "Safety Inspection - Bridge A12",
      location: "Highway 101",
      priority: "high",
      status: "pending",
      time: "10:00 - 12:00",
    },
    {
      id: 3,
      title: "Equipment Maintenance",
      location: "Depot Yard",
      priority: "medium",
      status: "pending",
      time: "14:00 - 15:30",
    },
    {
      id: 4,
      title: "Concrete Pouring - Building Site",
      location: "Downtown District",
      priority: "high",
      status: "completed",
      time: "06:00 - 11:00",
    },
  ]);

  const handleStatusChange = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          const statusFlow: { [key in TaskStatus]: TaskStatus } = {
            pending: "in-progress",
            "in-progress": "completed",
            completed: "pending",
          };
          return { ...task, status: statusFlow[task.status] };
        }
        return task;
      })
    );
  };

  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "pending").length;
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress").length;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <HardHat className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Civil Work Tracker</h1>
                <p className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
            <Button size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              New Task
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard
            title="Total Tasks"
            value={tasks.length}
            icon={ClipboardList}
            variant="default"
          />
          <StatsCard
            title="In Progress"
            value={inProgressTasks}
            icon={Clock}
            variant="warning"
            trend="Active now"
          />
          <StatsCard
            title="Completed"
            value={completedTasks}
            icon={CheckCircle2}
            variant="success"
            trend="Today"
          />
          <StatsCard
            title="Pending"
            value={pendingTasks}
            icon={AlertTriangle}
            variant="primary"
            trend="Upcoming"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Today's Tasks</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  All
                </Button>
                <Button variant="outline" size="sm">
                  Pending
                </Button>
                <Button variant="outline" size="sm">
                  Completed
                </Button>
              </div>
            </div>
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                {...task}
                onStatusChange={() => handleStatusChange(task.id)}
              />
            ))}
          </div>

          <div className="space-y-6">
            <TimeLogger />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
