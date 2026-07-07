'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  FileCheck,
  Upload,
  MoreVertical,
  Eye,
  Edit,
  CheckCircle2,
  AlertCircle,
  Clock,
  FileText,
  Users,
  Building,
  TrendingUp,
  ArrowRight,
  Plus,
} from 'lucide-react';

interface Criterion {
  id: string;
  number: number;
  name: string;
  description: string;
  weightage: number;
  maxMarks: number;
  completion: number;
  status: 'completed' | 'in_progress' | 'not_started';
  evidenceCount: number;
  evidenceRequired: number;
  subCriteria?: { number: number; name: string; completion: number }[];
}

const criteriaData: Criterion[] = [
  {
    id: '1',
    number: 1,
    name: 'Vision, Mission and PEOs',
    description: 'To ensure that the Institution and Department have clearly stated Vision, Mission and Program Educational Objectives',
    weightage: 10,
    maxMarks: 50,
    completion: 85,
    status: 'completed',
    evidenceCount: 12,
    evidenceRequired: 12,
    subCriteria: [
      { number: 1.1, name: 'Vision and Mission Statements', completion: 100 },
      { number: 1.2, name: 'Program Educational Objectives', completion: 80 },
      { number: 1.3, name: 'Dissemination', completion: 75 },
    ],
  },
  {
    id: '2',
    number: 2,
    name: 'POs and PSOs',
    description: 'To ensure that the Program Outcomes and Program Specific Outcomes are listed and published',
    weightage: 15,
    maxMarks: 75,
    completion: 90,
    status: 'completed',
    evidenceCount: 8,
    evidenceRequired: 8,
    subCriteria: [
      { number: 2.1, name: 'Program Outcomes (POs)', completion: 95 },
      { number: 2.2, name: 'Program Specific Outcomes (PSOs)', completion: 85 },
    ],
  },
  {
    id: '3',
    number: 3,
    name: 'Curriculum and Teaching-Learning',
    description: 'To ensure that the curriculum is designed to achieve POs and PSOs',
    weightage: 30,
    maxMarks: 150,
    completion: 65,
    status: 'in_progress',
    evidenceCount: 45,
    evidenceRequired: 70,
    subCriteria: [
      { number: 3.1, name: 'Curriculum Design', completion: 80 },
      { number: 3.2, name: 'Teaching-Learning Process', completion: 55 },
      { number: 3.3, name: 'CO-PO-PSO Mapping', completion: 70 },
      { number: 3.4, name: 'Student Assessment', completion: 50 },
    ],
  },
  {
    id: '4',
    number: 4,
    name: 'Student Performance',
    description: 'To ensure that there is evidence of student performance and attainment of POs and PSOs',
    weightage: 25,
    maxMarks: 125,
    completion: 55,
    status: 'in_progress',
    evidenceCount: 28,
    evidenceRequired: 50,
    subCriteria: [
      { number: 4.1, name: 'CO Attainment', completion: 60 },
      { number: 4.2, name: 'PO/PSO Attainment', completion: 50 },
      { number: 4.3, name: 'Success Rate', completion: 45 },
    ],
  },
  {
    id: '5',
    number: 5,
    name: 'Faculty Quality and Contribution',
    description: 'To ensure that there are adequate number of qualified faculty members',
    weightage: 10,
    maxMarks: 50,
    completion: 78,
    status: 'in_progress',
    evidenceCount: 32,
    evidenceRequired: 40,
    subCriteria: [
      { number: 5.1, name: 'Faculty Qualification', completion: 90 },
      { number: 5.2, name: 'Faculty Contribution', completion: 70 },
      { number: 5.3, name: 'API Score', completion: 75 },
    ],
  },
  {
    id: '6',
    number: 6,
    name: 'Infrastructure and Resources',
    description: 'To ensure that there is adequate infrastructure and learning resources',
    weightage: 5,
    maxMarks: 25,
    completion: 70,
    status: 'in_progress',
    evidenceCount: 15,
    evidenceRequired: 20,
    subCriteria: [
      { number: 6.1, name: 'Classroom and Labs', completion: 75 },
      { number: 6.2, name: 'Library and Computing', completion: 65 },
    ],
  },
  {
    id: '7',
    number: 7,
    name: 'Governance and Support',
    description: 'To ensure proper governance structure and institutional support',
    weightage: 5,
    maxMarks: 25,
    completion: 82,
    status: 'completed',
    evidenceCount: 18,
    evidenceRequired: 18,
    subCriteria: [
      { number: 7.1, name: 'Governance Structure', completion: 85 },
      { number: 7.2, name: 'Financial Resources', completion: 80 },
    ],
  },
];

