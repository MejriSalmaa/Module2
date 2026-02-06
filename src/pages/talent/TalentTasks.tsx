import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Plus,
  Paperclip,
  MessageSquare,
  Clock,
  AlertCircle,
  CheckCircle2,
  Circle,
  Upload,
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
    assignee: 'You',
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
    assignee: 'You',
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
    assignee: 'You',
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
    assignee: 'You',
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
    assignee: 'You',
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
    assignee: 'You',
    dueDate: 'Feb 9',
    comments: 2,
    attachments: 3,
  },
];

const columns = [
  { id: 'todo', title: 'To Do', icon: Circle },
  { id: 'in_progress', title: 'In Progress', icon: Clock },
  { id: 'review', title: 'Review', icon: AlertCircle },
  { id: 'done', title: 'Done', icon: CheckCircle2 },
];

const TalentTasks: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<KanbanTask | null>(null);
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);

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

  const getTasksByStatus = (status: string) => {
    return mockTasks.filter((task) => task.status === status);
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
          <h1 className="text-2xl font-bold">Task & Delivery Management</h1>
          <p className="text-muted-foreground">Manage your tasks and deliverables</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              <SelectItem value="ecommerce">E-Commerce Platform</SelectItem>
              <SelectItem value="analytics">Analytics Dashboard</SelectItem>
              <SelectItem value="portal">Client Portal</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {columns.map((column) => {
          const tasks = getTasksByStatus(column.id);
          return (
            <Card key={column.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{column.title}</CardTitle>
                <column.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{tasks.length}</div>
                <p className="text-xs text-muted-foreground">
                  {tasks.filter((t) => t.priority === 'high').length} high priority
                </p>
              </CardContent>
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
                <column.icon className="h-5 w-5" />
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
                            <AvatarFallback className="text-xs">AJ</AvatarFallback>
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

      {/* Task Detail Dialog */}
      <Dialog open={isTaskDetailOpen} onOpenChange={setIsTaskDetailOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedTask?.title}
              <Badge className={cn('text-xs', getPriorityColor(selectedTask?.priority || 'low'))}>
                {selectedTask?.priority}
              </Badge>
            </DialogTitle>
            <DialogDescription>{selectedTask?.project}</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Task Status */}
            <div className="space-y-2">
              <Label>Status</Label>
              <Select defaultValue={selectedTask?.status}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todo">To Do</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="review">Review</SelectItem>
                  <SelectItem value="done">Done</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label>Description</Label>
              <p className="rounded-lg border p-3 text-sm">{selectedTask?.description}</p>
            </div>

            {/* Attachments */}
            <div className="space-y-2">
              <Label>Deliverables & Attachments</Label>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-2">
                    <Paperclip className="h-4 w-4" />
                    <span className="text-sm">payment-integration-spec.pdf</span>
                  </div>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-2">
                    <Paperclip className="h-4 w-4" />
                    <span className="text-sm">api-implementation.zip</span>
                  </div>
                  <Button variant="outline" size="sm">
                    Download
                  </Button>
                </div>
                <Button variant="outline" className="w-full">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Deliverable
                </Button>
              </div>
            </div>

            {/* Comments */}
            <div className="space-y-2">
              <Label>Comments & Feedback</Label>
              <div className="space-y-3 rounded-lg border p-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">SM</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold">Sarah M.</span>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                  <p className="text-sm">
                    Great progress! Please make sure to include error handling for failed transactions.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">AJ</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold">You</span>
                    <span className="text-xs text-muted-foreground">1 hour ago</span>
                  </div>
                  <p className="text-sm">
                    Will do! I've added comprehensive error handling and logging.
                  </p>
                </div>
              </div>
              <Textarea placeholder="Add a comment or request clarification..." />
              <Button size="sm">Post Comment</Button>
            </div>

            {/* Due Date */}
            <div className="space-y-2">
              <Label>Due Date</Label>
              <Input type="date" defaultValue="2024-02-08" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTaskDetailOpen(false)}>
              Close
            </Button>
            <Button>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TalentTasks;
