import React from 'react';
import { Task } from '@/types';
import { cn } from '@/lib/utils';
import { Circle, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  title?: string;
  className?: string;
}

const statusIcons = {
  todo: Circle,
  in_progress: Clock,
  review: AlertCircle,
  done: CheckCircle2,
};

const statusColors = {
  todo: 'text-muted-foreground',
  in_progress: 'text-info',
  review: 'text-warning',
  done: 'text-success',
};

const priorityColors = {
  low: 'bg-muted text-muted-foreground',
  medium: 'bg-warning/10 text-warning',
  high: 'bg-destructive/10 text-destructive',
};

export const TaskList: React.FC<TaskListProps> = ({ tasks, title, className }) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-dashboard-stat-border bg-dashboard-stat-bg shadow-card animate-fade-in',
        className
      )}
    >
      {title && (
        <div className="border-b border-border px-5 py-4">
          <h3 className="font-semibold">{title}</h3>
        </div>
      )}
      <div className="divide-y divide-border">
        {tasks.length === 0 ? (
          <div className="px-5 py-8 text-center text-muted-foreground">
            No tasks to display
          </div>
        ) : (
          tasks.map((task) => {
            const StatusIcon = statusIcons[task.status];
            return (
              <div
                key={task.id}
                className="flex items-center gap-4 px-5 py-4 hover:bg-muted/50 transition-colors"
              >
                <StatusIcon className={cn('h-5 w-5 flex-shrink-0', statusColors[task.status])} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{task.title}</p>
                  {task.project && (
                    <p className="text-sm text-muted-foreground truncate">{task.project}</p>
                  )}
                </div>
                <span
                  className={cn(
                    'flex-shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
                    priorityColors[task.priority]
                  )}
                >
                  {task.priority}
                </span>
                {task.dueDate && (
                  <span className="flex-shrink-0 text-sm text-muted-foreground">
                    {task.dueDate}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
