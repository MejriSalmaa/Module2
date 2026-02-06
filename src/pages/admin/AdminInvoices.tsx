import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
  Search,
  FileText,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Download,
  Send,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Invoice {
  id: string;
  invoiceNumber: string;
  issuer: string;
  issuerType: 'client' | 'talent';
  project: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'paid' | 'overdue';
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  hours?: number;
  rate?: number;
}

const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    issuer: 'Alex Johnson',
    issuerType: 'talent',
    project: 'E-Commerce Platform',
    amount: 4500,
    currency: 'USD',
    status: 'paid',
    issueDate: '2024-01-15',
    dueDate: '2024-01-30',
    paidDate: '2024-01-28',
    hours: 45,
    rate: 100,
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    issuer: 'Maria Garcia',
    issuerType: 'talent',
    project: 'Analytics Dashboard',
    amount: 3200,
    currency: 'USD',
    status: 'approved',
    issueDate: '2024-02-01',
    dueDate: '2024-02-15',
    hours: 32,
    rate: 100,
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    issuer: 'David Chen',
    issuerType: 'talent',
    project: 'Client Portal',
    amount: 2800,
    currency: 'USD',
    status: 'pending',
    issueDate: '2024-02-05',
    dueDate: '2024-02-20',
    hours: 28,
    rate: 100,
  },
  {
    id: '4',
    invoiceNumber: 'INV-2024-004',
    issuer: 'TechCorp Inc.',
    issuerType: 'client',
    project: 'E-Commerce Platform',
    amount: 15000,
    currency: 'USD',
    status: 'overdue',
    issueDate: '2024-01-01',
    dueDate: '2024-01-15',
  },
];

const AdminInvoices: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-success/10 text-success border-success/20';
      case 'approved':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'overdue':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const filteredInvoices = mockInvoices.filter((invoice) => {
    const matchesSearch =
      invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.project.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: mockInvoices.reduce((sum, inv) => sum + inv.amount, 0),
    pending: mockInvoices.filter((inv) => inv.status === 'pending').length,
    overdue: mockInvoices.filter((inv) => inv.status === 'overdue').length,
    paid: mockInvoices.filter((inv) => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0),
  };

  const talentInvoices = filteredInvoices.filter((inv) => inv.issuerType === 'talent');
  const clientInvoices = filteredInvoices.filter((inv) => inv.issuerType === 'client');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Invoice Management</h1>
        <p className="text-muted-foreground">Manage and track all platform invoices</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.total.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All invoices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{stats.overdue}</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid This Month</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.paid.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Completed payments</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by invoice number, issuer, or project..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="talent" className="space-y-4">
        <TabsList>
          <TabsTrigger value="talent">Talent Invoices ({talentInvoices.length})</TabsTrigger>
          <TabsTrigger value="client">Client Invoices ({clientInvoices.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="talent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Talent Invoices</CardTitle>
              <CardDescription>Invoices submitted by talents for time and services</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Talent</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Hours</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {talentInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell>{invoice.issuer}</TableCell>
                      <TableCell>{invoice.project}</TableCell>
                      <TableCell>{invoice.hours}h</TableCell>
                      <TableCell>
                        ${invoice.amount.toLocaleString()} {invoice.currency}
                      </TableCell>
                      <TableCell>{invoice.issueDate}</TableCell>
                      <TableCell>{invoice.dueDate}</TableCell>
                      <TableCell>
                        <Badge className={cn('text-xs', getStatusColor(invoice.status))}>
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedInvoice(invoice);
                              setIsDetailOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="client" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Client Invoices</CardTitle>
              <CardDescription>Invoices sent to clients for project work</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clientInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell>{invoice.issuer}</TableCell>
                      <TableCell>{invoice.project}</TableCell>
                      <TableCell>
                        ${invoice.amount.toLocaleString()} {invoice.currency}
                      </TableCell>
                      <TableCell>{invoice.issueDate}</TableCell>
                      <TableCell>{invoice.dueDate}</TableCell>
                      <TableCell>
                        <Badge className={cn('text-xs', getStatusColor(invoice.status))}>
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedInvoice(invoice);
                              setIsDetailOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Invoice Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invoice Details - {selectedInvoice?.invoiceNumber}</DialogTitle>
            <DialogDescription>
              {selectedInvoice?.issuerType === 'talent' ? 'Talent Invoice' : 'Client Invoice'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">From</p>
                <p className="font-semibold">{selectedInvoice?.issuer}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Project</p>
                <p className="font-semibold">{selectedInvoice?.project}</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Issue Date</p>
                <p>{selectedInvoice?.issueDate}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Due Date</p>
                <p>{selectedInvoice?.dueDate}</p>
              </div>
            </div>
            {selectedInvoice?.hours && (
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Hours</p>
                  <p>{selectedInvoice.hours}h</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Rate</p>
                  <p>${selectedInvoice.rate}/hr</p>
                </div>
              </div>
            )}
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Total Amount</span>
                <span className="text-2xl font-bold">
                  ${selectedInvoice?.amount.toLocaleString()} {selectedInvoice?.currency}
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Status</p>
              <Badge className={cn('mt-1', getStatusColor(selectedInvoice?.status || ''))}>
                {selectedInvoice?.status}
              </Badge>
            </div>
            {selectedInvoice?.status === 'pending' && (
              <div className="flex gap-2 pt-4">
                <Button className="flex-1" variant="outline">
                  Request Changes
                </Button>
                <Button className="flex-1">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve Invoice
                </Button>
              </div>
            )}
            {selectedInvoice?.status === 'approved' && (
              <div className="flex gap-2 pt-4">
                <Button className="flex-1">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Mark as Paid
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminInvoices;
