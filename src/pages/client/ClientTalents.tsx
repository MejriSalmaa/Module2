import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  MessageSquare,
  Calendar,
  DollarSign,
  Star,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Talent {
  id: string;
  name: string;
  role: string;
  email: string;
  availability: 'available' | 'partial' | 'unavailable';
  activeProjects: number;
  hoursThisMonth: number;
  performance: number;
  rating: number;
  hourlyRate: number;
  joinedDate: string;
}

const mockTalents: Talent[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Full Stack Developer',
    email: 'alex.j@talent.com',
    availability: 'available',
    activeProjects: 3,
    hoursThisMonth: 145,
    performance: 95,
    rating: 4.9,
    hourlyRate: 100,
    joinedDate: '2023-08-15',
  },
  {
    id: '2',
    name: 'Maria Garcia',
    role: 'UI/UX Designer',
    email: 'maria.g@talent.com',
    availability: 'partial',
    activeProjects: 2,
    hoursThisMonth: 98,
    performance: 92,
    rating: 4.8,
    hourlyRate: 85,
    joinedDate: '2023-10-01',
  },
  {
    id: '3',
    name: 'David Chen',
    role: 'Backend Developer',
    email: 'david.c@talent.com',
    availability: 'available',
    activeProjects: 2,
    hoursThisMonth: 132,
    performance: 88,
    rating: 4.7,
    hourlyRate: 95,
    joinedDate: '2023-09-20',
  },
  {
    id: '4',
    name: 'Sophie Laurent',
    role: 'Product Manager',
    email: 'sophie.l@talent.com',
    availability: 'unavailable',
    activeProjects: 1,
    hoursThisMonth: 0,
    performance: 90,
    rating: 4.9,
    hourlyRate: 110,
    joinedDate: '2023-07-10',
  },
];

const performanceData = [
  { month: 'Aug', performance: 88 },
  { month: 'Sep', performance: 90 },
  { month: 'Oct', performance: 87 },
  { month: 'Nov', performance: 92 },
  { month: 'Dec', performance: 89 },
  { month: 'Jan', performance: 91 },
];

const ClientTalents: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTalent, setSelectedTalent] = useState<Talent | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'bg-success/10 text-success border-success/20';
      case 'partial':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'unavailable':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const filteredTalents = mockTalents.filter((talent) =>
    talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    talent.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTalentClick = (talent: Talent) => {
    setSelectedTalent(talent);
    setIsDetailOpen(true);
  };

  const totalHours = mockTalents.reduce((sum, t) => sum + t.hoursThisMonth, 0);
  const avgPerformance = mockTalents.reduce((sum, t) => sum + t.performance, 0) / mockTalents.length;
  const activeTalents = mockTalents.filter((t) => t.availability !== 'unavailable').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Talent Management</h1>
          <p className="text-muted-foreground">View and manage your engaged talents</p>
        </div>
        <div className="relative w-[300px]">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search talents..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Talents</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeTalents}</div>
            <p className="text-xs text-muted-foreground">of {mockTalents.length} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours}h</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgPerformance.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">All talents</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockTalents.reduce((sum, t) => sum + t.hoursThisMonth * t.hourlyRate, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Based on logged hours</p>
          </CardContent>
        </Card>
      </div>

      {/* Talents Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTalents.map((talent) => (
          <Card
            key={talent.id}
            className="cursor-pointer transition-all hover:shadow-md"
            onClick={() => handleTalentClick(talent)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {talent.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{talent.name}</CardTitle>
                    <CardDescription>{talent.role}</CardDescription>
                  </div>
                </div>
                <Badge className={cn('text-xs', getAvailabilityColor(talent.availability))}>
                  {talent.availability}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Active Projects</span>
                <span className="font-semibold">{talent.activeProjects}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Hours This Month</span>
                <span className="font-semibold">{talent.hoursThisMonth}h</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Performance</span>
                  <span className="font-semibold">{talent.performance}%</span>
                </div>
                <Progress value={talent.performance} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{talent.rating}</span>
                </div>
                <span className="text-muted-foreground">${talent.hourlyRate}/hr</span>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <MessageSquare className="mr-2 h-3 w-3" />
                  Message
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Calendar className="mr-2 h-3 w-3" />
                  Schedule
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed View Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-xl">
                  {selectedTalent?.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <DialogTitle>{selectedTalent?.name}</DialogTitle>
                <DialogDescription>
                  {selectedTalent?.role} • Joined {selectedTalent?.joinedDate}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <Tabs defaultValue="overview" className="mt-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4 mt-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Availability</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge className={cn(getAvailabilityColor(selectedTalent?.availability || 'available'))}>
                      {selectedTalent?.availability}
                    </Badge>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Rating</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-2xl font-bold">{selectedTalent?.rating}</span>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Hourly Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${selectedTalent?.hourlyRate}/hr</div>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <span className="text-sm text-muted-foreground">Email:</span>
                    <p className="font-medium">{selectedTalent?.email}</p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Calendar className="mr-2 h-4 w-4" />
                      Schedule Meeting
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="projects" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Active Projects</CardTitle>
                  <CardDescription>Current project engagements</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Project</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Hours</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">E-Commerce Platform</TableCell>
                        <TableCell>Lead Developer</TableCell>
                        <TableCell>68h</TableCell>
                        <TableCell>
                          <Badge className="bg-success/10 text-success">On Track</Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Analytics Dashboard</TableCell>
                        <TableCell>Backend Developer</TableCell>
                        <TableCell>45h</TableCell>
                        <TableCell>
                          <Badge className="bg-success/10 text-success">On Track</Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Client Portal</TableCell>
                        <TableCell>Full Stack Developer</TableCell>
                        <TableCell>32h</TableCell>
                        <TableCell>
                          <Badge className="bg-warning/10 text-warning">Behind</Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="performance" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Trend</CardTitle>
                  <CardDescription>Last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="performance" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="payments" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>Recent invoices and payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Hours</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">INV-2024-001</TableCell>
                        <TableCell>Jan 15, 2024</TableCell>
                        <TableCell>45h</TableCell>
                        <TableCell>$4,500</TableCell>
                        <TableCell>
                          <Badge className="bg-success/10 text-success">Paid</Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">INV-2024-002</TableCell>
                        <TableCell>Feb 1, 2024</TableCell>
                        <TableCell>32h</TableCell>
                        <TableCell>$3,200</TableCell>
                        <TableCell>
                          <Badge className="bg-warning/10 text-warning">Pending</Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ClientTalents;
