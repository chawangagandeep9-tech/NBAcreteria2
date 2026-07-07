'use client';

import { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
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
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Search,
  Plus,
  Filter,
  Download,
  Upload,
  MoreVertical,
  Eye,
  Edit,
  Mail,
  GraduationCap,
  TrendingUp,
  Users,
  Briefcase,
  Building,
  Award,
  BookOpen,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  program: string;
  semester: number;
  section: string;
  admissionNumber: string;
  cgpa: number;
  sgpa: number;
  attendance: number;
  backlogs: number;
  status: 'active' | 'detained' | 'discontinued' | 'completed';
  internship?: string;
  placement?: { company: string; package: number };
  profileImage?: string;
}

const studentsData: Student[] = [
  { id: '1', name: 'Rahul Sharma', email: 'rahul.sharma@student.edu', phone: '+91 9876543220', department: 'Computer Science', program: 'B.Tech CSE', semester: 6, section: 'A', admissionNumber: 'CSE2021001', cgpa: 8.5, sgpa: 8.7, attendance: 92, backlogs: 0, status: 'active', internship: 'Google', placement: { company: 'Microsoft', package: 18 } },
  { id: '2', name: 'Priya Patel', email: 'priya.patel@student.edu', phone: '+91 9876543221', department: 'Computer Science', program: 'B.Tech CSE', semester: 6, section: 'A', admissionNumber: 'CSE2021002', cgpa: 9.1, sgpa: 9.2, attendance: 95, backlogs: 0, status: 'active', placement: { company: 'Amazon', package: 22 } },
  { id: '3', name: 'Amit Kumar', email: 'amit.kumar@student.edu', phone: '+91 9876543222', department: 'Electronics', program: 'B.Tech ECE', semester: 6, section: 'B', admissionNumber: 'ECE2021015', cgpa: 7.8, sgpa: 8.0, attendance: 88, backlogs: 1, status: 'active', internship: 'Intel' },
  { id: '4', name: 'Sneha Reddy', email: 'sneha.reddy@student.edu', phone: '+91 9876543223', department: 'Computer Science', program: 'B.Tech CSE', semester: 6, section: 'B', admissionNumber: 'CSE2021003', cgpa: 8.9, sgpa: 9.0, attendance: 94, backlogs: 0, status: 'active', placement: { company: 'Google', package: 25 } },
  { id: '5', name: 'Vijay Singh', email: 'vijay.singh@student.edu', phone: '+91 9876543224', department: 'Mechanical', program: 'B.Tech ME', semester: 6, section: 'A', admissionNumber: 'MEC2021008', cgpa: 7.2, sgpa: 7.5, attendance: 75, backlogs: 2, status: 'detained' },
  { id: '6', name: 'Anjali Nair', email: 'anjali.nair@student.edu', phone: '+91 9876543225', department: 'Electronics', program: 'B.Tech ECE', semester: 8, section: 'A', admissionNumber: 'ECE2020001', cgpa: 8.6, sgpa: 8.8, attendance: 91, backlogs: 0, status: 'completed', placement: { company: 'Qualcomm', package: 16 } },
];

const placementStats = [
  { year: '2020', placed: 245, total: 320, avgPackage: 6.5 },
  { year: '2021', placed: 278, total: 350, avgPackage: 7.2 },
  { year: '2022', placed: 312, total: 380, avgPackage: 8.5 },
  { year: '2023', placed: 345, total: 400, avgPackage: 10.2 },
  { year: '2024', placed: 289, total: 420, avgPackage: 12.5 },
];

const cgpaDistribution = [
  { range: '9.0+', count: 45, color: 'hsl(var(--success))' },
  { range: '8.0-8.99', count: 120, color: 'hsl(var(--primary))' },
  { range: '7.0-7.99', count: 180, color: 'hsl(var(--warning))' },
  { range: '6.0-6.99', count: 85, color: 'hsl(var(--chart-4))' },
  { range: '< 6.0', count: 30, color: 'hsl(var(--destructive))' },
];

