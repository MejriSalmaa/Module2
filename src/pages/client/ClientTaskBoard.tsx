import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Clock,
  AlertCircle,
  CheckCircle2,
  Circle,
  MessageSquare,
  Paperclip,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface KanbanTask {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  project: string;
  assignee: string;
  dueDate: string;
  comments: number;
  attachments: number;
}

const mockTasks: KanbanTask[] = [
  {
    id: '1',
    title: 'Complete API Integration',
    description: 'Integrate payment gateway API with checkout flow',
    status: 'in_progress',
    priority: 'high',
    project: 'E-Commerce Platform',
    assignee: 'Alex Johnson',
    dueDate: 'Feb 8',
    comments: 3,
    attachments: 2,
  },
  {
    id: '2',
    title: 'Design Review',
    description: 'Review UI mockups for dashboard redesign',
    status: 'review',
    priority: 'medium',
    project: 'Analytics Dashboard',
    assignee: 'Maria Garcia',
    dueDate: 'Feb 10',
    comments: 5,
    attachments: 8,
  },
  {
    id: '3',
    title: 'Write Unit Tests',
    description: 'Add comprehensive tests for auth module',
    status: 'todo',
    priority: 'medium',
    project: 'E-Commerce Platform',
    assignee: 'Alex Johnson',
    dueDate: 'Feb 12',
    comments: 1,
    attachments: 0,
  },
  {
    id: '4',
    title: 'Bug Fix: Login Issue',
    description: 'Fix SSO redirect issue for enterprise users',
    status: 'done',
    priority: 'high',
    project: 'Client Portal',
    assignee: 'David Chen',
    dueDate: 'Feb 5',
    comments: 4,
    attachments: 1,
  },
  {
    id: '5',
    title: 'Database Optimization',
    description: 'Optimize queries for user dashboard',
    status: 'todo',
    priority: 'low',
    project: 'Analytics Dashboard',
    assignee: 'David Chen',
    dueDate: 'Feb 15',
    comments: 0,
    attachments: 0,
  },
  {
    id: '6',
    title: 'Mobile Responsiveness',
    description: 'Ensure all pages work on mobile devices',
    status: 'in_progress',
    priority: 'high',
    project: 'E-Commerce Platform',
    assignee: 'Alex Johnson',
    dueDate: 'Feb 9',
    comments: 2,
    attachments: 3,
  },
];

const columns = [
  { id: 'todo', title: 'To Do', icon: Circle, color: 'text-muted-foreground' },
  { id: 'in_progress', title: 'In Progress', icon: Clock, color: 'text-blue-500' },
  { id: 'review', title: 'Review', icon: AlertCircle, color: 'text-warning' },
  { id: 'done', title: 'Done', icon: CheckCircle2, color: 'text-success' },
];

const ClientTaskBoard: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<KanbanTask | null>(null);
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState('all');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'low':
        return 'bg-muted text-muted-foreground border-muted';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const filteredTasks = selectedProject === 'all' 
    ? mockTasks 
    : mockTasks.filter(task => task.project === selectedProject);

  const getTasksByStatus = (status: string) => {
    return filteredTasks.filter((task) => task.status === status);
  };

  const handleTaskClick = (task: KanbanTask) => {
    setSelectedTask(task);
    setIsTaskDetailOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Task Board</h1>
          <p className="text-muted-foreground">View project tasks and progress (Read-Only)</p>
        </div>
        <Select value={selectedProject} onValueChange={setSelectedProject}>
          <SelectTrigger className="w-[250px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            <SelectItem value="E-Commerce Platform">E-Commerce Platform</SelectItem>
            <SelectItem value="Analytics Dashboard">Analytics Dashboard</SelectItem>
            <SelectItem value="Client Portal">Client Portal</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {columns.map((column) => {
          const tasks = getTasksByStatus(column.id);
          return (
            <Card key={column.id}>
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{column.title}</p>
                  <p className="text-2xl font-bold">{tasks.length}</p>
                </div>
                <column.icon className={cn('h-8 w-8', column.color)} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Kanban Board */}
      <div className="grid gap-4 md:grid-cols-4">
        {columns.map((column) => {
          const tasks = getTasksByStatus(column.id);
          return (
            <div key={column.id} className="space-y-4">
              <div className="flex items-center gap-2">
                <column.icon className={cn('h-5 w-5', column.color)} />
                <h3 className="font-semibold">{column.title}</h3>
                <Badge variant="outline">{tasks.length}</Badge>
              </div>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <Card
                    key={task.id}
                    className="cursor-pointer transition-all hover:shadow-md"
                    onClick={() => handleTaskClick(task)}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold leading-tight">{task.title}</h4>
                          <Badge className={cn('text-xs', getPriorityColor(task.priority))}>
                            {task.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {task.description}
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {task.dueDate}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {task.project}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between border-t pt-2">
                          <div className="flex gap-3 text-xs text-muted-foreground">
                            {task.comments > 0 && (
                              <span className="flex items-center gap-1">
                                <MessageSquare className="h-3 w-3" />
                                {task.comments}
                              </span>
                            )}
                            {task.attachments > 0 && (
                              <span className="flex items-center gap-1">
                                <Paperclip className="h-3 w-3" />
                                {task.attachments}
                              </span>
                            )}
                          </div>
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {task.assignee.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Detail Dialog (Read-Only) */}
      <Dialog open={isTaskDetailOpen} onOpenChange={setIsTaskDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-muted-foreground" />
              {selectedTask?.title}
              <Badge className={cn('text-xs', getPriorityColor(selectedTask?.priority || 'low'))}>
                {selectedTask?.priority}
              </Badge>
            </DialogTitle>
            <DialogDescription>{selectedTask?.project}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
              <strong>Note:</strong> This is a read-only view. To request changes or provide feedback, 
              contact the assigned talent or use the messaging feature.
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <Badge className="mt-1">
                  {selectedTask?.status.replace('_', ' ')}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Assigned To</p>
                <div className="mt-1 flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs">
                      {selectedTask?.assignee.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{selectedTask?.assignee}</span>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Description</p>
              <p className="mt-1 rounded-lg border p-3 text-sm">{selectedTask?.description}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Due Date</p>
              <p className="mt-1 text-sm flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {selectedTask?.dueDate}
              </p>
            </div>
            {selectedTask && selectedTask.attachments > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Attachments</p>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex items-center gap-2">
                      <Paperclip className="h-4 w-4" />
                      <span className="text-sm">payment-integration-spec.pdf</span>
                    </div>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                </div>
              </div>
            )}
            {selectedTask && selectedTask.comments > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Recent Comments</p>
                <div className="mt-2 space-y-3 rounded-lg border p-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">AJ</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-semibold">{selectedTask.assignee}</span>
                      <span className="text-xs text-muted-foreground">2 hours ago</span>
                    </div>
                    <p className="text-sm">
                      I've completed the basic integration. Working on error handling now.
                    </p>
                  </div>
                </div>
              </div>
            )}
            <div className="flex gap-2">
              <Button className="flex-1">
                <MessageSquare className="mr-2 h-4 w-4" />
                Send Message to Talent
              </Button>
              <Button variant="outline" className="flex-1">
                View Full Project
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ClientTaskBoard;
