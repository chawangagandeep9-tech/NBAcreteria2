'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import {
  FileText,
  Plus,
  Download,
  Eye,
  Edit,
  Sparkles,
  Brain,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  RefreshCw,
  FileDown,
  FileSpreadsheet,
  File,
} from 'lucide-react';

interface SARReport {
  id: string;
  title: string;
  type: 'SAR' | 'SSR' | 'IIQA' | 'AQAR';
  department: string;
  academicYear: string;
  status: 'draft' | 'review' | 'final' | 'submitted';
  progress: number;
  generatedBy: string;
  lastModified: string;
  aiGenerated: boolean;
  wordCount: number;
  sections: { name: string; status: string; progress: number }[];
}

const reports: SARReport[] = [
  {
    id: '1',
    title: 'NBA SAR 2023-24',
    type: 'SAR',
    department: 'Computer Science',
    academicYear: '2023-24',
    status: 'review',
    progress: 85,
    generatedBy: 'Dr. Kumar',
    lastModified: '2024-01-10',
    aiGenerated: true,
    wordCount: 45000,
    sections: [
      { name: 'Criterion 1', status: 'completed', progress: 100 },
      { name: 'Criterion 2', status: 'completed', progress: 100 },
      { name: 'Criterion 3', status: 'review', progress: 80 },
      { name: 'Criterion 4', status: 'draft', progress: 60 },
      { name: 'Criterion 5', status: 'completed', progress: 100 },
      { name: 'Criterion 6', status: 'completed', progress: 100 },
      { name: 'Criterion 7', status: 'draft', progress: 50 },
    ],
  },
  {
    id: '2',
    title: 'NBA SAR 2023-24',
    type: 'SAR',
    department: 'Electronics',
    academicYear: '2023-24',
    status: 'draft',
    progress: 45,
    generatedBy: 'Dr. Sharma',
    lastModified: '2024-01-08',
    aiGenerated: true,
    wordCount: 28000,
    sections: [
      { name: 'Criterion 1', status: 'completed', progress: 100 },
      { name: 'Criterion 2', status: 'completed', progress: 100 },
      { name: 'Criterion 3', status: 'draft', progress: 30 },
      { name: 'Criterion 4', status: 'draft', progress: 20 },
      { name: 'Criterion 5', status: 'review', progress: 70 },
      { name: 'Criterion 6', status: 'draft', progress: 40 },
      { name: 'Criterion 7', status: 'draft', progress: 10 },
    ],
  },
  {
    id: '3',
    title: 'IIQA Report 2023',
    type: 'IIQA',
    department: 'All',
    academicYear: '2023-24',
    status: 'submitted',
    progress: 100,
    generatedBy: 'IQAC Team',
    lastModified: '2023-12-15',
    aiGenerated: false,
    wordCount: 15000,
    sections: [],
  },
  {
    id: '4',
    title: 'AQAR 2022-23',
    type: 'AQAR',
    department: 'All',
    academicYear: '2022-23',
    status: 'final',
    progress: 100,
    generatedBy: 'IQAC Coordinator',
    lastModified: '2023-10-20',
    aiGenerated: false,
    wordCount: 65000,
    sections: [],
  },
];