export function CriteriaContent() {
  const [selectedCriterion, setSelectedCriterion] = useState<Criterion | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const overallCompletion = Math.round(
    criteriaData.reduce((acc, c) => acc + c.completion * c.weightage, 0) /
      criteriaData.reduce((acc, c) => acc + c.weightage, 0)
  );

  const completedCriteria = criteriaData.filter(c => c.status === 'completed').length;
  const inProgressCriteria = criteriaData.filter(c => c.status === 'in_progress').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">NBA Criteria Management</h1>
          <p className="text-muted-foreground">
            Track and manage evidence collection for all NBA criteria
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Bulk Upload
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Evidence
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overall Completion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{overallCompletion}%</div>
            <Progress value={overallCompletion} className="mt-2" />
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed Criteria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">{completedCriteria}</div>
            <p className="text-xs text-muted-foreground">of {criteriaData.length} criteria</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">{inProgressCriteria}</div>
            <p className="text-xs text-muted-foreground">criteria need attention</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Evidence</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {criteriaData.reduce((acc, c) => acc + c.evidenceCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">documents uploaded</p>
          </CardContent>
        </Card>
      </div>

      {/* Criteria Grid */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4">
          <Accordion type="single" collapsible className="space-y-4">
            {criteriaData.map((criterion) => (
              <AccordionItem
                key={criterion.id}
                value={criterion.id}
                className="rounded-lg border bg-card"
              >
                <AccordionTrigger className="px-6 hover:no-underline">
                  <div className="flex flex-1 items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                        criterion.status === 'completed'
                          ? 'bg-success/10 text-success'
                          : criterion.status === 'in_progress'
                          ? 'bg-warning/10 text-warning'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {criterion.status === 'completed' ? (
                        <CheckCircle2 className="h-6 w-6" />
                      ) : criterion.status === 'in_progress' ? (
                        <Clock className="h-6 w-6" />
                      ) : (
                        <AlertCircle className="h-6 w-6" />
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm text-muted-foreground">
                          Criterion {criterion.number}
                        </span>
                        <Badge
                          variant={
                            criterion.status === 'completed'
                              ? 'success'
                              : criterion.status === 'in_progress'
                              ? 'warning'
                              : 'secondary'
                          }
                        >
                          {criterion.completion}%
                        </Badge>
                      </div>
                      <p className="font-semibold">{criterion.name}</p>
                    </div>
                    <div className="flex items-center gap-4 px-4">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Weightage</p>
                        <p className="font-semibold">{criterion.weightage}%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Evidence</p>
                        <p className="font-semibold">
                          {criterion.evidenceCount}/{criterion.evidenceRequired}
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {criterion.description}
                    </p>

                    {/* Sub-criteria progress */}
                    {criterion.subCriteria && (
                      <div className="grid gap-2">
                        <h4 className="text-sm font-medium">Sub-criteria Progress</h4>
                        <div className="grid gap-2 md:grid-cols-2">
                          {criterion.subCriteria.map((sub) => (
                            <div
                              key={sub.number}
                              className="flex items-center justify-between rounded-lg border p-3"
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-mono">{sub.number}</span>
                                <span className="text-sm">{sub.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Progress value={sub.completion} className="w-20" />
                                <span className="text-xs font-medium">{sub.completion}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-4">
                      <Button size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View Evidence
                      </Button>
                      <Button size="sm" variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Evidence
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="mr-2 h-4 w-4" />
                        Generate Report
                      </Button>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>

        <TabsContent value="grid" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {criteriaData.map((criterion) => (
              <Card
                key={criterion.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedCriterion(criterion)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Criterion {criterion.number}</Badge>
                    <Badge
                      variant={
                        criterion.status === 'completed'
                          ? 'success'
                          : criterion.status === 'in_progress'
                          ? 'warning'
                          : 'secondary'
                      }
                    >
                      {criterion.status === 'completed'
                        ? 'Completed'
                        : criterion.status === 'in_progress'
                        ? 'In Progress'
                        : 'Not Started'}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{criterion.name}</CardTitle>
                  <CardDescription>{criterion.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Completion</span>
                      <span className="font-medium">{criterion.completion}%</span>
                    </div>
                    <Progress value={criterion.completion} />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Evidence</span>
                      <span className="font-medium">
                        {criterion.evidenceCount}/{criterion.evidenceRequired}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Weightage</span>
                      <span className="font-medium">{criterion.weightage}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>NBA Accreditation Timeline</CardTitle>
              <CardDescription>
                Track your accreditation progress over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {criteriaData.map((criterion, index) => (
                  <div key={criterion.id} className="relative flex gap-4">
                    {index !== criteriaData.length - 1 && (
                      <div className="absolute left-6 top-12 h-full w-px bg-border" />
                    )}
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                        criterion.status === 'completed'
                          ? 'bg-success text-success-foreground'
                          : criterion.status === 'in_progress'
                          ? 'bg-warning text-warning-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {criterion.number}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="font-semibold">{criterion.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {criterion.description}
                      </p>
                      <div className="mt-2 flex items-center gap-4">
                        <Progress value={criterion.completion} className="w-32" />
                        <span className="text-sm text-muted-foreground">
                          {criterion.completion}% complete
                        </span>
                      </div>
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
}
