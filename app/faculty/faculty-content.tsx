'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import {
  Search,
  Plus,
  Filter,
  Download,
  Upload,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Award,
  BookOpen,
  GraduationCap,
  Briefcase,
  FileText,
  TrendingUp,
  Users,
  Building,
  Loader2,
  ClipboardList,
  Lightbulb,
  FlaskConical,
  ArrowRight,
} from 'lucide-react';

interface FacultyMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  qualification: string;
  specialization: string;
  experience: number;
  api_score: number;
  publications: number;
  patents: number;
  projects: number;
  profileImage?: string;
  status: 'active' | 'on_leave' | 'inactive';
  joining_date: string;
}

const DEPARTMENTS = ['Computer Science', 'Electronics', 'Mechanical', 'Civil'];

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  department: 'Computer Science',
  designation: '',
  qualification: '',
  specialization: '',
  experience: '0',
  publications: '0',
  patents: '0',
  projects: '0',
  status: 'active' as 'active' | 'on_leave' | 'inactive',
  joining_date: new Date().toISOString().slice(0, 10),
};

interface ApiBreakdown {
  experience: number;
  qualification: number;
  publications: number;
  patents: number;
  projects: number;
  total: number;
}

function calculateApiScore(input: {
  experience: number;
  qualification: string;
  publications: number;
  patents: number;
  projects: number;
}): ApiBreakdown {
  const experience = Math.min(input.experience * 10, 100);
  const isPhd = /ph\.?d/i.test(input.qualification);
  const isMtech = /m\.?tech|me/i.test(input.qualification);
  const qualification = isPhd ? 100 : isMtech ? 60 : 30;
  const publications = Math.min(input.publications * 8, 120);
  const patents = Math.min(input.patents * 15, 90);
  const projects = Math.min(input.projects * 10, 90);
  const total = Math.round(experience + qualification + publications + patents + projects);
  return { experience, qualification, publications, patents, projects, total };
}

