'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
  ComposedChart,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Users,
  GraduationCap,
  Building,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Download,
  BarChart3,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

const placementTrends = [
  { year: '2019', placed: 180, total: 250, avgPackage: 4.5 },
  { year: '2020', placed: 210, total: 280, avgPackage: 5.2 },
  { year: '2021', placed: 245, total: 320, avgPackage: 6.8 },
  { year: '2022', placed: 298, total: 380, avgPackage: 8.5 },
  { year: '2023', placed: 345, total: 420, avgPackage: 10.2 },
  { year: '2024', placed: 312, total: 400, avgPackage: 12.5 },
];

const publicationTrends = [
  { year: '2019', journals: 25, conferences: 40, citations: 120 },
  { year: '2020', journals: 32, conferences: 45, citations: 180 },
  { year: '2021', journals: 48, conferences: 52, citations: 280 },
  { year: '2022', journals: 65, conferences: 58, citations: 420 },
  { year: '2023', journals: 78, conferences: 70, citations: 580 },
  { year: '2024', journals: 89, conferences: 85, citations: 720 },
];

const departmentComparison = [
  { department: 'CSE', poAttainment: 72, placement: 85, publications: 45, projects: 12 },
  { department: 'ECE', poAttainment: 68, placement: 78, publications: 38, projects: 8 },
  { department: 'ME', poAttainment: 65, placement: 72, publications: 32, projects: 10 },
  { department: 'CE', poAttainment: 70, placement: 68, publications: 28, projects: 6 },
  { department: 'EE', poAttainment: 67, placement: 75, publications: 35, projects: 7 },
];

const studentPerformance = [
  { semester: 'Sem 1', cgpa: 7.5, attendance: 92, passPercent: 98 },
  { semester: 'Sem 2', cgpa: 7.8, attendance: 90, passPercent: 96 },
  { semester: 'Sem 3', cgpa: 8.0, attendance: 88, passPercent: 94 },
  { semester: 'Sem 4', cgpa: 8.2, attendance: 91, passPercent: 95 },
  { semester: 'Sem 5', cgpa: 8.1, attendance: 85, passPercent: 92 },
  { semester: 'Sem 6', cgpa: 8.3, attendance: 89, passPercent: 94 },
];

const accreditationReadiness = [
  { criterion: 'C1', current: 85, target: 100, gap: 15 },
  { criterion: 'C2', current: 90, target: 100, gap: 10 },
  { criterion: 'C3', current: 65, target: 100, gap: 35 },
  { criterion: 'C4', current: 70, target: 100, gap: 30 },
  { criterion: 'C5', current: 78, target: 100, gap: 22 },
  { criterion: 'C6', current: 82, target: 100, gap: 18 },
  { criterion: 'C7', current: 75, target: 100, gap: 25 },
];

const topRecruiters = [
  { company: 'Google', count: 12, avgPackage: 25 },
  { company: 'Microsoft', count: 18, avgPackage: 22 },
  { company: 'Amazon', count: 22, avgPackage: 18 },
  { company: 'TCS', count: 45, avgPackage: 7 },
  { company: 'Infosys', count: 52, avgPackage: 6.5 },
];

const chartConfig = {
  placed: { label: 'Placed', color: 'hsl(var(--primary))' },
  total: { label: 'Total', color: 'hsl(var(--muted-foreground))' },
  journals: { label: 'Journals', color: 'hsl(var(--primary))' },
  conferences: { label: 'Conferences', color: 'hsl(var(--success))' },
  citations: { label: 'Citations', color: 'hsl(var(--warning))' },
} as const;

const COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--success))',
  'hsl(var(--warning))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

