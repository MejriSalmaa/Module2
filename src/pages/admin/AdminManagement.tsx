import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Search,
  Eye,
  FileText,
  DollarSign,
  Users,
  Briefcase,
  Star,
  TrendingUp,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  activeProjects: number;
  totalSpent: number;
  paymentBehavior: 'excellent' | 'good' | 'fair';
  satisfaction: number;
  joinDate: string;
  lastProject: string;
}

interface Talent {
  id: string;
  name: string;
  role: string;
  email: string;
  activeProjects: number;
  totalEarned: number;
  performance: number;
  rating: number;
  joinDate: string;
  status: 'active' | 'inactive';
}

const mockClients: Client[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    email: 'sarah@techcorp.com',
    company: 'TechCorp Inc.',
    activeProjects: 3,
    totalSpent: 125000,
    paymentBehavior: 'excellent',
    satisfaction: 4.9,
    joinDate: '2023-06-15',
    lastProject: 'E-Commerce Platform',
  },
  {
    id: '2',
    name: 'John Davis',
    email: 'john@startuplabs.com',
    company: 'StartUp Labs',
    activeProjects: 2,
    totalSpent: 78000,
    paymentBehavior: 'good',
    satisfaction: 4.7,
    joinDate: '2023-08-22',
    lastProject: 'Analytics Dashboard',
  },
  {
    id: '3',
    name: 'Emma Thompson',
    email: 'emma@globalsol.com',
    company: 'Global Solutions',
    activeProjects: 1,
    totalSpent: 45000,
    paymentBehavior: 'excellent',
    satisfaction: 4.8,
    joinDate: '2023-10-05',
    lastProject: 'Client Portal',
  },
];

const mockTalents: Talent[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Full Stack Developer',
    email: 'alex.j@talent.com',
    activeProjects: 3,
    totalEarned: 145000,
    performance: 95,
    rating: 4.9,
    joinDate: '2023-08-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Maria Garcia',
    role: 'UI/UX Designer',
    email: 'maria.g@talent.com',
    activeProjects: 2,
    totalEarned: 82000,
    performance: 92,
    rating: 4.8,
    joinDate: '2023-10-01',
    status: 'active',
  },
  {
    id: '3',
    name: 'David Chen',
    role: 'Backend Developer',
    email: 'david.c@talent.com',
    activeProjects: 2,
    totalEarned: 98000,
    performance: 88,
    rating: 4.7,
    joinDate: '2023-09-20',
    status: 'active',
  },
];

const clientSpendingData = [
  { month: 'Aug', amount: 18000 },
  { month: 'Sep', amount: 22000 },
  { month: 'Oct', amount: 25000 },
  { month: 'Nov', amount: 28000 },
  { month: 'Dec', amount: 24000 },
  { month: 'Jan', amount: 32000 },
];

const talentEarningsData = [
  { month: 'Aug', amount: 15000 },
  { month: 'Sep', amount: 18000 },
  { month: 'Oct', amount: 21000 },
  { month: 'Nov', amount: 24000 },
  { month: 'Dec', amount: 22000 },
  { month: 'Jan', amount: 28000 },
];

const AdminManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('clients');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedTalent, setSelectedTalent] = useState<Talent | null>(null);
  const [isClientDetailOpen, setIsClientDetailOpen] = useState(false);
  const [isTalentDetailOpen, setIsTalentDetailOpen] = useState(false);
  const [isCreateClientOpen, setIsCreateClientOpen] = useState(false);
  const [isCreateTalentOpen, setIsCreateTalentOpen] = useState(false);

  const getPaymentColor = (behavior: string) => {
    switch (behavior) {
      case 'excellent':
        return 'bg-success/10 text-success border-success/20';
      case 'good':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'fair':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const filteredClients = mockClients.filter((client) =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTalents = mockTalents.filter((talent) =>
    talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    talent.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Client & Talent Management</h1>
        <p className="text-muted-foreground">Comprehensive management of clients and talents</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="clients">
            <Users className="mr-2 h-4 w-4" />
            Clients
          </TabsTrigger>
          <TabsTrigger value="talents">
            <Briefcase className="mr-2 h-4 w-4" />
            Talents
          </TabsTrigger>
        </TabsList>

        {/* Clients Tab */}
        <TabsContent value="clients" className="space-y-4">
          {/* Client Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockClients.length}</div>
                <p className="text-xs text-muted-foreground">Active accounts</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${(mockClients.reduce((sum, c) => sum + c.totalSpent, 0) / 1000).toFixed(0)}k
                </div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {mockClients.reduce((sum, c) => sum + c.activeProjects, 0)}
                </div>
                <p className="text-xs text-muted-foreground">Currently running</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Satisfaction</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(mockClients.reduce((sum, c) => sum + c.satisfaction, 0) / mockClients.length).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground">Out of 5.0</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Create */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search clients by name or company..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button onClick={() => setIsCreateClientOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Client
            </Button>
          </div>

          {/* Clients Table */}
          <Card>
            <CardHeader>
              <CardTitle>Client Directory</CardTitle>
              <CardDescription>Complete client history and management</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Active Projects</TableHead>
                    <TableHead>Total Spent</TableHead>
                    <TableHead>Payment Behavior</TableHead>
                    <TableHead>Satisfaction</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {client.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{client.name}</p>
                            <p className="text-xs text-muted-foreground">{client.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{client.company}</TableCell>
                      <TableCell>{client.activeProjects}</TableCell>
                      <TableCell>${client.totalSpent.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={cn('text-xs', getPaymentColor(client.paymentBehavior))}>
                          {client.paymentBehavior}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{client.satisfaction}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedClient(client);
                            setIsClientDetailOpen(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Client Spending Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Client Spending Trends</CardTitle>
              <CardDescription>Monthly revenue from clients</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={clientSpendingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="amount" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Talents Tab */}
        <TabsContent value="talents" className="space-y-4">
          {/* Talent Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Talents</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockTalents.length}</div>
                <p className="text-xs text-muted-foreground">Active talents</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${(mockTalents.reduce((sum, t) => sum + t.totalEarned, 0) / 1000).toFixed(0)}k
                </div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(mockTalents.reduce((sum, t) => sum + t.performance, 0) / mockTalents.length).toFixed(0)}%
                </div>
                <p className="text-xs text-muted-foreground">Platform average</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(mockTalents.reduce((sum, t) => sum + t.rating, 0) / mockTalents.length).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground">Out of 5.0</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Create */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search talents by name or role..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button onClick={() => setIsCreateTalentOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Talent
            </Button>
          </div>

          {/* Talents Table */}
          <Card>
            <CardHeader>
              <CardTitle>Talent Directory</CardTitle>
              <CardDescription>Complete talent contracts, payments, and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Talent</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Active Projects</TableHead>
                    <TableHead>Total Earned</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTalents.map((talent) => (
                    <TableRow key={talent.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {talent.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{talent.name}</p>
                            <p className="text-xs text-muted-foreground">{talent.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{talent.role}</TableCell>
                      <TableCell>{talent.activeProjects}</TableCell>
                      <TableCell>${talent.totalEarned.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className="bg-success/10 text-success">
                          {talent.performance}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{talent.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedTalent(talent);
                            setIsTalentDetailOpen(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Talent Earnings Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Talent Earnings Trends</CardTitle>
              <CardDescription>Monthly payments to talents</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={talentEarningsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="amount" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Client Detail Dialog */}
      <Dialog open={isClientDetailOpen} onOpenChange={setIsClientDetailOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedClient?.name} - {selectedClient?.company}</DialogTitle>
            <DialogDescription>Client since {selectedClient?.joinDate}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Overview</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedClient?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                  <p className="font-medium">{selectedClient?.activeProjects}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="font-medium">${selectedClient?.totalSpent.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Behavior</p>
                  <Badge className={cn(getPaymentColor(selectedClient?.paymentBehavior || ''))}>
                    {selectedClient?.paymentBehavior}
                  </Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Latest project: <span className="font-medium">{selectedClient?.lastProject}</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Talent Detail Dialog */}
      <Dialog open={isTalentDetailOpen} onOpenChange={setIsTalentDetailOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedTalent?.name} - {selectedTalent?.role}</DialogTitle>
            <DialogDescription>Talent since {selectedTalent?.joinDate}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Overview</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedTalent?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                  <p className="font-medium">{selectedTalent?.activeProjects}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Earned</p>
                  <p className="font-medium">${selectedTalent?.totalEarned.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Performance</p>
                  <Badge className="bg-success/10 text-success">
                    {selectedTalent?.performance}%
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{selectedTalent?.rating}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className="bg-success/10 text-success">
                    {selectedTalent?.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Client Dialog */}
      <Dialog open={isCreateClientOpen} onOpenChange={setIsCreateClientOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Client</DialogTitle>
            <DialogDescription>Add a new client to the platform</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name *</label>
                <Input placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input type="email" placeholder="john@company.com" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Company Name *</label>
                <Input placeholder="Acme Corporation" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <Input type="tel" placeholder="+1 (555) 123-4567" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Company Website</label>
              <Input placeholder="https://company.com" />
              </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Industry</label>
                <Input placeholder="Technology, Finance, etc." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Payment Terms</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Net 30</option>
                  <option>Net 60</option>
                  <option>Upon Completion</option>
                  <option>50% Upfront</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Initial Budget</label>
              <Input type="number" placeholder="50000" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Notes</label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Additional information about the client..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsCreateClientOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Handle client creation
              setIsCreateClientOpen(false);
            }}>
              Create Client
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Talent Dialog */}
      <Dialog open={isCreateTalentOpen} onOpenChange={setIsCreateTalentOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Talent</DialogTitle>
            <DialogDescription>Add a new talent to the platform</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name *</label>
                <Input placeholder="Jane Smith" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input type="email" placeholder="jane@talent.com" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Role *</label>
                <Input placeholder="Full Stack Developer" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <Input type="tel" placeholder="+1 (555) 987-6543" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Hourly Rate ($) *</label>
                <Input type="number" placeholder="75" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Experience Level</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Junior</option>
                  <option>Mid-Level</option>
                  <option>Senior</option>
                  <option>Lead</option>
                </select>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Availability</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Full-Time</option>
                  <option>Part-Time</option>
                  <option>Contract</option>
                  <option>As Needed</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input placeholder="Remote, New York, etc." />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Portfolio/LinkedIn URL</label>
              <Input placeholder="https://portfolio.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Skills</label>
              <Input placeholder="React, TypeScript, Node.js, AWS" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Bio</label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Brief description of the talent's experience and expertise..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsCreateTalentOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Handle talent creation
              setIsCreateTalentOpen(false);
            }}>
              Create Talent
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminManagement;