export function FacultyContent() {
  const { toast } = useToast();
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyMember | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const fetchFaculty = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('faculty')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      toast({
        title: 'Failed to load faculty',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      setFaculty((data as FacultyMember[]) ?? []);
    }
    setLoading(false);
  }, [toast]);

  useEffect(() => {
    fetchFaculty();
  }, [fetchFaculty]);

  const filteredFaculty = faculty.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (f.specialization ?? '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment =
      selectedDepartment === 'all' || f.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const totalFaculty = faculty.length;
  const totalPhd = faculty.filter((f) => (f.qualification ?? '').includes('Ph.D')).length;
  const avgApiScore =
    totalFaculty > 0
      ? Math.round(faculty.reduce((acc, f) => acc + (f.api_score ?? 0), 0) / totalFaculty)
      : 0;
  const totalPublications = faculty.reduce((acc, f) => acc + (f.publications ?? 0), 0);
  const totalPatents = faculty.reduce((acc, f) => acc + (f.patents ?? 0), 0);

  const departmentStats = DEPARTMENTS.map((name) => {
    const deptFaculty = faculty.filter((f) => f.department === name);
    return {
      name,
      total: deptFaculty.length,
      phd: deptFaculty.filter((f) => (f.qualification ?? '').includes('Ph.D')).length,
      mtech: deptFaculty.filter((f) => (f.qualification ?? '').includes('M.Tech')).length,
      avgApi:
        deptFaculty.length > 0
          ? Math.round(deptFaculty.reduce((acc, f) => acc + (f.api_score ?? 0), 0) / deptFaculty.length)
          : 0,
    };
  });

  const handleAdd = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.designation.trim()) {
      toast({
        title: 'Missing fields',
        description: 'Name, email, and designation are required.',
        variant: 'destructive',
      });
      return;
    }
    setSaving(true);
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      department: form.department,
      designation: form.designation.trim(),
      qualification: form.qualification.trim(),
      specialization: form.specialization.trim(),
      experience: Number(form.experience) || 0,
      api_score: calculateApiScore({
        experience: Number(form.experience) || 0,
        qualification: form.qualification.trim(),
        publications: Number(form.publications) || 0,
        patents: Number(form.patents) || 0,
        projects: Number(form.projects) || 0,
      }).total,
      publications: Number(form.publications) || 0,
      patents: Number(form.patents) || 0,
      projects: Number(form.projects) || 0,
      status: form.status,
      joining_date: form.joining_date,
    };
    const { data, error } = await supabase
      .from('faculty')
      .insert(payload)
      .select()
      .single();
    setSaving(false);
    if (error) {
      toast({
        title: 'Failed to add faculty',
        description: error.message,
        variant: 'destructive',
      });
      return;
    }
    setFaculty((prev) => [data as FacultyMember, ...prev]);
    setForm(emptyForm);
    setShowAdd(false);
    toast({
      title: 'Faculty added',
      description: `${payload.name} has been added to ${payload.department}.`,
    });
  };

  const handleDelete = async (member: FacultyMember) => {
    const { error } = await supabase.from('faculty').delete().eq('id', member.id);
    if (error) {
      toast({
        title: 'Failed to delete',
        description: error.message,
        variant: 'destructive',
      });
      return;
    }
    setFaculty((prev) => prev.filter((f) => f.id !== member.id));
    setShowDetails(false);
    toast({
      title: 'Faculty removed',
      description: `${member.name} has been removed.`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Faculty Management</h1>
          <p className="text-muted-foreground">
            Manage faculty profiles, qualifications, and API scores
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => { setForm(emptyForm); setShowAdd(true); }}>
            <Plus className="mr-2 h-4 w-4" />
            Add Faculty
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Faculty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{loading ? '-' : totalFaculty}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Active members</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Ph.D Holders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-success" />
              <div className="text-3xl font-bold">{loading ? '-' : totalPhd}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {totalFaculty > 0 ? Math.round((totalPhd / totalFaculty) * 100) : 0}% qualified
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. API Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-warning" />
              <div className="text-3xl font-bold">{loading ? '-' : avgApiScore}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Target: 350</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Publications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{loading ? '-' : totalPublications}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Total research papers</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Patents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-success" />
              <div className="text-3xl font-bold">{loading ? '-' : totalPatents}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Filed & granted</p>
          </CardContent>
        </Card>
      </div>

      {/* Criterion 5 Quick Links */}
      <Card className="border-2 border-primary/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2"><ClipboardList className="h-5 w-5 text-primary" />NBA Criterion 5 — Faculty Evaluation (100 marks)</CardTitle>
              <CardDescription>Click any sub-criteria below to enter data and view scores</CardDescription>
            </div>
            <Link href="/criterion5">
              <Button variant="outline" size="sm">Open Criterion 5 <ArrowRight className="ml-1 h-4 w-4" /></Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { key: '5.1', title: 'Student-Faculty Ratio', marks: 20, icon: Users, desc: 'SFR calculation' },
              { key: '5.2', title: 'Faculty Cadre Proportion', marks: 15, icon: ClipboardList, desc: 'Prof / Assoc / Asst' },
              { key: '5.3', title: 'Faculty Qualification', marks: 20, icon: GraduationCap, desc: 'PhD percentage' },
              { key: '5.4', title: 'Faculty Retention', marks: 15, icon: TrendingUp, desc: 'Retention rate' },
              { key: '5.5', title: 'Innovations by Faculty', marks: 10, icon: Lightbulb, desc: 'Teaching innovations' },
              { key: '5.6', title: 'Faculty Development Programs', marks: 10, icon: BookOpen, desc: 'FDPs & STTPs' },
              { key: '5.7', title: 'Research & Development', marks: 10, icon: FlaskConical, desc: 'Publications & projects' },
            ].map((item) => (
              <Link key={item.key} href={`/criterion5`} className="group">
                <div className="rounded-lg border p-4 hover:border-primary hover:shadow-md transition-all cursor-pointer h-full">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                      <item.icon className="h-4 w-4 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">{item.marks} marks</Badge>
                  </div>
                  <p className="text-sm font-semibold">{item.key} {item.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                  <p className="text-xs text-primary mt-2 group-hover:underline">Enter data →</p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Department Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Department-wise Distribution</CardTitle>
          <CardDescription>Faculty strength and qualifications by department</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            {departmentStats.map((dept) => (
              <div
                key={dept.name}
                className="rounded-lg border p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{dept.name}</h4>
                  <Badge variant="secondary">{dept.total}</Badge>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Ph.D</span>
                    <span className="font-medium">{dept.phd}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">M.Tech</span>
                    <span className="font-medium">{dept.mtech}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Avg. API</span>
                    <span className="font-medium">{dept.avgApi}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Faculty Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Faculty Directory</CardTitle>
              <CardDescription>
                Complete list of faculty members with profiles
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search faculty..."
                  className="pl-8 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {DEPARTMENTS.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12 text-muted-foreground">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading faculty...
            </div>
          ) : filteredFaculty.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Users className="h-12 w-12 mb-2" />
              <p>No faculty found. Click "Add Faculty" to create one.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Faculty Member</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Designation</TableHead>
                  <TableHead>Qualification</TableHead>
                  <TableHead className="text-center">Exp.</TableHead>
                  <TableHead className="text-center">API Score</TableHead>
                  <TableHead className="text-center">Publications</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFaculty.map((f) => (
                  <TableRow key={f.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={f.profileImage} />
                          <AvatarFallback>
                            {f.name.split(' ').map((n) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{f.name}</p>
                          <p className="text-xs text-muted-foreground">{f.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{f.department}</TableCell>
                    <TableCell>{f.designation}</TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <p className="text-sm truncate">{f.qualification}</p>
                        <p className="text-xs text-muted-foreground">{f.specialization}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{f.experience} yrs</TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className={`font-bold ${
                            f.api_score >= 350
                              ? 'text-success'
                              : f.api_score >= 300
                              ? 'text-warning'
                              : 'text-destructive'
                          }`}
                        >
                          {f.api_score}
                        </span>
                        <Progress
                          value={Math.min((f.api_score / 500) * 100, 100)}
                          className="w-16 h-1"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{f.publications}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          f.status === 'active'
                            ? 'success'
                            : f.status === 'on_leave'
                            ? 'warning'
                            : 'secondary'
                        }
                      >
                        {f.status === 'active'
                          ? 'Active'
                          : f.status === 'on_leave'
                          ? 'On Leave'
                          : 'Inactive'}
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
                          <DropdownMenuItem onClick={() => {
                            setSelectedFaculty(f);
                            setShowDetails(true);
                          }}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            API Calculator
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(f)}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add Faculty Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Faculty</DialogTitle>
            <DialogDescription>
              Enter the faculty member's details. They will appear in the directory immediately.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Dr. Jane Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane.doe@college.edu"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  placeholder="+91 9876543210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department *</Label>
                <Select
                  value={form.department}
                  onValueChange={(v) => setForm({ ...form, department: v })}
                >
                  <SelectTrigger id="department">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="designation">Designation *</Label>
                <Input
                  id="designation"
                  placeholder="Assistant Professor"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="qualification">Qualification</Label>
                <Input
                  id="qualification"
                  placeholder="Ph.D (Computer Science)"
                  value={form.qualification}
                  onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Input
                  id="specialization"
                  placeholder="Machine Learning"
                  value={form.specialization}
                  onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="joining_date">Joining Date</Label>
                <Input
                  id="joining_date"
                  type="date"
                  value={form.joining_date}
                  onChange={(e) => setForm({ ...form, joining_date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Experience (years)</Label>
                <Input
                  id="experience"
                  type="number"
                  min="0"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="publications">Publications</Label>
                <Input
                  id="publications"
                  type="number"
                  min="0"
                  value={form.publications}
                  onChange={(e) => setForm({ ...form, publications: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patents">Patents</Label>
                <Input
                  id="patents"
                  type="number"
                  min="0"
                  value={form.patents}
                  onChange={(e) => setForm({ ...form, patents: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projects">Projects</Label>
                <Input
                  id="projects"
                  type="number"
                  min="0"
                  value={form.projects}
                  onChange={(e) => setForm({ ...form, projects: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => setForm({ ...form, status: v as typeof form.status })}
                >
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="on_leave">On Leave</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {(() => {
              const breakdown = calculateApiScore({
                experience: Number(form.experience) || 0,
                qualification: form.qualification.trim(),
                publications: Number(form.publications) || 0,
                patents: Number(form.patents) || 0,
                projects: Number(form.projects) || 0,
              });
              return (
                <div className="rounded-lg border bg-muted/30 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium flex items-center gap-1.5">
                        <TrendingUp className="h-4 w-4" />
                        Auto-calculated API Score
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Computed from experience, qualification, publications, patents & projects
                      </p>
                    </div>
                    <span className={`text-2xl font-bold ${breakdown.total >= 350 ? 'text-success' : breakdown.total >= 250 ? 'text-warning' : 'text-destructive'}`}>
                      {breakdown.total}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 text-center text-xs">
                    <div>
                      <p className="font-semibold">{breakdown.experience}</p>
                      <p className="text-muted-foreground">Experience</p>
                    </div>
                    <div>
                      <p className="font-semibold">{breakdown.qualification}</p>
                      <p className="text-muted-foreground">Qualification</p>
                    </div>
                    <div>
                      <p className="font-semibold">{breakdown.publications}</p>
                      <p className="text-muted-foreground">Publications</p>
                    </div>
                    <div>
                      <p className="font-semibold">{breakdown.patents}</p>
                      <p className="text-muted-foreground">Patents</p>
                    </div>
                    <div>
                      <p className="font-semibold">{breakdown.projects}</p>
                      <p className="text-muted-foreground">Projects</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Faculty
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Faculty Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedFaculty && (
            <>
              <DialogHeader>
                <DialogTitle>Faculty Profile</DialogTitle>
                <DialogDescription>
                  Detailed information and performance metrics
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                {/* Profile Header */}
                <div className="flex items-start gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={selectedFaculty.profileImage} />
                    <AvatarFallback className="text-2xl">
                      {selectedFaculty.name.split(' ').map((n) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold">{selectedFaculty.name}</h2>
                    <p className="text-muted-foreground">{selectedFaculty.designation}</p>
                    <p className="text-sm text-muted-foreground">{selectedFaculty.department}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-4 w-4" />
                        {selectedFaculty.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-4 w-4" />
                        {selectedFaculty.phone}
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant={
                      selectedFaculty.status === 'active'
                        ? 'success'
                        : selectedFaculty.status === 'on_leave'
                        ? 'warning'
                        : 'secondary'
                    }
                  >
                    {selectedFaculty.status}
                  </Badge>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <p className="text-2xl font-bold">{selectedFaculty.experience}</p>
                    <p className="text-xs text-muted-foreground">Years Exp.</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <p className={`text-2xl font-bold ${selectedFaculty.api_score >= 350 ? 'text-success' : 'text-warning'}`}>
                      {selectedFaculty.api_score}
                    </p>
                    <p className="text-xs text-muted-foreground">API Score</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <p className="text-2xl font-bold">{selectedFaculty.publications}</p>
                    <p className="text-xs text-muted-foreground">Publications</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <p className="text-2xl font-bold">{selectedFaculty.patents}</p>
                    <p className="text-xs text-muted-foreground">Patents</p>
                  </div>
                </div>

                {/* Detailed Tabs */}
                <Tabs defaultValue="overview">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="publications">Publications</TabsTrigger>
                    <TabsTrigger value="projects">Projects</TabsTrigger>
                    <TabsTrigger value="api">API Score</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="space-y-4 pt-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Qualification</p>
                        <p className="text-sm">{selectedFaculty.qualification}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Specialization</p>
                        <p className="text-sm">{selectedFaculty.specialization}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Joining Date</p>
                        <p className="text-sm">{selectedFaculty.joining_date}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Teaching Experience</p>
                        <p className="text-sm">{selectedFaculty.experience} years</p>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="publications" className="pt-4">
                    <div className="text-center py-8 text-muted-foreground">
                      <BookOpen className="h-12 w-12 mx-auto mb-2" />
                      <p>{selectedFaculty.publications} publications recorded</p>
                    </div>
                  </TabsContent>
                  <TabsContent value="projects" className="pt-4">
                    <div className="text-center py-8 text-muted-foreground">
                      <Briefcase className="h-12 w-12 mx-auto mb-2" />
                      <p>{selectedFaculty.projects} projects completed</p>
                    </div>
                  </TabsContent>
                  <TabsContent value="api" className="space-y-4 pt-4">
                    {(() => {
                      const breakdown = calculateApiScore({
                        experience: selectedFaculty.experience,
                        qualification: selectedFaculty.qualification,
                        publications: selectedFaculty.publications,
                        patents: selectedFaculty.patents,
                        projects: selectedFaculty.projects,
                      });
                      const rows = [
                        { label: 'Teaching Experience', value: breakdown.experience, max: 100, hint: '10 pts per year (max 100)' },
                        { label: 'Qualification', value: breakdown.qualification, max: 100, hint: breakdown.qualification === 100 ? 'Ph.D' : breakdown.qualification === 60 ? 'M.Tech / ME' : 'Other degree' },
                        { label: 'Publications', value: breakdown.publications, max: 120, hint: '8 pts per paper (max 120)' },
                        { label: 'Patents', value: breakdown.patents, max: 90, hint: '15 pts per patent (max 90)' },
                        { label: 'Projects', value: breakdown.projects, max: 90, hint: '10 pts per project (max 90)' },
                      ];
                      return (
                        <>
                          <div className="flex items-center justify-between rounded-lg border bg-muted/30 p-4">
                            <div>
                              <p className="text-sm font-medium">Overall API Score</p>
                              <p className="text-xs text-muted-foreground">Auto-calculated from faculty details</p>
                            </div>
                            <span className={`text-3xl font-bold ${breakdown.total >= 350 ? 'text-success' : breakdown.total >= 250 ? 'text-warning' : 'text-destructive'}`}>
                              {breakdown.total}
                            </span>
                          </div>
                          <div className="space-y-3">
                            {rows.map((r) => (
                              <div key={r.label} className="space-y-1">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="font-medium">{r.label}</span>
                                  <span className="text-muted-foreground">{r.value} / {r.max}</span>
                                </div>
                                <Progress value={(r.value / r.max) * 100} className="h-2" />
                                <p className="text-xs text-muted-foreground">{r.hint}</p>
                              </div>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </TabsContent>
                </Tabs>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowDetails(false)}>
                  Close
                </Button>
                <Button variant="destructive" onClick={() => handleDelete(selectedFaculty)}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