export function SARContent() {
  const [selectedReport, setSelectedReport] = useState<SARReport | null>(null);
  const [generateDialogOpen, setGenerateDialogOpen] = useState(false);
  const [aiGenerateDialogOpen, setAiGenerateDialogOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return <Badge variant="secondary">Draft</Badge>;
      case 'review':
        return <Badge className="bg-warning">In Review</Badge>;
      case 'final':
        return <Badge className="bg-success">Final</Badge>;
      case 'submitted':
        return <Badge className="bg-primary">Submitted</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getSectionStatus = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-success" />;
      case 'review':
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">SAR Automation</h1>
          <p className="text-muted-foreground">
            Self Assessment Report generation and management
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setAiGenerateDialogOpen(true)}>
            <Brain className="mr-2 h-4 w-4" />
            AI Generate
          </Button>
          <Button onClick={() => setGenerateDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{reports.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Generated reports</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">
              {reports.filter(r => r.status === 'submitted' || r.status === 'final').length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Ready for submission</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">
              {reports.filter(r => r.status === 'draft' || r.status === 'review').length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Under preparation</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">AI Generated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">
                {reports.filter(r => r.aiGenerated).length}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">AI-assisted reports</p>
          </CardContent>
        </Card>
      </div>

      {/* Reports Grid */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Reports</TabsTrigger>
          <TabsTrigger value="sar">SAR</TabsTrigger>
          <TabsTrigger value="iiqa">IIQA</TabsTrigger>
          <TabsTrigger value="aqar">AQAR</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {reports.map((report) => (
              <Card
                key={report.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedReport(report)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <CardTitle>{report.title}</CardTitle>
                        {report.aiGenerated && (
                          <Badge variant="outline" className="text-xs">
                            <Sparkles className="h-3 w-3 mr-1" />
                            AI
                          </Badge>
                        )}
                      </div>
                      <CardDescription>
                        {report.type} - {report.department}
                      </CardDescription>
                    </div>
                    {getStatusBadge(report.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{report.progress}%</span>
                    </div>
                    <Progress value={report.progress} />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Academic Year</span>
                      <span>{report.academicYear}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Word Count</span>
                      <span>{report.wordCount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last Modified</span>
                      <span>{report.lastModified}</span>
                    </div>

                    {report.sections.length > 0 && (
                      <div className="pt-4 border-t">
                        <p className="text-sm font-medium mb-2">Sections</p>
                        <div className="flex flex-wrap gap-2">
                          {report.sections.slice(0, 5).map((section) => (
                            <div
                              key={section.name}
                              className="flex items-center gap-1 text-xs bg-muted rounded px-2 py-1"
                            >
                              {getSectionStatus(section.status)}
                              {section.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                      <Button variant="outline" size="sm">
                        <Edit className="mr-2 h-3 w-3" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-3 w-3" />
                        Preview
                      </Button>
                      <Button size="sm">
                        <Download className="mr-2 h-3 w-3" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sar" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {reports.filter(r => r.type === 'SAR').map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle>{report.title}</CardTitle>
                  <CardDescription>{report.department}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={report.progress} className="mt-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="iiqa" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {reports.filter(r => r.type === 'IIQA').map((report) => (
              <Card key={report.id}>
                <CardHeader>
                  <CardTitle>{report.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={report.progress} className="mt-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="aqar" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {reports.filter(r => r.type === 'AQAR').map((report) => (
              <Card key={report.id}>
                <CardHeader>
                  <CardTitle>{report.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={report.progress} className="mt-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Generate Dialog */}
      <Dialog open={generateDialogOpen} onOpenChange={setGenerateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Generate New Report</DialogTitle>
            <DialogDescription>
              Create a new SAR, IIQA, or AQAR report
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Report Type</label>
              <Select>
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sar">SAR (Self Assessment Report)</SelectItem>
                  <SelectItem value="iiqa">IIQA (Institutional Input Quality Assurance)</SelectItem>
                  <SelectItem value="aqar">AQAR (Annual Quality Assurance Report)</SelectItem>
                  <SelectItem value="ssr">SSR (Self Study Report)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Department</label>
              <Select>
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="cse">Computer Science</SelectItem>
                  <SelectItem value="ece">Electronics</SelectItem>
                  <SelectItem value="mech">Mechanical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Academic Year</label>
              <Select>
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select academic year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2023-24">2023-24</SelectItem>
                  <SelectItem value="2022-23">2022-23</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setGenerateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setGenerateDialogOpen(false)}>
              Generate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AI Generate Dialog */}
      <Dialog open={aiGenerateDialogOpen} onOpenChange={setAiGenerateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              <Brain className="inline h-5 w-5 mr-2" />
              AI-Powered Report Generation
            </DialogTitle>
            <DialogDescription>
              Generate SAR sections using AI with your custom instructions
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Criterion/Section</label>
              <Select>
                <SelectTrigger className="w-full mt-1">
                  <SelectValue placeholder="Select section to generate" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  {[...Array(7)].map((_, i) => (
                    <SelectItem key={i} value={`c${i + 1}`}>
                      Criterion {i + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Custom Instructions</label>
              <Textarea
                className="mt-1"
                rows={4}
                placeholder="Enter instructions for AI generation (e.g., 'Focus on infrastructure improvements made in the last 2 years')"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
              />
            </div>
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                <Sparkles className="inline h-4 w-4 mr-1" />
                AI will analyze your uploaded documents, evidence, and data to generate accurate and comprehensive content for the SAR report.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAiGenerateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setAiGenerateDialogOpen(false)}>
              <Brain className="mr-2 h-4 w-4" />
              Generate with AI
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
