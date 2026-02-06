import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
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
import {
  FileText,
  Download,
  Eye,
  Upload,
  Search,
  FolderOpen,
  History,
  Lock,
  Globe,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Document {
  id: string;
  name: string;
  type: 'contract' | 'invoice' | 'specification' | 'report' | 'other';
  category: 'client' | 'talent' | 'project' | 'legal';
  uploadDate: string;
  uploadedBy: string;
  size: string;
  version: number;
  access: 'public' | 'private' | 'restricted';
  relatedTo: string;
  lastModified: string;
}

const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'TechCorp_Contract_2024.pdf',
    type: 'contract',
    category: 'client',
    uploadDate: '2024-01-15',
    uploadedBy: 'Admin',
    size: '2.4 MB',
    version: 3,
    access: 'restricted',
    relatedTo: 'TechCorp Inc.',
    lastModified: '2024-01-20',
  },
  {
    id: '2',
    name: 'AlexJohnson_Contract_2023.pdf',
    type: 'contract',
    category: 'talent',
    uploadDate: '2023-08-15',
    uploadedBy: 'Admin',
    size: '1.8 MB',
    version: 2,
    access: 'restricted',
    relatedTo: 'Alex Johnson',
    lastModified: '2023-12-01',
  },
  {
    id: '3',
    name: 'ECommerce_Technical_Spec_v4.docx',
    type: 'specification',
    category: 'project',
    uploadDate: '2024-01-20',
    uploadedBy: 'Sarah Mitchell',
    size: '5.2 MB',
    version: 4,
    access: 'public',
    relatedTo: 'E-Commerce Platform',
    lastModified: '2024-02-01',
  },
  {
    id: '4',
    name: 'Invoice_INV-2024-001.pdf',
    type: 'invoice',
    category: 'talent',
    uploadDate: '2024-01-15',
    uploadedBy: 'Alex Johnson',
    size: '156 KB',
    version: 1,
    access: 'private',
    relatedTo: 'Alex Johnson',
    lastModified: '2024-01-15',
  },
  {
    id: '5',
    name: 'Q4_2023_Platform_Report.pdf',
    type: 'report',
    category: 'legal',
    uploadDate: '2024-01-05',
    uploadedBy: 'Admin',
    size: '8.9 MB',
    version: 1,
    access: 'restricted',
    relatedTo: 'Platform',
    lastModified: '2024-01-05',
  },
  {
    id: '6',
    name: 'Privacy_Policy_2024.pdf',
    type: 'other',
    category: 'legal',
    uploadDate: '2024-01-01',
    uploadedBy: 'Legal Team',
    size: '892 KB',
    version: 2,
    access: 'public',
    relatedTo: 'Platform',
    lastModified: '2024-01-10',
  },
];

