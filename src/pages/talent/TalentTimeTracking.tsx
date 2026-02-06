import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Clock,
  Play,
  Pause,
  Square,
  Plus,
  DollarSign,
  Calendar,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface TimeEntry {
  id: string;
  project: string;
  task: string;
  hours: number;
  date: string;
  description: string;
  billable: boolean;
}

const mockTimeEntries: TimeEntry[] = [
  {
    id: '1',
    project: 'E-Commerce Platform',
    task: 'API Integration',
    hours: 4.5,
    date: '2024-02-06',
    description: 'Payment gateway integration',
    billable: true,
  },
  {
    id: '2',
    project: 'Analytics Dashboard',
    task: 'UI Development',
    hours: 6.0,
    date: '2024-02-06',
    description: 'Dashboard components',
    billable: true,
  },
  {
    id: '3',
    project: 'Client Portal',
    task: 'Bug Fixes',
    hours: 2.5,
    date: '2024-02-05',
    description: 'Login issue fix',
    billable: true,
  },
];

const weeklyData = [
  { day: 'Mon', hours: 8.0 },
  { day: 'Tue', hours: 7.5 },
  { day: 'Wed', hours: 6.0 },
  { day: 'Thu', hours: 8.5 },
  { day: 'Fri', hours: 6.5 },
  { day: 'Sat', hours: 0 },
  { day: 'Sun', hours: 0 },
];

const projectDistribution = [
  { name: 'E-Commerce Platform', hours: 18.5, value: 40 },
  { name: 'Analytics Dashboard', hours: 15.0, value: 33 },
  { name: 'Client Portal', hours: 12.5, value: 27 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981'];

const mockInvoices = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    client: 'TechCorp Inc.',
    amount: 4500,
    hours: 45,
    status: 'paid',
    issueDate: '2024-01-15',
    paidDate: '2024-01-28',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    client: 'StartUp Labs',
    amount: 3200,
    hours: 32,
    status: 'pending',
    issueDate: '2024-02-01',
    dueDate: '2024-02-15',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    client: 'Global Solutions',
    amount: 2800,
    hours: 28,
    status: 'pending',
    issueDate: '2024-02-05',
    dueDate: '2024-02-20',
  },
];

const TalentTimeTracking: React.FC = () => {
  const [isTracking, setIsTracking] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isManualEntryOpen, setIsManualEntryOpen] = useState(false);

  const totalWeekHours = weeklyData.reduce((sum, day) => sum + day.hours, 0);
  const totalBillableHours = mockTimeEntries.reduce((sum, entry) => sum + entry.hours, 0);
  const pendingInvoiceAmount = mockInvoices
    .filter((inv) => inv.status === 'pending')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Time Tracking & Invoicing</h1>
        <p className="text-muted-foreground">Track your time and manage invoices</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalWeekHours}h</div>
            <p className="text-xs text-muted-foreground">+5.2h vs last week</p>
            <Progress value={(totalWeekHours / 40) * 100} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Billable Hours</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBillableHours}h</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Invoices</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${pendingInvoiceAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">2 invoices pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Rate</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$100/hr</div>
            <p className="text-xs text-muted-foreground">Across all projects</p>
          </CardContent>
        </Card>
      </div>

      {/* Timer & Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Time Tracker</CardTitle>
          <CardDescription>Track time for your current task</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-5xl font-mono font-bold tabular-nums">{formatTime(currentTime)}</div>
              <p className="mt-2 text-sm text-muted-foreground">
                {isTracking ? 'Tracking: API Integration' : 'Not tracking'}
              </p>
            </div>
          </div>
          <div className="flex justify-center gap-2">
            {!isTracking ? (
              <Button size="lg" onClick={() => setIsTracking(true)}>
                <Play className="mr-2 h-5 w-5" />
                Start Timer
              </Button>
            ) : (
              <>
                <Button size="lg" variant="outline" onClick={() => setIsTracking(false)}>
                  <Pause className="mr-2 h-5 w-5" />
                  Pause
                </Button>
                <Button size="lg" variant="destructive" onClick={() => {
                  setIsTracking(false);
                  setCurrentTime(0);
                }}>
                  <Square className="mr-2 h-5 w-5" />
                  Stop & Save
                </Button>
              </>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Project</Label>
              <Select defaultValue="ecommerce">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ecommerce">E-Commerce Platform</SelectItem>
                  <SelectItem value="analytics">Analytics Dashboard</SelectItem>
                  <SelectItem value="portal">Client Portal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Task</Label>
              <Select defaultValue="api">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="api">API Integration</SelectItem>
                  <SelectItem value="ui">UI Development</SelectItem>
                  <SelectItem value="bug">Bug Fixes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Dialog open={isManualEntryOpen} onOpenChange={setIsManualEntryOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full">
                <Plus className="mr-2 h-4 w-4" />
                Add Manual Entry
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Manual Time Entry</DialogTitle>
                <DialogDescription>Add a time entry for past work</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="project">Project</Label>
                  <Select>
                    <SelectTrigger id="project">
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ecommerce">E-Commerce Platform</SelectItem>
                      <SelectItem value="analytics">Analytics Dashboard</SelectItem>
                      <SelectItem value="portal">Client Portal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours">Hours</Label>
                  <Input id="hours" type="number" step="0.5" placeholder="4.5" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="What did you work on?" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsManualEntryOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsManualEntryOpen(false)}>Save Entry</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Tabs defaultValue="entries" className="space-y-4">
        <TabsList>
          <TabsTrigger value="entries">Time Entries</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>

        <TabsContent value="entries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Time Entries</CardTitle>
              <CardDescription>Your logged work hours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockTimeEntries.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{entry.project}</h4>
                        <Badge variant="outline">{entry.task}</Badge>
                        {entry.billable && (
                          <Badge className="bg-success/10 text-success">Billable</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{entry.description}</p>
                      <p className="text-xs text-muted-foreground">{entry.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{entry.hours}h</div>
                      <p className="text-sm text-muted-foreground">${entry.hours * 100}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Hours</CardTitle>
                <CardDescription>Hours logged per day this week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="hours" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Project Distribution</CardTitle>
                <CardDescription>Time allocation across projects</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={projectDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {projectDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Invoices</CardTitle>
              <CardDescription>Track your invoice status and payment history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockInvoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{invoice.invoiceNumber}</h4>
                        <Badge
                          className={cn(
                            invoice.status === 'paid'
                              ? 'bg-success/10 text-success'
                              : 'bg-warning/10 text-warning'
                          )}
                        >
                          {invoice.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{invoice.client}</p>
                      <p className="text-xs text-muted-foreground">
                        {invoice.hours} hours • Issued {invoice.issueDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">${invoice.amount.toLocaleString()}</div>
                      <p className="text-sm text-muted-foreground">
                        {invoice.status === 'paid' ? `Paid ${invoice.paidDate}` : `Due ${invoice.dueDate}`}
                      </p>
                      {invoice.status === 'pending' && (
                        <Button variant="outline" size="sm" className="mt-2">
                          View Details
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TalentTimeTracking;
