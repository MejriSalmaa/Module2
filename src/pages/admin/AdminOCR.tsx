import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
  Edit,
  Save,
  X,
  FileCheck,
  Scan,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface OCRInvoice {
  id: string;
  fileName: string;
  uploadDate: string;
  status: 'processing' | 'review' | 'approved' | 'rejected';
  extractedData: {
    invoiceNumber?: string;
    issuer?: string;  project?: string;
    invoiceDate?: string;
    dueDate?: string;
    amount?: number;
    currency?: string;
    lineItems?: Array<{ description: string; quantity: number; unitPrice: number }>;
    subtotal?: number;
    vat?: number;
    total?: number;
  };
  validationIssues?: string[];
  confidence: number;
}

const mockOCRInvoices: OCRInvoice[] = [
  {
    id: '1',
    fileName: 'invoice_techcorp_jan2024.pdf',
    uploadDate: '2024-02-06 10:30',
    status: 'review',
    confidence: 95,
    extractedData: {
      invoiceNumber: 'INV-2024-005',
      issuer: 'Alex Johnson',
      project: 'E-Commerce Platform',
      invoiceDate: '2024-02-01',
      dueDate: '2024-02-15',
      amount: 5000,
      currency: 'USD',
      subtotal: 5000,
      vat: 0,
      total: 5000,
      lineItems: [
        { description: 'Development Services - 50 hours', quantity: 50, unitPrice: 100 },
      ],
    },
    validationIssues: [],
  },
  {
    id: '2',
    fileName: 'invoice_maria_design.pdf',
    uploadDate: '2024-02-06 09:15',
    status: 'processing',
    confidence: 0,
    extractedData: {},
  },
  {
    id: '3',
    fileName: 'invoice_david_backend.pdf',
    uploadDate: '2024-02-05 16:45',
    status: 'review',
    confidence: 88,
    extractedData: {
      invoiceNumber: 'INV-2024-006',
      issuer: 'David Chen',
      project: 'Analytics Dashboard',
      invoiceDate: '2024-02-05',
      dueDate: '2024-02-20',
      amount: 3800,
      currency: 'USD',
      subtotal: 3800,
      vat: 0,
      total: 3800,
    },
    validationIssues: ['Total amount mismatch with time logs - Expected: $4000'],
  },
  {
    id: '4',
    fileName: 'invoice_duplicate_check.pdf',
    uploadDate: '2024-02-05 14:20',
    status: 'review',
    confidence: 92,
    extractedData: {
      invoiceNumber: 'INV-2024-001',
      issuer: 'Alex Johnson',
      project: 'E-Commerce Platform',
      invoiceDate: '2024-01-15',
      dueDate: '2024-01-30',
      amount: 4500,
      currency: 'USD',
    },
    validationIssues: ['Potential duplicate - Similar invoice found (INV-2024-001)'],
  },
];