const AdminDocuments: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'contract':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'invoice':
        return 'bg-green-500/10 text-green-700 border-green-200';
      case 'specification':
        return 'bg-purple-500/10 text-purple-700 border-purple-200';
      case 'report':
        return 'bg-orange-500/10 text-orange-700 border-orange-200';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const getAccessIcon = (access: string) => {
    switch (access) {
      case 'public':
        return <Globe className="h-4 w-4" />;
      case 'private':
        return <Lock className="h-4 w-4" />;
      case 'restricted':
        return <Lock className="h-4 w-4 text-warning" />;
      default:
        return <Lock className="h-4 w-4" />;
    }
  };

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.relatedTo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || doc.type === typeFilter;
    const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;
    return matchesSearch && matchesType && matchesCategory;
  });

  const stats = {
    total: mockDocuments.length,
    contracts: mockDocuments.filter((doc) => doc.type === 'contract').length,
    invoices: mockDocuments.filter((doc) => doc.type === 'invoice').length,
    totalSize: mockDocuments.reduce((sum, doc) => {
      const size = parseFloat(doc.size);
      const unit = doc.size.includes('MB') ? 1024 : 1;
      return sum + size * unit;
    }, 0),
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Document Repository</h1>
          <p className="text-muted-foreground">
            Centralized storage with version control and audit logs
          </p>
        </div>
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" />
              Upload Document
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New Document</DialogTitle>
              <DialogDescription>
                Add a document to the centralized repository
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-8">
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="mt-2 text-sm font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (Max 50MB)</p>
                  <Button variant="outline" className="mt-4">
                    Select File
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Document Type</Label>
                <Select>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="invoice">Invoice</SelectItem>
                    <SelectItem value="specification">Specification</SelectItem>
                    <SelectItem value="report">Report</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="client">Client</SelectItem>
                    <SelectItem value="talent">Talent</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="legal">Legal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="access">Access Level</Label>
                <Select>
                  <SelectTrigger id="access">
                    <SelectValue placeholder="Select access level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="restricted">Restricted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsUploadOpen(false)}>Upload Document</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">In repository</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contracts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.contracts}</div>
            <p className="text-xs text-muted-foreground">Active contracts</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.invoices}</div>
            <p className="text-xs text-muted-foreground">Stored invoices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(stats.totalSize / 1024).toFixed(1)} MB</div>
            <p className="text-xs text-muted-foreground">Of available space</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Document Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="contract">Contracts</SelectItem>
            <SelectItem value="invoice">Invoices</SelectItem>
            <SelectItem value="specification">Specifications</SelectItem>
            <SelectItem value="report">Reports</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="client">Client</SelectItem>
            <SelectItem value="talent">Talent</SelectItem>
            <SelectItem value="project">Project</SelectItem>
            <SelectItem value="legal">Legal</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle>Document Library</CardTitle>
          <CardDescription>All uploaded documents with version history</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Related To</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Access</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{doc.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn('text-xs', getTypeColor(doc.type))}>
                      {doc.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="capitalize">{doc.category}</TableCell>
                  <TableCell>{doc.relatedTo}</TableCell>
                  <TableCell>
                    <Badge variant="outline">v{doc.version}</Badge>
                  </TableCell>
                  <TableCell>{doc.size}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {getAccessIcon(doc.access)}
                      <span className="text-sm capitalize">{doc.access}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {doc.lastModified}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedDocument(doc);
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

      {/* Document Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedDocument?.name}</DialogTitle>
            <DialogDescription>
              Document Details and Version History
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Document Information</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <Badge className={cn('mt-1', getTypeColor(selectedDocument?.type || ''))}>
                    {selectedDocument?.type}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium capitalize">{selectedDocument?.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Related To</p>
                  <p className="font-medium">{selectedDocument?.relatedTo}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Size</p>
                  <p className="font-medium">{selectedDocument?.size}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Upload Date</p>
                  <p className="font-medium">{selectedDocument?.uploadDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Uploaded By</p>
                  <p className="font-medium">{selectedDocument?.uploadedBy}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Version</p>
                  <Badge variant="outline">v{selectedDocument?.version}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Access Level</p>
                  <div className="flex items-center gap-1 font-medium capitalize">
                    {getAccessIcon(selectedDocument?.access || '')}
                    <span>{selectedDocument?.access}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <History className="h-4 w-4" />
                  Version History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="font-semibold">Version {selectedDocument?.version}</p>
                      <p className="text-xs text-muted-foreground">
                        {selectedDocument?.lastModified} by {selectedDocument?.uploadedBy}
                      </p>
                    </div>
                    <Badge>Current</Badge>
                  </div>
                  {selectedDocument && selectedDocument.version > 1 && (
                    <div className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <p className="font-semibold">Version {selectedDocument.version - 1}</p>
                        <p className="text-xs text-muted-foreground">
                          {selectedDocument.uploadDate} by {selectedDocument.uploadedBy}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-3 w-3" />
                        Download
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Close
            </Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDocuments;
