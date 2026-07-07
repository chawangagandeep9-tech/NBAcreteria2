'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  FolderOpen,
  File,
  FileText,
  Image,
  Video,
  Upload,
  Download,
  Trash2,
  Eye,
  Share2,
  MoreVertical,
  Search,
  Plus,
  Grid,
  List,
  Folder,
  CheckCircle2,
  AlertCircle,
  Clock,
  HardDrive,
  Cloud,
  Tag,
} from 'lucide-react';

interface DocumentItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  size?: number;
  mimeType?: string;
  modified: string;
  uploadedBy: string;
  criterion?: string;
  category?: string;
  tags?: string[];
  status: 'verified' | 'pending' | 'rejected';
  version?: number;
}

interface FileStats {
  totalFiles: number;
  totalSize: string;
  verified: number;
  pending: number;
  storageUsed: string;
}

const folders: DocumentItem[] = [
  { id: '1', name: 'Criterion 1 - Vision Mission', type: 'folder', modified: '2024-01-10', uploadedBy: 'Admin', status: 'verified' },
  { id: '2', name: 'Criterion 2 - PO PSO', type: 'folder', modified: '2024-01-08', uploadedBy: 'NBA Coord', status: 'verified' },
  { id: '3', name: 'Criterion 3 - Curriculum', type: 'folder', modified: '2024-01-05', uploadedBy: 'IQAC', status: 'pending' },
  { id: '4', name: 'Criterion 4 - Student Performance', type: 'folder', modified: '2024-01-03', uploadedBy: 'HOD', status: 'verified' },
  { id: '5', name: 'Faculty Documents', type: 'folder', modified: '2024-01-02', uploadedBy: 'Admin', status: 'verified' },
];

const files: DocumentItem[] = [
  { id: 'f1', name: 'Vision_Mission_Statement.pdf', type: 'file', size: 245678, mimeType: 'application/pdf', modified: '2024-01-10', uploadedBy: 'Dr. Kumar', criterion: 'C1', category: 'Policy', tags: ['Vision', 'Mission'], status: 'verified', version: 2 },
  { id: 'f2', name: 'PEO_Document.docx', type: 'file', size: 156789, mimeType: 'application/docx', modified: '2024-01-09', uploadedBy: 'Dr. Sharma', criterion: 'C1', category: 'Policy', tags: ['PEO'], status: 'verified', version: 1 },
  { id: 'f3', name: 'PO_PSO_Mapping.xlsx', type: 'file', size: 345678, mimeType: 'application/xlsx', modified: '2024-01-08', uploadedBy: 'Prof. Reddy', criterion: 'C2', category: 'OBE', tags: ['PO', 'PSO', 'Mapping'], status: 'verified', version: 3 },
  { id: 'f4', name: 'Syllabus_CSE_2023.pdf', type: 'file', size: 567890, mimeType: 'application/pdf', modified: '2024-01-05', uploadedBy: 'Academic Cell', criterion: 'C3', category: 'Curriculum', tags: ['Syllabus', 'CSE'], status: 'pending', version: 1 },
  { id: 'f5', name: 'CO_Attainment_Report.xlsx', type: 'file', size: 234567, mimeType: 'application/xlsx', modified: '2024-01-04', uploadedBy: 'Dr. Patel', criterion: 'C4', category: 'OBE', tags: ['CO', 'Attainment'], status: 'verified', version: 2 },
  { id: 'f6', name: 'Faculty_List_2023.pdf', type: 'file', size: 178901, mimeType: 'application/pdf', modified: '2024-01-03', uploadedBy: 'Admin', criterion: 'C5', category: 'Faculty', tags: ['Faculty', 'List'], status: 'verified', version: 1 },
  { id: 'f7', name: 'Infrastructure_Photos.zip', type: 'file', size: 45678123, mimeType: 'application/zip', modified: '2024-01-02', uploadedBy: 'Admin', criterion: 'C6', category: 'Infrastructure', tags: ['Photos', 'Labs'], status: 'pending', version: 1 },
  { id: 'f8', name: 'Placement_Report_2023.pdf', type: 'file', size: 345678, mimeType: 'application/pdf', modified: '2024-01-01', uploadedBy: 'TPO', criterion: 'C4', category: 'Placement', tags: ['Placement', 'Stats'], status: 'verified', version: 1 },
];

const fileStats: FileStats = {
  totalFiles: 389,
  totalSize: '12.5 GB',
  verified: 312,
  pending: 77,
  storageUsed: '45%',
};

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getFileIcon = (mimeType?: string) => {
  if (!mimeType) return <File className="h-8 w-8 text-muted-foreground" />;
  if (mimeType.includes('pdf')) return <FileText className="h-8 w-8 text-destructive" />;
  if (mimeType.includes('image')) return <Image className="h-8 w-8 text-success" />;
  if (mimeType.includes('video')) return <Video className="h-8 w-8 text-warning" />;
  return <File className="h-8 w-8 text-primary" />;
};