const AdminOCR: React.FC = () => {
  const [selectedInvoice, setSelectedInvoice] = useState<OCRInvoice | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-success/10 text-success border-success/20';
      case 'processing':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'review':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'rejected':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const stats = {
    processing: mockOCRInvoices.filter((inv) => inv.status === 'processing').length,
    review: mockOCRInvoices.filter((inv) => inv.status === 'review').length,
    approved: mockOCRInvoices.filter((inv) => inv.status === 'approved').length,
    avgConfidence: mockOCRInvoices.filter((inv) => inv.confidence > 0).reduce((sum, inv) => sum + inv.confidence, 0) / 
      mockOCRInvoices.filter((inv) => inv.confidence > 0).length,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">OCR Invoice Processing</h1>
          <p className="text-muted-foreground">Intelligent invoice extraction and validation</p>
        </div>
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" />
              Upload Invoice
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload Invoice for OCR Processing</DialogTitle>
              <DialogDescription>
                Upload an invoice PDF or image for automatic data extraction
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-8">
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="mt-2 text-sm font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PDF, PNG, or JPG (Max 10MB)</p>
                  <Button variant="outline" className="mt-4">
                    Select File
                  </Button>
                </div>
              </div>
              <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
                <p className="font-semibold">OCR Process:</p>
                <ol className="ml-4 mt-1 list-decimal space-y-1">
                  <li>Extract invoice data automatically</li>
                  <li>Validate against time logs and contracts</li>
                  <li>Flag duplicates and inconsistencies</li>
                  <li>Submit for admin review and approval</li>
                </ol>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsUploadOpen(false)}>
                <Scan className="mr-2 h-4 w-4" />
                Process Invoice
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.processing}</div>
            <p className="text-xs text-muted-foreground">In OCR queue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <AlertCircle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.review}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.approved}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgConfidence.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground">OCR accuracy</p>
          </CardContent>
        </Card>
      </div>

      {/* OCR Processing Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle>Processing Pipeline</CardTitle>
          <CardDescription>OCR workflow and validation stages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <Upload className="h-6 w-6" />
              </div>
              <h4 className="mt-2 font-semibold">1. Upload</h4>
              <p className="text-xs text-muted-foreground">Invoice intake</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                <Scan className="h-6 w-6" />
              </div>
              <h4 className="mt-2 font-semibold">2. Extract</h4>
              <p className="text-xs text-muted-foreground">OCR processing</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <AlertCircle className="h-6 w-6" />
              </div>
              <h4 className="mt-2 font-semibold">3. Validate</h4>
              <p className="text-xs text-muted-foreground">Auto-verification</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h4 className="mt-2 font-semibold">4. Approve</h4>
              <p className="text-xs text-muted-foreground">Admin review</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Invoice List */}
      <Card>
        <CardHeader>
          <CardTitle>Processed Invoices</CardTitle>
          <CardDescription>Review OCR-extracted invoice data</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead>Upload Date</TableHead>
                <TableHead>Invoice #</TableHead>
                <TableHead>Issuer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockOCRInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{invoice.fileName}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{invoice.uploadDate}</TableCell>
                  <TableCell>{invoice.extractedData.invoiceNumber || '-'}</TableCell>
                  <TableCell>{invoice.extractedData.issuer || '-'}</TableCell>
                  <TableCell>
                    {invoice.extractedData.amount 
                      ? `$${invoice.extractedData.amount.toLocaleString()} ${invoice.extractedData.currency}`
                      : '-'}
                  </TableCell>
                  <TableCell>
                    {invoice.confidence > 0 && (
                      <div className="flex items-center gap-2">
                        <Progress value={invoice.confidence} className="w-16" />
                        <span className="text-sm">{invoice.confidence}%</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge className={cn('text-xs', getStatusColor(invoice.status))}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedInvoice(invoice);
                        setIsDetailOpen(true);
                        setEditMode(false);
                      }}
                      disabled={invoice.status === 'processing'}
                    >
                      Review
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Invoice Review Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle>Invoice Review - {selectedInvoice?.fileName}</DialogTitle>
                <DialogDescription>
                  OCR Confidence: {selectedInvoice?.confidence}% • Uploaded {selectedInvoice?.uploadDate}
                </DialogDescription>
              </div>
              <Badge className={cn(getStatusColor(selectedInvoice?.status || ''))}>
                {selectedInvoice?.status}
              </Badge>
            </div>
          </DialogHeader>
          
          <div className="grid gap-6 md:grid-cols-2">
            {/* Original Document Preview */}
            <div>
              <h3 className="mb-2 font-semibold">Original Document</h3>
              <div className="flex h-[400px] items-center justify-center rounded-lg border bg-muted">
                <div className="text-center">
                  <FileText className="mx-auto h-16 w-16 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">Invoice Preview</p>
                  <p className="text-xs text-muted-foreground">{selectedInvoice?.fileName}</p>
                </div>
              </div>
            </div>

            {/* Extracted Data */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold">Extracted Data</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditMode(!editMode)}
                >
                  {editMode ? <Save className="mr-2 h-4 w-4" /> : <Edit className="mr-2 h-4 w-4" />}
                  {editMode ? 'Save' : 'Edit'}
                </Button>
              </div>
              <div className="space-y-3 rounded-lg border p-4">
                {/* Validation Issues */}
                {selectedInvoice?.validationIssues && selectedInvoice.validationIssues.length > 0 && (
                  <div className="rounded-lg bg-warning/10 p-3">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-5 w-5 text-warning" />
                      <div>
                        <p className="font-semibold text-warning">Validation Issues:</p>
                        <ul className="mt-1 space-y-1 text-sm">
                          {selectedInvoice.validationIssues.map((issue, idx) => (
                            <li key={idx}>• {issue}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Invoice Number</Label>
                  <Input
                    value={selectedInvoice?.extractedData.invoiceNumber || ''}
                    disabled={!editMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Issuer</Label>
                  <Input
                    value={selectedInvoice?.extractedData.issuer || ''}
                    disabled={!editMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Project</Label>
                  <Input
                    value={selectedInvoice?.extractedData.project || ''}
                    disabled={!editMode}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label>Invoice Date</Label>
                    <Input
                      type="date"
                      value={selectedInvoice?.extractedData.invoiceDate || ''}
                      disabled={!editMode}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Input
                      type="date"
                      value={selectedInvoice?.extractedData.dueDate || ''}
                      disabled={!editMode}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Total Amount</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={selectedInvoice?.extractedData.amount || ''}
                      disabled={!editMode}
                    />
                    <Input
                      value={selectedInvoice?.extractedData.currency || 'USD'}
                      disabled={!editMode}
                      className="w-20"
                    />
                  </div>
                </div>

                {/* Line Items */}
                {selectedInvoice?.extractedData.lineItems && (
                  <div className="space-y-2">
                    <Label>Line Items</Label>
                    <div className="rounded-lg border p-2">
                      {selectedInvoice.extractedData.lineItems.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 text-sm">
                          <span>{item.description}</span>
                          <span className="font-semibold">${item.quantity * item.unitPrice}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Close
            </Button>
            {selectedInvoice?.status === 'review' && (
              <>
                <Button variant="destructive">
                  <X className="mr-2 h-4 w-4" />
                  Reject
                </Button>
                <Button>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve & Link to Project
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminOCR;
