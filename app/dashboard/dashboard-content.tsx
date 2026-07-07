'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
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
  type ChartConfig,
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
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Users,
  GraduationCap,
  FileText,
  Building,
  Award,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Calendar,
  Target,
} from 'lucide-react';
import { DashboardStats } from '@/lib/types';
import { getDashboardStats } from '@/lib/dashboard-data';

const chartConfig = {
  score: { label: 'Score', color: 'hsl(var(--primary))' },
  completion: { label: 'Completion', color: 'hsl(var(--success))' },
  faculty: { label: 'Faculty', color: 'hsl(var(--chart-1))' },
  students: { label: 'Students', color: 'hsl(var(--chart-2))' },
} satisfies ChartConfig;

const COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--success))',
  'hsl(var(--warning))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

export function DashboardContent() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  useEffect(() => {
    async function fetchStats() {
      try {
        const data = await getDashboardStats('demo-college');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (!stats) {
    return <div>Failed to load dashboard data</div>;
  }

  const radarData = Object.entries(stats.criterion_scores).map(([key, value]) => ({
    criterion: `C${key}`,
    score: value,
    fullMark: 100,
  }));

  const upcomingTasks = [
    { task: 'Submit Criterion 1 evidence', due: '2024-01-15', priority: 'high' },
    { task: 'Update faculty publications', due: '2024-01-18', priority: 'medium' },
    { task: 'Review CO-PO mappings', due: '2024-01-20', priority: 'low' },
    { task: 'Upload placement data', due: '2024-01-22', priority: 'high' },
  ];

  const recentActivity = [
    { action: 'Document uploaded', user: 'Dr. Smith', time: '5 min ago', type: 'upload' },
    { action: 'Criterion 3 approved', user: 'IQAC Team', time: '1 hour ago', type: 'approval' },
    { action: 'Report generated', user: 'System', time: '2 hours ago', type: 'report' },
    { action: 'New faculty added', user: 'Admin', time: '3 hours ago', type: 'user' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            NBA Accreditation overview and analytics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="cse">Computer Science</SelectItem>
              <SelectItem value="ise">Information Science</SelectItem>
              <SelectItem value="ece">Electronics</SelectItem>
              <SelectItem value="eee">Electrical</SelectItem>
              <SelectItem value="me">Mechanical</SelectItem>
              <SelectItem value="ai">AI & ML</SelectItem>
              <SelectItem value="cs">Cyber Security</SelectItem>
              <SelectItem value="ds">Data Science</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Calendar className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accreditation Readiness</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-3xl font-bold text-primary">
                {stats.accreditation_readiness}%
              </div>
              <Badge variant="success" className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +2.5%
              </Badge>
            </div>
            <Progress value={stats.accreditation_readiness} className="mt-3" />
            <p className="mt-2 text-xs text-muted-foreground">
              Target: 75% for accreditation eligibility
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Criteria Completion</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-3xl font-bold text-success">
                {stats.criteria_completion}%
              </div>
              <Badge variant="success" className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +5.2%
              </Badge>
            </div>
            <Progress value={stats.criteria_completion} className="mt-3" />
            <p className="mt-2 text-xs text-muted-foreground">
              {stats.pending_actions} pending actions
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faculty Count</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.faculty_count}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Active faculty members
            </p>
            <div className="flex items-center gap-2 mt-3">
              <Badge variant="secondary">Ph.D: 32</Badge>
              <Badge variant="secondary">M.Tech: 13</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Student Strength</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.student_count.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Total enrolled students
            </p>
            <div className="flex items-center gap-2 mt-3">
              <Badge variant="outline">Placed: {stats.placements_count}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Readiness Trend */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Accreditation Readiness Trend</CardTitle>
            <CardDescription>
              Monthly progress towards accreditation goals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-72">
              <LineChart data={stats.monthly_trend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis domain={[0, 100]} className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Criterion Radar */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Criteria Performance</CardTitle>
            <CardDescription>
              Score by NBA criteria
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="criterion" className="text-xs" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Department Comparison & Activity */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Department Scores */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Department Comparison</CardTitle>
            <CardDescription>
              Accreditation readiness by department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <BarChart data={stats.department_comparison} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="name" type="category" className="text-xs" width={100} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions in your organization</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    {activity.type === 'upload' && <FileText className="h-4 w-4 text-primary" />}
                    {activity.type === 'approval' && <CheckCircle2 className="h-4 w-4 text-success" />}
                    {activity.type === 'report' && <BookOpen className="h-4 w-4 text-primary" />}
                    {activity.type === 'user' && <Users className="h-4 w-4 text-primary" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.user} - {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Documents</p>
                <p className="text-2xl font-bold">{stats.documents_uploaded}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Publications</p>
                <p className="text-2xl font-bold">{stats.publications_count}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Placements</p>
                <p className="text-2xl font-bold">{stats.placements_count}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Courses</p>
                <p className="text-2xl font-bold">87</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Upcoming Tasks</CardTitle>
              <CardDescription>Deadlines requiring attention</CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTasks.map((task, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        task.priority === 'high'
                          ? 'bg-destructive'
                          : task.priority === 'medium'
                          ? 'bg-warning'
                          : 'bg-muted-foreground'
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium">{task.task}</p>
                      <p className="text-xs text-muted-foreground">Due: {task.due}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Complete
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-48" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-40" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-7">
        <Skeleton className="lg:col-span-4 h-96" />
        <Skeleton className="lg:col-span-3 h-96" />
      </div>
    </div>
  );
}