export function DocumentsContent() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string[]>(['Home']);

  const filteredFiles = files.filter((file) => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || file.category === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Document Repository</h1>
          <p className="text-muted-foreground">
            Evidence collection, organization, and management
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setUploadDialogOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Files
          </Button>
          <Button>
            <Folder className="mr-2 h-4 w-4" />
            New Folder
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <File className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{fileStats.totalFiles}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{fileStats.totalSize} total</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <div className="text-3xl font-bold text-success">{fileStats.verified}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Documents approved</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-warning" />
              <div className="text-3xl font-bold text-warning">{fileStats.pending}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting verification</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Storage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{fileStats.storageUsed}</div>
            </div>
            <Progress value={45} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm">Quick Access</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="ghost" className="w-full justify-start">
              <Folder className="mr-2 h-4 w-4" />All Documents
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Clock className="mr-2 h-4 w-4" />Recent
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <CheckCircle2 className="mr-2 h-4 w-4" />Verified
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <AlertCircle className="mr-2 h-4 w-4" />Pending
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Cloud className="mr-2 h-4 w-4" />Cloud Storage
            </Button>
          </CardContent>
          <CardHeader className="pt-0">
            <CardTitle className="text-sm">Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {['Policy', 'OBE', 'Curriculum', 'Faculty', 'Infrastructure', 'Placement'].map((cat) => (
              <Button key={cat} variant="ghost" className="w-full justify-between">
                <span>{cat}</span>
                <Badge variant="secondary">{Math.floor(Math.random() * 50) + 10}</Badge>
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Main File Browser */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex flex-col gap-4">
              {/* Breadcrumb */}
              <Breadcrumb>
                <BreadcrumbList>
                  {currentPath.map((path, index) => (
                    <div key={index} className="flex items-center">
                      {index > 0 && <BreadcrumbSeparator />}
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#" onClick={() => setCurrentPath(currentPath.slice(0, index + 1))}>
                          {path}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                    </div>
                  ))}
                </BreadcrumbList>
              </Breadcrumb>

              {/* Toolbar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search documents..."
                      className="pl-8 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Policy">Policy</SelectItem>
                      <SelectItem value="OBE">OBE</SelectItem>
                      <SelectItem value="Curriculum">Curriculum</SelectItem>
                      <SelectItem value="Faculty">Faculty</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('grid')}>
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('list')}>
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Folders */}
            <div className="mb-4">
              <h3 className="text-sm font-medium mb-2 text-muted-foreground">Folders</h3>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {folders.map((folder) => (
                    <div
                      key={folder.id}
                      className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => setCurrentPath([...currentPath, folder.name])}
                    >
                      <FolderOpen className="h-8 w-8 text-warning" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{folder.name}</p>
                        <p className="text-xs text-muted-foreground">{folder.modified}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-1">
                  {folders.map((folder) => (
                    <div
                      key={folder.id}
                      className="flex items-center gap-3 rounded-lg border p-2 hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => setCurrentPath([...currentPath, folder.name])}
                    >
                      <FolderOpen className="h-6 w-6 text-warning shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{folder.name}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{folder.modified}</span>
                      <Badge variant="secondary" className="shrink-0">{folder.uploadedBy}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Files */}
            <div>
              <h3 className="text-sm font-medium mb-2 text-muted-foreground">Files</h3>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {filteredFiles.map((file) => (
                    <div
                      key={file.id}
                      className="rounded-lg border p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        {getFileIcon(file.mimeType)}
                        <Badge
                          variant={file.status === 'verified' ? 'success' : 'warning'}
                          className="text-xs"
                        >
                          {file.status}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatBytes(file.size || 0)}
                      </p>
                      <div className="flex items-center gap-1 mt-2 flex-wrap">
                        {file.tags?.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Criterion</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Modified</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFiles.map((file) => (
                      <TableRow key={file.id} className="hover:bg-muted/50">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getFileIcon(file.mimeType)}
                            <div>
                              <p className="font-medium">{file.name}</p>
                              <p className="text-xs text-muted-foreground">
                                v{file.version} by {file.uploadedBy}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{file.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{file.criterion}</Badge>
                        </TableCell>
                        <TableCell>{formatBytes(file.size || 0)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {file.modified}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              file.status === 'verified'
                                ? 'success'
                                : file.status === 'pending'
                                ? 'warning'
                                : 'destructive'
                            }
                          >
                            {file.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />Preview
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="mr-2 h-4 w-4" />Download
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Share2 className="mr-2 h-4 w-4" />Share
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Tag className="mr-2 h-4 w-4" />Edit Tags
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Upload Documents</DialogTitle>
            <DialogDescription>
              Upload evidence documents for NBA accreditation
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PDF, DOCX, XLSX, ZIP up to 50MB
                  </p>
                </div>
                <input type="file" className="hidden" multiple />
              </label>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Category</label>
                <Select>
                  <SelectTrigger className="w-full mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="policy">Policy</SelectItem>
                    <SelectItem value="obe">OBE</SelectItem>
                    <SelectItem value="curriculum">Curriculum</SelectItem>
                    <SelectItem value="faculty">Faculty</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Criterion</label>
                <Select>
                  <SelectTrigger className="w-full mt-1">
                    <SelectValue placeholder="Select criterion" />
                  </SelectTrigger>
                  <SelectContent>
                    {[...Array(7)].map((_, i) => (
                      <SelectItem key={i} value={`C${i + 1}`}>
                        Criterion {i + 1}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setUploadDialogOpen(false)}>
              Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
