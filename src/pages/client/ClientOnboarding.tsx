import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  UserPlus,
  UserMinus,
  CheckCircle2,
  Circle,
  Calendar,
  FileText,
  Key,
  MessageSquare,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface OnboardingTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  dueDate?: string;
}

interface OnboardingProcess {
  id: string;
  talentName: string;
  role: string;
  startDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  progress: number;
  tasks: OnboardingTask[];
}

interface OffboardingProcess {
  id: string;
  talentName: string;
  role: string;
  lastDay: string;
  status: 'pending' | 'in_progress' | 'completed';
  progress: number;
  accessRevoked: boolean;
  invoiceGenerated: boolean;
  knowledgeTransferred: boolean;
  feedbackCollected: boolean;
}

const mockOnboarding: OnboardingProcess[] = [
  {
    id: '1',
    talentName: 'Emma Wilson',
    role: 'Frontend Developer',
    startDate: '2024-02-15',
    status: 'in_progress',
    progress: 60,
    tasks: [
      { id: '1', title: 'Send welcome email', description: 'Initial welcome and overview', completed: true },
      { id: '2', title: 'Provide system access', description: 'Grant necessary permissions', completed: true },
      { id: '3', title: 'Schedule kickoff meeting', description: 'Initial project discussion', completed: true },
      { id: '4', title: 'Share project documentation', description: 'Provide all relevant docs', completed: false },
      { id: '5', title: 'Set up communication channels', description: 'Add to Slack, email groups', completed: false },
    ],
  },
  {
    id: '2',
    talentName: 'Michael Brown',
    role: 'DevOps Engineer',
    startDate: '2024-03-01',
    status: 'pending',
    progress: 0,
    tasks: [
      { id: '1', title: 'Send welcome email', description: 'Initial welcome and overview', completed: false },
      { id: '2', title: 'Provide system access', description: 'Grant necessary permissions', completed: false },
      { id: '3', title: 'Schedule kickoff meeting', description: 'Initial project discussion', completed: false },
      { id: '4', title: 'Share project documentation', description: 'Provide all relevant docs', completed: false },
      { id: '5', title: 'Set up communication channels', description: 'Add to Slack, email groups', completed: false },
    ],
  },
];

const mockOffboarding: OffboardingProcess[] = [
  {
    id: '1',
    talentName: 'Sophie Laurent',
    role: 'Product Manager',
    lastDay: '2024-02-20',
    status: 'in_progress',
    progress: 75,
    accessRevoked: true,
    invoiceGenerated: true,
    knowledgeTransferred: true,
    feedbackCollected: false,
  },
];

