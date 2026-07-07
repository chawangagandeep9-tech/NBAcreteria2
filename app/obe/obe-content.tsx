'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Target,
  Plus,
  Edit,
  Eye,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  BookOpen,
  BarChart3,
  FileText,
  Calculator,
  Map,
} from 'lucide-react';

interface ProgramOutcome {
  id: string;
  number: string;
  code: string;
  title: string;
  description: string;
  targetAttainment: number;
  currentAttainment?: number;
  bloomsLevel: string;
}

interface CourseOutcome {
  id: string;
  number: string;
  code: string;
  description: string;
  bloomsLevel: string;
  bloomsVerb: string;
  targetAttainment: number;
  directAttainment?: number;
  indirectAttainment?: number;
  totalAttainment?: number;
}

const programOutcomes: ProgramOutcome[] = [
  { id: '1', number: 'PO1', code: 'PO1', title: 'Engineering Knowledge', description: 'Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization for the solution of complex engineering problems', targetAttainment: 70, bloomsLevel: 'Apply', currentAttainment: 72 },
  { id: '2', number: 'PO2', code: 'PO2', title: 'Problem Analysis', description: 'Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences', targetAttainment: 70, bloomsLevel: 'Analyze', currentAttainment: 68 },
  { id: '3', number: 'PO3', code: 'PO3', title: 'Design/Development', description: 'Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for public health and safety, and cultural, societal, and environmental considerations', targetAttainment: 70, bloomsLevel: 'Create', currentAttainment: 65 },
  { id: '4', number: 'PO4', code: 'PO4', title: 'Investigation', description: 'Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions', targetAttainment: 70, bloomsLevel: 'Analyze', currentAttainment: 75 },
  { id: '5', number: 'PO5', code: 'PO5', title: 'Modern Tool Usage', description: 'Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of limitations', targetAttainment: 70, bloomsLevel: 'Create', currentAttainment: 70 },
  { id: '6', number: 'PO6', code: 'PO6', title: 'Engineer & Society', description: 'Apply reasoning informed by contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to professional engineering practice', targetAttainment: 70, bloomsLevel: 'Evaluate', currentAttainment: 72 },
  { id: '7', number: 'PO7', code: 'PO7', title: 'Environment', description: 'Understand the impact of professional engineering solutions in societal and environmental contexts, and demonstrate knowledge of and need for sustainable development', targetAttainment: 70, bloomsLevel: 'Understand', currentAttainment: 68 },
  { id: '8', number: 'PO8', code: 'PO8', title: 'Ethics', description: 'Apply ethical principles and commit to professional ethics and responsibilities and norms of engineering practice', targetAttainment: 70, bloomsLevel: 'Apply', currentAttainment: 85 },
  { id: '9', number: 'PO9', code: 'PO9', title: 'Individual & Team', description: 'Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings', targetAttainment: 70, bloomsLevel: 'Apply', currentAttainment: 78 },
  { id: '10', number: 'PO10', code: 'PO10', title: 'Communication', description: 'Communicate effectively on complex engineering activities with engineering community and with society', targetAttainment: 70, bloomsLevel: 'Understand', currentAttainment: 70 },
  { id: '11', number: 'PO11', code: 'PO11', title: 'Project Management', description: 'Demonstrate knowledge and understanding of engineering and management principles and apply these to one\'s own work, as a member and leader in a team, to manage projects', targetAttainment: 70, bloomsLevel: 'Apply', currentAttainment: 72 },
  { id: '12', number: 'PO12', code: 'PO12', title: 'Life-long Learning', description: 'Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change', targetAttainment: 70, bloomsLevel: 'Evaluate', currentAttainment: 75 },
];

const programSpecificOutcomes = [
  { id: 'ps1', number: 'PSO1', title: 'Software Development', description: 'Ability to design and develop software solutions using modern tools and methodologies', targetAttainment: 75, currentAttainment: 72 },
  { id: 'ps2', number: 'PSO2', title: 'Data Analytics', description: 'Ability to analyze and interpret complex data using appropriate analytical methods', targetAttainment: 75, currentAttainment: 68 },
  { id: 'ps3', number: 'PSO3', title: 'Networking', description: 'Ability to design, configure, and manage computer networks and security systems', targetAttainment: 75, currentAttainment: 70 },
];