export function AnalyticsContent() {
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const kpiCards = [
    {
      title: 'Placement Rate',
      value: '78%',
      change: '+5.2%',
      trend: 'up',
      icon: Briefcase,
      color: 'text-success',
    },
    {
      title: 'Avg. Package (LPA)',
      value: '12.5',
      change: '+2.3',
      trend: 'up',
      icon: Award,
      color: 'text-primary',
    },
    {
      title: 'Publications',
      value: '174',
      change: '+26',
      trend: 'up',
      icon: BookOpen,
      color: 'text-success',
    },
    {
      title: 'PO Attainment',
      value: '71%',
      change: '+3.5%',
      trend: 'up',
      icon: Target,
      color: 'text-warning',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & BI</h1>
          <p className="text-muted-foreground">
            Comprehensive analytics and insights for NBA accreditation
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {['2024', '2023', '2022', '2021'].map((year) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="cse">Computer Science</SelectItem>
              <SelectItem value="ece">Electronics</SelectItem>
              <SelectItem value="mech">Mechanical</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center justify-between">
                {kpi.title}
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <div className="text-3xl font-bold">{kpi.value}</div>
                <Badge
                  variant={kpi.trend === 'up' ? 'success' : 'destructive'}
                  className="flex items-center gap-1"
                >
                  {kpi.trend === 'up' ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {kpi.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="placement">
        <TabsList>
          <TabsTrigger value="placement">Placement Analytics</TabsTrigger>
          <TabsTrigger value="publications">Publications</TabsTrigger>
          <TabsTrigger value="performance">Student Performance</TabsTrigger>
          <TabsTrigger value="accreditation">Accreditation</TabsTrigger>
          <TabsTrigger value="comparison">Department Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="placement" className="space-y-4 mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Placement Trends</CardTitle>
                <CardDescription>Year-wise placement statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80">
                  <ComposedChart data={placementTrends}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="year" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar yAxisId="left" dataKey="placed" fill="hsl(var(--primary))" name="Placed" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="total" fill="hsl(var(--muted-foreground))" name="Total" radius={[4, 4, 0, 0]} />
                    <Line yAxisId="right" type="monotone" dataKey="avgPackage" stroke="hsl(var(--success))" strokeWidth={2} name="Avg Package (LPA)" />
                  </ComposedChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Recruiters</CardTitle>
                <CardDescription>Companies with highest hiring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topRecruiters.map((recruiter, index) => (
                    <div
                      key={recruiter.company}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{recruiter.company}</p>
                          <p className="text-xs text-muted-foreground">
                            {recruiter.count} students
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-success">
                          {recruiter.avgPackage} LPA
                        </p>
                        <p className="text-xs text-muted-foreground">Avg. Package</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="publications" className="mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Publication Trends</CardTitle>
                <CardDescription>Research output over years</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80">
                  <AreaChart data={publicationTrends}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area type="monotone" dataKey="journals" stackId="1" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} name="Journals" />
                    <Area type="monotone" dataKey="conferences" stackId="1" stroke="hsl(var(--success))" fill="hsl(var(--success))" fillOpacity={0.6} name="Conferences" />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Citation Trend</CardTitle>
                <CardDescription>Total citations received</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80">
                  <LineChart data={publicationTrends}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="citations" stroke="hsl(var(--warning))" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Semester Performance</CardTitle>
                <CardDescription>CGPA and attendance trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80">
                  <LineChart data={studentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="semester" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line type="monotone" dataKey="cgpa" stroke="hsl(var(--primary))" strokeWidth={2} name="CGPA" />
                    <Line type="monotone" dataKey="attendance" stroke="hsl(var(--success))" strokeWidth={2} name="Attendance %" />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pass Percentage</CardTitle>
                <CardDescription>Examination results by semester</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80">
                  <BarChart data={studentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="semester" />
                    <YAxis domain={[0, 100]} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="passPercent" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} name="Pass %" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="accreditation" className="mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Criterion-wise Readiness</CardTitle>
                <CardDescription>NBA criteria completion status</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-80">
                  <BarChart data={accreditationReadiness} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="criterion" type="category" width={40} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="current" fill="hsl(var(--primary))" name="Current" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="gap" fill="hsl(var(--destructive))" name="Gap" fillOpacity={0.3} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Readiness Radar</CardTitle>
                <CardDescription>Multi-dimensional accreditation readiness</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={320}>
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    outerRadius="70%"
                    data={accreditationReadiness}
                  >
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="criterion" />
                    <PolarRadiusAxis domain={[0, 100]} />
                    <Radar
                      name="Current"
                      dataKey="current"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.5}
                    />
                    <Radar
                      name="Target"
                      dataKey="target"
                      stroke="hsl(var(--success))"
                      fill="hsl(var(--success))"
                      fillOpacity={0.1}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Department Comparison</CardTitle>
              <CardDescription>Comparative analysis across departments</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-96">
                <BarChart data={departmentComparison}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="department" />
                  <YAxis domain={[0, 100]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="poAttainment" fill="hsl(var(--primary))" name="PO Attainment %" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="placement" fill="hsl(var(--success))" name="Placement %" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ChartContainer>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {departmentComparison.map((dept) => (
                  <div key={dept.department} className="rounded-lg border p-4">
                    <p className="font-medium">{dept.department}</p>
                    <div className="mt-2 space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">PO Att:</span>
                        <span className="font-medium">{dept.poAttainment}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Placement:</span>
                        <span className="font-medium">{dept.placement}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Publications:</span>
                        <span className="font-medium">{dept.publications}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Projects:</span>
                        <span className="font-medium">{dept.projects}</span>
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