const ClientOnboarding: React.FC = () => {
  const [selectedOnboarding, setSelectedOnboarding] = useState<OnboardingProcess | null>(null);
  const [isOnboardingDetailOpen, setIsOnboardingDetailOpen] = useState(false);
  const [isNewOnboardingOpen, setIsNewOnboardingOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      case 'in_progress':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Onboarding & Offboarding</h1>
        <p className="text-muted-foreground">Manage talent onboarding and offboarding processes</p>
      </div>

      <Tabs defaultValue="onboarding" className="space-y-4">
        <TabsList>
          <TabsTrigger value="onboarding">
            <UserPlus className="mr-2 h-4 w-4" />
            Onboarding
          </TabsTrigger>
          <TabsTrigger value="offboarding">
            <UserMinus className="mr-2 h-4 w-4" />
            Offboarding
          </TabsTrigger>
        </TabsList>

        {/* Onboarding Tab */}
        <TabsContent value="onboarding" className="space-y-4">
          <div className="flex justify-between">
            <div className="grid gap-4 md:grid-cols-3 flex-1 mr-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Onboarding</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {mockOnboarding.filter((o) => o.status === 'in_progress').length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {mockOnboarding.filter((o) => o.status === 'pending').length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {mockOnboarding.filter((o) => o.status === 'completed').length}
                  </div>
                </CardContent>
              </Card>
            </div>
            <Dialog open={isNewOnboardingOpen} onOpenChange={setIsNewOnboardingOpen}>
              <DialogTrigger asChild>
                <Button>
                  <UserPlus className="mr-2 h-4 w-4" />
                  New Onboarding
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Start New Onboarding</DialogTitle>
                  <DialogDescription>Initialize onboarding for a new talent</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="talent">Talent</Label>
                    <Select>
                      <SelectTrigger id="talent">
                        <SelectValue placeholder="Select talent" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="talent1">Emma Wilson</SelectItem>
                        <SelectItem value="talent2">Michael Brown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project">Project</Label>
                    <Select>
                      <SelectTrigger id="project">
                        <SelectValue placeholder="Select project" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="proj1">E-Commerce Platform</SelectItem>
                        <SelectItem value="proj2">Analytics Dashboard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input id="startDate" type="date" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsNewOnboardingOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsNewOnboardingOpen(false)}>Start Onboarding</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {mockOnboarding.map((onboarding) => (
              <Card
                key={onboarding.id}
                className="cursor-pointer transition-all hover:shadow-md"
                onClick={() => {
                  setSelectedOnboarding(onboarding);
                  setIsOnboardingDetailOpen(true);
                }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{onboarding.talentName}</CardTitle>
                      <CardDescription>{onboarding.role}</CardDescription>
                    </div>
                    <Badge className={cn('text-xs', getStatusColor(onboarding.status))}>
                      {onboarding.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Start Date: {onboarding.startDate}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{onboarding.progress}%</span>
                    </div>
                    <Progress value={onboarding.progress} />
                    <p className="text-xs text-muted-foreground">
                      {onboarding.tasks.filter((t) => t.completed).length} of {onboarding.tasks.length} tasks completed
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Offboarding Tab */}
        <TabsContent value="offboarding" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Offboarding</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {mockOffboarding.filter((o) => o.status === 'in_progress').length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {mockOffboarding.filter((o) => o.status === 'pending').length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {mockOffboarding.filter((o) => o.status === 'completed').length}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {mockOffboarding.map((offboarding) => (
              <Card key={offboarding.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{offboarding.talentName}</CardTitle>
                      <CardDescription>{offboarding.role}</CardDescription>
                    </div>
                    <Badge className={cn('text-xs', getStatusColor(offboarding.status))}>
                      {offboarding.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Last Day: {offboarding.lastDay}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{offboarding.progress}%</span>
                    </div>
                    <Progress value={offboarding.progress} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {offboarding.accessRevoked ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="text-sm">Access Revoked</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {offboarding.invoiceGenerated ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="text-sm">Final Invoice Generated</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {offboarding.knowledgeTransferred ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="text-sm">Knowledge Handover</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {offboarding.feedbackCollected ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="text-sm">Feedback Survey</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Onboarding Detail Dialog */}
      <Dialog open={isOnboardingDetailOpen} onOpenChange={setIsOnboardingDetailOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedOnboarding?.talentName} - Onboarding</DialogTitle>
            <DialogDescription>
              {selectedOnboarding?.role} • Start Date: {selectedOnboarding?.startDate}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Onboarding Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedOnboarding?.tasks.map((task) => (
                    <div key={task.id} className="flex items-start gap-3 rounded-lg border p-3">
                      <Checkbox checked={task.completed} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold">{task.title}</h4>
                          {task.completed && (
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{task.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <div className="grid gap-4 md:grid-cols-3">
              <Button variant="outline">
                <Key className="mr-2 h-4 w-4" />
                Manage Access
              </Button>
              <Button variant="outline">
                <MessageSquare className="mr-2 h-4 w-4" />
                Send Message
              </Button>
              <Button variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                View Documents
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOnboardingDetailOpen(false)}>
              Close
            </Button>
            <Button>Mark Complete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ClientOnboarding;