const courseOutcomes: CourseOutcome[] = [
  { id: 'co1', number: 'CO1', code: 'CSC301-CO1', description: 'Understand the fundamental concepts of data structures and their applications', bloomsLevel: 'Understand', bloomsVerb: 'Explain', targetAttainment: 70, directAttainment: 72, indirectAttainment: 68, totalAttainment: 71 },
  { id: 'co2', number: 'CO2', code: 'CSC301-CO2', description: 'Apply appropriate data structures to solve computational problems', bloomsLevel: 'Apply', bloomsVerb: 'Implement', targetAttainment: 70, directAttainment: 68, indirectAttainment: 65, totalAttainment: 67 },
  { id: 'co3', number: 'CO3', code: 'CSC301-CO3', description: 'Analyze the time and space complexity of algorithms', bloomsLevel: 'Analyze', bloomsVerb: 'Analyze', targetAttainment: 75, directAttainment: 70, indirectAttainment: 72, totalAttainment: 71 },
  { id: 'co4', number: 'CO4', code: 'CSC301-CO4', description: 'Design efficient algorithms for sorting and searching operations', bloomsLevel: 'Create', bloomsVerb: 'Design', targetAttainment: 75, directAttainment: 65, indirectAttainment: 60, totalAttainment: 63 },
  { id: 'co5', number: 'CO5', code: 'CSC301-CO5', description: 'Evaluate different data structures and choose the most appropriate one for a given problem', bloomsLevel: 'Evaluate', bloomsVerb: 'Compare', targetAttainment: 70, directAttainment: 68, indirectAttainment: 70, totalAttainment: 69 },
];

// CO-PO Mapping Matrix (3 = High, 2 = Medium, 1 = Low, - = No mapping)
const coPoMapping: Record<string, Record<string, number>> = {
  'CO1': { 'PO1': 3, 'PO2': 2, 'PO3': 1, 'PO4': 0, 'PO5': 0, 'PO12': 1 },
  'CO2': { 'PO1': 3, 'PO2': 3, 'PO3': 2, 'PO4': 1, 'PO5': 2, 'PO12': 1 },
  'CO3': { 'PO1': 2, 'PO2': 3, 'PO3': 1, 'PO4': 2, 'PO5': 1, 'PO12': 0 },
  'CO4': { 'PO1': 2, 'PO2': 2, 'PO3': 3, 'PO4': 2, 'PO5': 3, 'PO12': 1 },
  'CO5': { 'PO1': 2, 'PO2': 3, 'PO3': 2, 'PO4': 1, 'PO5': 2, 'PO12': 0 },
};

const chartConfig = {
  attainment: { label: 'Attainment', color: 'hsl(var(--primary))' },
  target: { label: 'Target', color: 'hsl(var(--success))' },
} satisfies ChartConfig;

const COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--success))',
  'hsl(var(--warning))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