export function StudentsContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [students, setStudents] = useState<Student[]>(studentsData);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Computer Science',
    program: 'B.Tech CSE',
    semester: '1',
    section: 'A',
    admissionNumber: '',
    cgpa: '',
    attendance: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleExport = () => {
    const exportData = students.map((s) => ({
      Name: s.name,
      Email: s.email,
      Phone: s.phone,
      Department: s.department,
      Program: s.program,
      Semester: s.semester,
      Section: s.section,
      AdmissionNumber: s.admissionNumber,
      CGPA: s.cgpa,
      SGPA: s.sgpa,
      Attendance: s.attendance,
      Backlogs: s.backlogs,
      Status: s.status,
      Internship: s.internship || '',
      PlacementCompany: s.placement?.company || '',
      PlacementPackage: s.placement?.package || '',
    }));
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students');
    XLSX.writeFile(wb, 'students.xlsx');
    toast({ title: 'Export successful', description: `${students.length} students exported to students.xlsx` });
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target?.result as ArrayBuffer);
        const wb = XLSX.read(data, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws);
        const imported: Student[] = rows.map((row, idx) => ({
          id: `import-${Date.now()}-${idx}`,
          name: String(row.Name ?? row.name ?? ''),
          email: String(row.Email ?? row.email ?? ''),
          phone: String(row.Phone ?? row.phone ?? ''),
          department: String(row.Department ?? row.department ?? 'Computer Science'),
          program: String(row.Program ?? row.program ?? 'B.Tech'),
          semester: Number(row.Semester ?? row.semester ?? 1),
          section: String(row.Section ?? row.section ?? 'A'),
          admissionNumber: String(row.AdmissionNumber ?? row.admissionNumber ?? ''),
          cgpa: Number(row.CGPA ?? row.cgpa ?? 0),
          sgpa: Number(row.SGPA ?? row.sgpa ?? 0),
          attendance: Number(row.Attendance ?? row.attendance ?? 0),
          backlogs: Number(row.Backlogs ?? row.backlogs ?? 0),
          status: (String(row.Status ?? row.status ?? 'active') as Student['status']),
          internship: row.Internship ? String(row.Internship) : undefined,
          placement: row.PlacementCompany ? { company: String(row.PlacementCompany), package: Number(row.PlacementPackage ?? 0) } : undefined,
        }));
        setStudents((prev) => [...prev, ...imported]);
        toast({ title: 'Import successful', description: `${imported.length} students imported from ${file.name}` });
      } catch {
        toast({ title: 'Import failed', description: 'Could not read the Excel file. Please check the format.', variant: 'destructive' });
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email || !newStudent.admissionNumber) {
      toast({ title: 'Missing fields', description: 'Name, email, and admission number are required.', variant: 'destructive' });
      return;
    }
    const student: Student = {
      id: `new-${Date.now()}`,
      name: newStudent.name,
      email: newStudent.email,
      phone: newStudent.phone || '+91 ',
      department: newStudent.department,
      program: newStudent.program,
      semester: Number(newStudent.semester),
      section: newStudent.section,
      admissionNumber: newStudent.admissionNumber,
      cgpa: Number(newStudent.cgpa) || 0,
      sgpa: Number(newStudent.cgpa) || 0,
      attendance: Number(newStudent.attendance) || 0,
      backlogs: 0,
      status: 'active',
    };
    setStudents((prev) => [student, ...prev]);
    toast({ title: 'Student added', description: `${student.name} has been added to the directory.` });
    setNewStudent({ name: '', email: '', phone: '', department: 'Computer Science', program: 'B.Tech CSE', semester: '1', section: 'A', admissionNumber: '', cgpa: '', attendance: '' });
    setAddDialogOpen(false);
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.admissionNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || student.department === selectedDepartment;
    const matchesSemester = selectedSemester === 'all' || student.semester.toString() === selectedSemester;
    return matchesSearch && matchesDepartment && matchesSemester;
  });

  const totalStudents = students.length;
  const avgCgpa = totalStudents > 0 ? (students.reduce((acc, s) => acc + s.cgpa, 0) / totalStudents).toFixed(2) : '0.00';
  const placedCount = students.filter(s => s.placement).length;
  const avgAttendance = totalStudents > 0 ? Math.round(students.reduce((acc, s) => acc + s.attendance, 0) / totalStudents) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Student Management</h1>
          <p className="text-muted-foreground">
            Academic records, placements, internships, and achievements
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input ref={fileInputRef} type="file" accept=".xlsx,.xls" onChange={handleImport} className="hidden" />
          <Button variant="outline" onClick={handleImportClick}>
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Student
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Student</DialogTitle>
                <DialogDescription>Enter the student details below. Fields marked with * are required.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="e.g. Rahul Sharma" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} placeholder="e.g. rahul.sharma@student.edu" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" value={newStudent.phone} onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })} placeholder="e.g. +91 9876543210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admission">Admission Number *</Label>
                  <Input id="admission" value={newStudent.admissionNumber} onChange={(e) => setNewStudent({ ...newStudent, admissionNumber: e.target.value })} placeholder="e.g. CSE2021001" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select value={newStudent.department} onValueChange={(v) => setNewStudent({ ...newStudent, department: v })}>
                    <SelectTrigger id="department"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Mechanical">Mechanical</SelectItem>
                      <SelectItem value="Electrical">Electrical</SelectItem>
                      <SelectItem value="AI & ML">AI & ML</SelectItem>
                      <SelectItem value="Cyber Security">Cyber Security</SelectItem>
                      <SelectItem value="Data Science">Data Science</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="program">Program</Label>
                  <Input id="program" value={newStudent.program} onChange={(e) => setNewStudent({ ...newStudent, program: e.target.value })} placeholder="e.g. B.Tech CSE" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="semester">Semester</Label>
                  <Select value={newStudent.semester} onValueChange={(v) => setNewStudent({ ...newStudent, semester: v })}>
                    <SelectTrigger id="semester"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {[...Array(8)].map((_, i) => (<SelectItem key={i} value={(i + 1).toString()}>{i + 1}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="section">Section</Label>
                  <Select value={newStudent.section} onValueChange={(v) => setNewStudent({ ...newStudent, section: v })}>
                    <SelectTrigger id="section"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['A', 'B', 'C', 'D'].map((sec) => (<SelectItem key={sec} value={sec}>{sec}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cgpa">CGPA</Label>
                  <Input id="cgpa" type="number" step="0.01" min="0" max="10" value={newStudent.cgpa} onChange={(e) => setNewStudent({ ...newStudent, cgpa: e.target.value })} placeholder="e.g. 8.5" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="attendance">Attendance %</Label>
                  <Input id="attendance" type="number" min="0" max="100" value={newStudent.attendance} onChange={(e) => setNewStudent({ ...newStudent, attendance: e.target.value })} placeholder="e.g. 92" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddStudent}>Add Student</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{totalStudents}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Active enrollment</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. CGPA</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <div className="text-3xl font-bold">{avgCgpa}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Academic performance</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Placements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{placedCount}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Students placed</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-warning" />
              <div className="text-3xl font-bold">{avgAttendance}%</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Overall attendance</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Internship</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Building className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">
                {students.filter(s => s.internship).length}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Active interns</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="directory">
        <TabsList>
          <TabsTrigger value="directory">Directory</TabsTrigger>
          <TabsTrigger value="placements">Placements</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle>Student Directory</CardTitle>
                  <CardDescription>Complete student records with academic information</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search students..."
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
                      <SelectItem value="Computer Science">CSE</SelectItem>
                      <SelectItem value="Electronics">ECE</SelectItem>
                      <SelectItem value="Mechanical">ME</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Semester" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      {[...Array(8)].map((_, i) => (
                        <SelectItem key={i} value={(i + 1).toString()}>{i + 1}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Sem/Sec</TableHead>
                    <TableHead className="text-center">CGPA</TableHead>
                    <TableHead className="text-center">Attendance</TableHead>
                    <TableHead className="text-center">Backlogs</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={student.profileImage} />
                            <AvatarFallback>
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-xs text-muted-foreground">{student.admissionNumber}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{student.program}</p>
                          <p className="text-xs text-muted-foreground">{student.department}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {student.semester}/{student.section}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className={`font-bold ${student.cgpa >= 8 ? 'text-success' : student.cgpa >= 7 ? 'text-primary' : 'text-warning'}`}>
                          {student.cgpa.toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex flex-col items-center gap-1">
                          <span className={`text-sm ${student.attendance >= 75 ? 'text-success' : 'text-destructive'}`}>
                            {student.attendance}%
                          </span>
                          <Progress value={student.attendance} className="w-16 h-1" />
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {student.backlogs > 0 ? (
                          <Badge variant="destructive">{student.backlogs}</Badge>
                        ) : (
                          <Badge variant="success">0</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            student.status === 'active' ? 'success' :
                            student.status === 'completed' ? 'secondary' :
                            student.status === 'detained' ? 'destructive' : 'warning'
                          }
                        >
                          {student.status}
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
                              <Eye className="mr-2 h-4 w-4" />View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="mr-2 h-4 w-4" />Send Email
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <BookOpen className="mr-2 h-4 w-4" />Academic Records
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="placements" className="mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Placement Trends</CardTitle>
                <CardDescription>Year-wise placement statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{}} className="h-80">
                  <BarChart data={placementStats}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="year" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar yAxisId="left" dataKey="placed" fill="hsl(var(--primary))" name="Placed" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="total" fill="hsl(var(--muted-foreground))" name="Total" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Package Trends</CardTitle>
                <CardDescription>Average package in LPA</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{}} className="h-80">
                  <LineChart data={placementStats}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="avgPackage" stroke="hsl(var(--success))" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Recent Placements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {students.filter(s => s.placement).slice(0, 6).map((student) => (
                  <div key={student.id} className="flex items-center gap-3 rounded-lg border p-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback>
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">{student.program}</p>
                      <Badge variant="secondary" className="mt-1">
                        {student.placement?.company} - {student.placement?.package} LPA
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>CGPA Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{}} className="h-64">
                  <PieChart>
                    <Pie
                      data={cgpaDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      dataKey="count"
                      label={({ range, count }) => `${range}: ${count}`}
                    >
                      {cgpaDistribution.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Department-wise Strength</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['Computer Science', 'Electronics', 'Mechanical', 'Civil'].map((dept, i) => (
                    <div key={dept} className="flex items-center justify-between">
                      <span className="text-sm">{dept}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={(150 + i * 30) / 400 * 100} className="w-32" />
                        <span className="text-sm font-medium">{150 + i * 30}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