export function OBEContent() {
  const [activeTab, setActiveTab] = useState('po');
  const [selectedSubject, setSelectedSubject] = useState('CSC301');
  const [showMappingDialog, setShowMappingDialog] = useState(false);

  const poAttainmentData = programOutcomes.map((po) => ({
    po: po.number,
    attainment: po.currentAttainment || 0,
    target: po.targetAttainment,
  }));

  const bloomsDistribution = [
    { name: 'Remember', value: 2, color: COLORS[0] },
    { name: 'Understand', value: 4, color: COLORS[1] },
    { name: 'Apply', value: 6, color: COLORS[2] },
    { name: 'Analyze', value: 3, color: COLORS[3] },
    { name: 'Evaluate', value: 2, color: COLORS[4] },
    { name: 'Create', value: 3, color: 'hsl(var(--destructive))' },
  ];

  const getCorrelationBadge = (strength: number) => {
    if (strength === 3) return <Badge className="bg-success">High</Badge>;
    if (strength === 2) return <Badge className="bg-warning">Medium</Badge>;
    if (strength === 1) return <Badge variant="secondary">Low</Badge>;
    return <span className="text-muted-foreground">-</span>;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">OBE Management</h1>
          <p className="text-muted-foreground">
            Program Outcomes, Course Outcomes, CO-PO Mapping & Attainment
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="CSC301">Data Structures (CSC301)</SelectItem>
              <SelectItem value="CSC302">Algorithms (CSC302)</SelectItem>
              <SelectItem value="CSC303">Database Systems (CSC303)</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Outcome
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Program Outcomes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{programOutcomes.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Defined POs</p>
            <div className="flex items-center gap-2 mt-2">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span className="text-xs text-success">All mapped</span>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">PSOs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{programSpecificOutcomes.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Program Specific</p>
            <div className="flex items-center gap-2 mt-2">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span className="text-xs text-success">All defined</span>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. PO Attainment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">
              {Math.round(poAttainmentData.reduce((acc, po) => acc + po.attainment, 0) / poAttainmentData.length)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">Overall performance</p>
            <Progress value={71} className="mt-2" />
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Blooms Coverage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <PieChart className="h-12 w-12" />
              <div>
                <p className="text-2xl font-bold">6/6</p>
                <p className="text-xs text-muted-foreground">Levels covered</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="po">Program Outcomes</TabsTrigger>
          <TabsTrigger value="pso">PSOs</TabsTrigger>
          <TabsTrigger value="co">Course Outcomes</TabsTrigger>
          <TabsTrigger value="mapping">CO-PO Mapping</TabsTrigger>
          <TabsTrigger value="attainment">Attainment</TabsTrigger>
        </TabsList>

        {/* Program Outcomes Tab */}
        <TabsContent value="po" className="space-y-4 mt-4">
          <div className="grid gap-4 lg:grid-cols-3">
            {/* PO Cards */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Program Outcomes (POs)</CardTitle>
                  <CardDescription>
                    Graduate attributes as per NBA and Washington Accord
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {programOutcomes.map((po) => (
                      <div
                        key={po.id}
                        className="flex items-start gap-4 rounded-lg border p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                          {po.number}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{po.title}</h4>
                            <Badge variant="outline">{po.bloomsLevel}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {po.description}
                          </p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">Target:</span>
                              <span className="text-xs font-medium">{po.targetAttainment}%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">Current:</span>
                              <span className={`text-xs font-medium ${po.currentAttainment && po.currentAttainment >= po.targetAttainment ? 'text-success' : 'text-warning'}`}>
                                {po.currentAttainment}%
                              </span>
                            </div>
                            <Progress
                              value={(po.currentAttainment || 0) / po.targetAttainment * 100}
                              className="w-20 h-2"
                            />
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* PO Attainment Chart */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>PO Attainment Radar</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <RadarChart
                      cx="50%"
                      cy="50%"
                      outerRadius="70%"
                      data={poAttainmentData.slice(0, 6)}
                    >
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="po" className="text-xs" />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} />
                      <Radar
                        name="Attainment"
                        dataKey="attainment"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.3}
                      />
                      <Radar
                        name="Target"
                        dataKey="target"
                        stroke="hsl(var(--success))"
                        fill="hsl(var(--success))"
                        fillOpacity={0.1}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Blooms Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={bloomsDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        dataKey="value"
                      >
                        {bloomsDistribution.map((entry, index) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {bloomsDistribution.map((item) => (
                      <div key={item.name} className="flex items-center gap-1">
                        <div
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-xs">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* PSO Tab */}
        <TabsContent value="pso" className="mt-4">
          <div className="grid gap-4 md:grid-cols-3">
            {programSpecificOutcomes.map((pso) => (
              <Card key={pso.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{pso.number}</Badge>
                    <div className="text-right">
                      <span className={`text-lg font-bold ${pso.currentAttainment >= pso.targetAttainment ? 'text-success' : 'text-warning'}`}>
                        {pso.currentAttainment}%
                      </span>
                      <p className="text-xs text-muted-foreground">Target: {pso.targetAttainment}%</p>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{pso.title}</CardTitle>
                  <CardDescription>{pso.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress
                    value={(pso.currentAttainment / pso.targetAttainment) * 100}
                    className="mt-2"
                  />
                  <div className="flex justify-end mt-4 gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Course Outcomes Tab */}
        <TabsContent value="co" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Outcomes - {selectedSubject}</CardTitle>
              <CardDescription>
                Define and track course outcomes for each subject
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>CO</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Blooms Level</TableHead>
                    <TableHead className="text-center">Target</TableHead>
                    <TableHead className="text-center">Direct</TableHead>
                    <TableHead className="text-center">Indirect</TableHead>
                    <TableHead className="text-center">Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courseOutcomes.map((co) => (
                    <TableRow key={co.id}>
                      <TableCell className="font-mono font-medium">{co.number}</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm truncate">{co.description}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{co.bloomsLevel}</Badge>
                      </TableCell>
                      <TableCell className="text-center">{co.targetAttainment}%</TableCell>
                      <TableCell className="text-center">{co.directAttainment}%</TableCell>
                      <TableCell className="text-center">{co.indirectAttainment}%</TableCell>
                      <TableCell className="text-center">
                        <span className={`font-bold ${co.totalAttainment && co.totalAttainment >= co.targetAttainment ? 'text-success' : 'text-warning'}`}>
                          {co.totalAttainment}%
                        </span>
                      </TableCell>
                      <TableCell>
                        {co.totalAttainment && co.totalAttainment >= co.targetAttainment ? (
                          <Badge variant="success">Attained</Badge>
                        ) : (
                          <Badge variant="warning">Not Met</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CO-PO Mapping Tab */}
        <TabsContent value="mapping" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>CO-PO Mapping Matrix</CardTitle>
                  <CardDescription>
                    Correlation strength: High (3), Medium (2), Low (1)
                  </CardDescription>
                </div>
                <Button onClick={() => setShowMappingDialog(true)}>
                  <Map className="mr-2 h-4 w-4" />
                  Edit Mapping
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="sticky left-0 bg-background">CO</TableHead>
                      {programOutcomes.slice(0, 6).map((po) => (
                        <TableHead key={po.id} className="text-center">{po.number}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courseOutcomes.map((co) => (
                      <TableRow key={co.id}>
                        <TableCell className="font-mono font-medium sticky left-0 bg-background">
                          {co.number}
                        </TableCell>
                        {programOutcomes.slice(0, 6).map((po) => (
                          <TableCell key={po.id} className="text-center">
                            {getCorrelationBadge(coPoMapping[co.number]?.[po.number] || 0)}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                <span className="text-sm text-muted-foreground">Legend:</span>
                <Badge className="bg-success">High (3)</Badge>
                <Badge className="bg-warning">Medium (2)</Badge>
                <Badge variant="secondary">Low (1)</Badge>
                <span className="text-muted-foreground">-</span>
                <span className="text-sm text-muted-foreground">No mapping</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Attainment Tab */}
        <TabsContent value="attainment" className="space-y-4 mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>PO Attainment Overview</CardTitle>
                <CardDescription>
                  Direct and indirect assessment results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80">
                  <BarChart data={poAttainmentData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="po" type="category" className="text-xs" width={40} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="attainment" fill="hsl(var(--primary))" name="Attainment" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attainment Calculation</CardTitle>
                <CardDescription>
                  Formula and methodology for computing attainment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-lg border p-4">
                    <h4 className="font-semibold mb-2">Direct Attainment</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Calculated from internal assessments, end semester exams, and assignments
                    </p>
                    <div className="bg-muted p-2 rounded text-sm font-mono">
                      DA = (Students scoring ≥ 50% / Total students) × 100
                    </div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <h4 className="font-semibold mb-2">Indirect Attainment</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Calculated from exit surveys, alumni feedback, and employer feedback
                    </p>
                    <div className="bg-muted p-2 rounded text-sm font-mono">
                      IA = (Average Likert score / 5) × 100
                    </div>
                  </div>
                  <div className="rounded-lg border p-4 bg-primary/5">
                    <h4 className="font-semibold mb-2">Total Attainment</h4>
                    <div className="bg-muted p-2 rounded text-sm font-mono">
                      TA = (0.8 × DA) + (0.2 × IA)
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Mapping Edit Dialog */}
      <Dialog open={showMappingDialog} onOpenChange={setShowMappingDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit CO-PO Mapping</DialogTitle>
            <DialogDescription>
              Update the correlation strength between Course Outcomes and Program Outcomes
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>CO</TableHead>
                  {programOutcomes.slice(0, 6).map((po) => (
                    <TableHead key={po.id} className="text-center">{po.number}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {courseOutcomes.map((co) => (
                  <TableRow key={co.id}>
                    <TableCell className="font-mono">{co.number}</TableCell>
                    {programOutcomes.slice(0, 6).map((po) => (
                      <TableCell key={po.id} className="text-center">
                        <Select defaultValue="0">
                          <SelectTrigger className="w-20 mx-auto">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0">-</SelectItem>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="3">3</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMappingDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowMappingDialog(false)}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
