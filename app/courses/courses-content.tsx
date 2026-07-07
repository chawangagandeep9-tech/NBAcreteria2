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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  BookOpen,
  Plus,
  Search,
  Download,
  Upload,
  Filter,
  Eye,
  Edit,
  Target,
  Users,
  Clock,
  Award,
  FileText,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// VTU Engineering Courses Data
interface Course {
  code: string;
  name: string;
  credits: number;
  hours: number;
  type: 'core' | 'elective' | 'lab' | 'project';
  category: string;
  outcomes: string[];
  semester: number;
  branch: string;
  coDefined: boolean;
  mapped: boolean;
}

interface Branch {
  code: string;
  name: string;
  fullName: string;
  semesters: number;
}

const branches: Branch[] = [
  { code: 'cse', name: 'Computer Science', fullName: 'Computer Science & Engineering', semesters: 8 },
  { code: 'ise', name: 'Information Science', fullName: 'Information Science & Engineering', semesters: 8 },
  { code: 'ece', name: 'Electronics', fullName: 'Electronics & Communication Engineering', semesters: 8 },
  { code: 'eee', name: 'Electrical', fullName: 'Electrical & Electronics Engineering', semesters: 8 },
  { code: 'me', name: 'Mechanical', fullName: 'Mechanical Engineering', semesters: 8 },
  { code: 'cv', name: 'Civil', fullName: 'Civil Engineering', semesters: 8 },
  { code: 'ai', name: 'AI & ML', fullName: 'Artificial Intelligence & Machine Learning', semesters: 8 },
  { code: 'cs', name: 'Cyber Security', fullName: 'Cyber Security', semesters: 8 },
  { code: 'ds', name: 'Data Science', fullName: 'Data Science', semesters: 8 },
];

// Complete VTU CSE Curriculum (2018 Scheme)
const cseCourses: Course[] = [
  // Semester 1
  { code: '18MAT11', name: 'Calculus and Linear Algebra', credits: 3, hours: 40, type: 'core', category: 'BS', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 1, branch: 'cse', coDefined: true, mapped: true },
  { code: '18PHY12', name: 'Engineering Physics', credits: 3, hours: 40, type: 'core', category: 'BS', outcomes: ['CO1', 'CO2', 'CO3'], semester: 1, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CIV13', name: 'Elements of Civil Engineering', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2'], semester: 1, branch: 'cse', coDefined: true, mapped: false },
  { code: '18EME14', name: 'Elements of Mechanical Engineering', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2', 'CO3'], semester: 1, branch: 'cse', coDefined: true, mapped: true },
  { code: '18ELE15', name: 'Basic Electrical Engineering', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2', 'CO3'], semester: 1, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CPS16', name: 'Computer Programming in C', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], semester: 1, branch: 'cse', coDefined: true, mapped: true },
  { code: '18PHYL17', name: 'Engineering Physics Lab', credits: 1, hours: 30, type: 'lab', category: 'BS', outcomes: ['CO1', 'CO2'], semester: 1, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CIVL18', name: 'Computer Aided Engineering Drawing', credits: 1, hours: 30, type: 'lab', category: 'ES', outcomes: ['CO1', 'CO2'], semester: 1, branch: 'cse', coDefined: true, mapped: false },
  { code: '18ELEL19', name: 'Electrical Lab', credits: 1, hours: 30, type: 'lab', category: 'ES', outcomes: ['CO1', 'CO2'], semester: 1, branch: 'cse', coDefined: true, mapped: true },
  { code: '18WS20', name: 'Workshop Practice', credits: 1, hours: 30, type: 'lab', category: 'HS', outcomes: ['CO1'], semester: 1, branch: 'cse', coDefined: false, mapped: false },

  // Semester 2
  { code: '18MAT21', name: 'Advanced Calculus and Numerical Methods', credits: 3, hours: 40, type: 'core', category: 'BS', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CHE22', name: 'Engineering Chemistry', credits: 3, hours: 40, type: 'core', category: 'BS', outcomes: ['CO1', 'CO2', 'CO3'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18ELN23', name: 'Basic Electronics', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2', 'CO3'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18MEE24', name: 'Computer Aided Machine Drawing', credits: 1, hours: 30, type: 'lab', category: 'ES', outcomes: ['CO1', 'CO2'], semester: 2, branch: 'cse', coDefined: true, mapped: false },
  { code: '18CPS25', name: 'Object Oriented Programming in C++', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CPC26', name: 'Data Structures', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CHEL27', name: 'Engineering Chemistry Lab', credits: 1, hours: 30, type: 'lab', category: 'BS', outcomes: ['CO1', 'CO2'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18ELNL28', name: 'Electronics Lab', credits: 1, hours: 30, type: 'lab', category: 'ES', outcomes: ['CO1', 'CO2'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CPL29', name: 'Data Structures Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 2, branch: 'cse', coDefined: true, mapped: true },
  { code: '18EGH21', name: 'Technical English - I', credits: 2, hours: 30, type: 'core', category: 'HS', outcomes: ['CO1', 'CO2'], semester: 2, branch: 'cse', coDefined: true, mapped: false },

  // Semester 3
  { code: '18MAT31', name: 'Discrete Mathematical Structures', credits: 3, hours: 40, type: 'core', category: 'BS', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS32', name: 'Digital Logic Design', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS33', name: 'Computer Organization', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS34', name: 'Software Engineering', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], semester: 3, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS35', name: 'Java Programming', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL36', name: 'Data Structures and Application Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL37', name: 'Java Programming Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 3, branch: 'cse', coDefined: true, mapped: true },
  { code: '18KUDK38/39', name: 'Constitution of India', credits: 0, hours: 30, type: 'core', category: 'HS', outcomes: ['CO1'], semester: 3, branch: 'cse', coDefined: false, mapped: false },

  // Semester 4
  { code: '18MAT41', name: 'Graph Theory and Combinatorics', credits: 3, hours: 40, type: 'core', category: 'BS', outcomes: ['CO1', 'CO2', 'CO3'], semester: 4, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS42', name: 'Design and Analysis of Algorithms', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], semester: 4, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS43', name: 'Operating Systems', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS44', name: 'Database Management Systems', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], semester: 4, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS45', name: 'Web Programming', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL46', name: 'Operating Systems and DBMS Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 4, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL47', name: 'Design and Analysis of Algorithms Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 4, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL48', name: 'Web Programming Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 4, branch: 'cse', coDefined: true, mapped: true },

  // Semester 5
  { code: '18CS51', name: 'Computer Networks', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS52', name: 'Theory of Computation', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS53', name: 'Compiler Design', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS54', name: 'System Software', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS551', name: 'Data Mining', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'cse', coDefined: true, mapped: false },
  { code: '18CS552', name: 'Mobile Application Development', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'cse', coDefined: true, mapped: false },
  { code: '18CS553', name: 'Logic and Functional Programming', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2'], semester: 5, branch: 'cse', coDefined: false, mapped: false },
  { code: '18CSL56', name: 'System Software and OperatingSystem Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 5, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL57', name: 'Computer Networks Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 5, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL58', name: 'Data Mining Lab', credits: 1, hours: 30, type: 'lab', category: 'PE', outcomes: ['CO1', 'CO2'], semester: 5, branch: 'cse', coDefined: true, mapped: false },

  // Semester 6
  { code: '18CS61', name: 'Software Testing', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 6, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS62', name: 'Object Oriented Modeling and Design', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 6, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS63', name: 'Advanced Java Programming', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 6, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS64', name: 'Cloud Computing', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 6, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS651', name: 'Machine Learning', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 6, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS652', name: 'Information and Cyber Security', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'cse', coDefined: true, mapped: false },
  { code: '18CS653', name: 'Distributed Systems', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'cse', coDefined: true, mapped: false },
  { code: '18CSL66', name: 'Advanced Java Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 6, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL67', name: 'Software Testing Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 6, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL68', name: 'Machine Learning Lab', credits: 1, hours: 30, type: 'lab', category: 'PE', outcomes: ['CO1', 'CO2'], semester: 6, branch: 'cse', coDefined: true, mapped: true },

  // Semester 7
  { code: '18CS71', name: 'Computer Graphics and Visualization', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 7, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS72', name: 'Artificial Intelligence', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 7, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS73', name: 'Information Retrieval', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 7, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS741', name: 'Big Data Analytics', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 7, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS742', name: 'Deep Learning', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3'], semester: 7, branch: 'cse', coDefined: true, mapped: false },
  { code: '18CS743', name: 'Natural Language Processing', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3'], semester: 7, branch: 'cse', coDefined: true, mapped: false },
  { code: '18CSL75', name: 'Computer Graphics Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 7, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CSL76', name: 'Artificial Intelligence Lab', credits: 1, hours: 30, type: 'lab', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 7, branch: 'cse', coDefined: true, mapped: true },
  { code: 'CSP71', name: 'Computer Aided Engineering', credits: 1, hours: 30, type: 'project', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 7, branch: 'cse', coDefined: true, mapped: false },

  // Semester 8
  { code: '18CS81', name: 'Internet of Things', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 8, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS82', name: 'Professional Elective - IV', credits: 3, hours: 40, type: 'elective', category: 'PE', outcomes: ['CO1', 'CO2', 'CO3'], semester: 8, branch: 'cse', coDefined: false, mapped: false },
  { code: '18CS83', name: 'Open Elective', credits: 3, hours: 40, type: 'elective', category: 'OE', outcomes: ['CO1', 'CO2'], semester: 8, branch: 'cse', coDefined: false, mapped: false },
  { code: '18CSP84', name: 'Project Work', credits: 8, hours: 200, type: 'project', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], semester: 8, branch: 'cse', coDefined: true, mapped: true },
  { code: '18CS85', name: 'Internship/Professional Practice', credits: 4, hours: 100, type: 'project', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 8, branch: 'cse', coDefined: true, mapped: true },

  // Electronics & Communication Courses
  { code: '18EC13', name: 'Basic Electronics', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2', 'CO3'], semester: 1, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC31', name: 'Network Analysis', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC32', name: 'Analog Electronics', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC33', name: 'Digital System Design', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC34', name: 'Electronic Instruments', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC41', name: 'Signals and Systems', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC42', name: 'Communication Systems', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 4, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC43', name: 'Microprocessors', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC51', name: 'Digital Communications', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC52', name: 'Control Systems', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC53', name: 'VLSI Design', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC54', name: 'Digital Signal Processing', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC61', name: 'Embedded Systems', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC62', name: 'Antennas and Propagation', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'ece', coDefined: true, mapped: true },
  { code: '18EC63', name: 'Computer Networks', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 6, branch: 'ece', coDefined: true, mapped: true },

  // Mechanical Engineering Courses
  { code: '18ME12', name: 'Engineering Graphics', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2', 'CO3'], semester: 1, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME13', name: 'Elements of Mechanical Engineering', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2'], semester: 1, branch: 'me', coDefined: true, mapped: false },
  { code: '18ME31', name: 'Engineering Thermodynamics', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME32', name: 'Mechanics of Materials', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME33', name: 'Manufacturing Process - I', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME41', name: 'Fluid Mechanics', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME42', name: 'Kinematics of Machines', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 4, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME43', name: 'Manufacturing Process - II', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 4, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME51', name: 'Dynamics of Machines', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME52', name: 'Heat Transfer', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME53', name: 'Machine Design - I', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME61', name: 'Machine Design - II', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME62', name: 'IC Engines', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 6, branch: 'me', coDefined: true, mapped: true },
  { code: '18ME63', name: 'Operations Research', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'me', coDefined: true, mapped: true },

  // Civil Engineering Courses
  { code: '18CV12', name: 'Elements of Civil Engineering', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2'], semester: 1, branch: 'cv', coDefined: true, mapped: false },
  { code: '18CV31', name: 'Building Materials and Construction', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'cv', coDefined: true, mapped: true },
  { code: '18CV32', name: 'Surveying', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'cv', coDefined: true, mapped: true },
  { code: '18CV33', name: 'Strength of Materials', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'cv', coDefined: true, mapped: true },
  { code: '18CV41', name: 'Fluid Mechanics', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'cv', coDefined: true, mapped: true },
  { code: '18CV42', name: 'Structural Analysis - I', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 4, branch: 'cv', coDefined: true, mapped: true },
  { code: '18CV43', name: 'Building Planning and Drawing', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2'], semester: 4, branch: 'cv', coDefined: true, mapped: false },
  { code: '18CV51', name: 'Geotechnical Engineering', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'cv', coDefined: true, mapped: true },
  { code: '18CV52', name: 'Structural Analysis - II', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'cv', coDefined: true, mapped: true },
  { code: '18CV53', name: 'Hydrology and Irrigation', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'cv', coDefined: true, mapped: true },

  // Electrical & Electronics Engineering Courses
  { code: '18EE15', name: 'Basic Electrical Engineering', credits: 2, hours: 30, type: 'core', category: 'ES', outcomes: ['CO1', 'CO2', 'CO3'], semester: 1, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE31', name: 'Electrical Circuit Analysis', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE32', name: 'Electrical Machines - I', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE33', name: 'Electronic Devices', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 3, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE41', name: 'Electrical Machines - II', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE42', name: 'Power Systems - I', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 4, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE43', name: 'Control Systems', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE51', name: 'Power Systems - II', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE52', name: 'Power Electronics', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE53', name: 'Digital Signal Processing', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE61', name: 'Switchgear and Protection', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'eee', coDefined: true, mapped: true },
  { code: '18EE62', name: 'Electrical Machine Design', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'eee', coDefined: true, mapped: true },

  // AI & ML Courses
  { code: '18AI31', name: 'Python Programming', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 3, branch: 'ai', coDefined: true, mapped: true },
  { code: '18AI41', name: 'Machine Learning', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 4, branch: 'ai', coDefined: true, mapped: true },
  { code: '18AI51', name: 'Deep Learning', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 5, branch: 'ai', coDefined: true, mapped: true },
  { code: '18AI52', name: 'Natural Language Processing', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3', 'CO4'], semester: 5, branch: 'ai', coDefined: true, mapped: true },
  { code: '18AI61', name: 'Computer Vision', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'ai', coDefined: true, mapped: true },
  { code: '18AI62', name: 'Reinforcement Learning', credits: 3, hours: 40, type: 'core', category: 'PC', outcomes: ['CO1', 'CO2', 'CO3'], semester: 6, branch: 'ai', coDefined: true, mapped: true },
];

export function CoursesContent() {
  const [selectedBranch, setSelectedBranch] = useState('cse');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showCODialog, setShowCODialog] = useState(false);

  const filteredCourses = cseCourses.filter((course) => {
    const matchesBranch = course.branch === selectedBranch;
    const matchesSemester = selectedSemester === 'all' || course.semester.toString() === selectedSemester;
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBranch && matchesSemester && matchesSearch;
  });

  const totalCourses = filteredCourses.length;
  const coDefinedCount = filteredCourses.filter(c => c.coDefined).length;
  const mappedCount = filteredCourses.filter(c => c.mapped).length;
  const totalCredits = filteredCourses.reduce((acc, c) => acc + c.credits, 0);

  const getCourseTypeBadge = (type: Course['type']) => {
    switch (type) {
      case 'core':
        return <Badge className="bg-primary">Core</Badge>;
      case 'elective':
        return <Badge className="bg-warning text-black">Elective</Badge>;
      case 'lab':
        return <Badge className="bg-success">Lab</Badge>;
      case 'project':
        return <Badge variant="secondary">Project</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      'BS': 'bg-blue-100 text-blue-800',
      'ES': 'bg-green-100 text-green-800',
      'PC': 'bg-purple-100 text-purple-800',
      'PE': 'bg-orange-100 text-orange-800',
      'OE': 'bg-pink-100 text-pink-800',
      'HS': 'bg-gray-100 text-gray-800',
    };
    return (
      <Badge variant="outline" className={colors[category] || ''}>
        {category}
      </Badge>
    );
  };

  const coursesBySemester = Array.from({ length: 8 }, (_, i) => ({
    semester: i + 1,
    courses: filteredCourses.filter(c => c.semester === i + 1),
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Course Management</h1>
          <p className="text-muted-foreground">
            VTU Engineering Curriculum with Course Outcomes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import CO
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Subject
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Subjects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{totalCourses}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Across all semesters</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-success" />
              <div className="text-3xl font-bold">{totalCredits}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Program credits</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">CO Defined</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <div className="text-3xl font-bold">{coDefinedCount}/{totalCourses}</div>
            </div>
            <Progress value={(coDefinedCount / totalCourses) * 100} className="mt-2" />
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">CO-PO Mapped</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <div className="text-3xl font-bold">{mappedCount}/{totalCourses}</div>
            </div>
            <Progress value={(mappedCount / totalCourses) * 100} className="mt-2" />
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-warning" />
              <div className="text-3xl font-bold text-warning">
                {totalCourses - coDefinedCount}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">COs to be defined</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="grid">
        <TabsList className="mb-4">
          <TabsTrigger value="grid">Semester View</TabsTrigger>
          <TabsTrigger value="table">Table View</TabsTrigger>
        </TabsList>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <Select value={selectedBranch} onValueChange={setSelectedBranch}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Branch" />
            </SelectTrigger>
            <SelectContent>
              {branches.map((branch) => (
                <SelectItem key={branch.code} value={branch.code}>
                  {branch.fullName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Semesters</SelectItem>
              {[...Array(8)].map((_, i) => (
                <SelectItem key={i} value={(i + 1).toString()}>
                  Semester {i + 1}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <TabsContent value="grid">
          {selectedSemester === 'all' ? (
            <Accordion type="multiple" defaultValue={['sem-1', 'sem-2', 'sem-3', 'sem-4']} className="space-y-4">
              {coursesBySemester.map(({ semester, courses }) => (
                courses.length > 0 && (
                  <AccordionItem key={semester} value={`sem-${semester}`} className="border rounded-lg">
                    <AccordionTrigger className="px-4 hover:no-underline">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="text-base px-3">
                          Semester {semester}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {courses.length} subjects | {courses.reduce((a, c) => a + c.credits, 0)} credits
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {courses.map((course) => (
                          <Card
                            key={course.code}
                            className="hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => {
                              setSelectedCourse(course);
                              setShowCODialog(true);
                            }}
                          >
                            <CardHeader className="pb-2">
                              <div className="flex items-start justify-between">
                                <div className="flex items-center gap-2">
                                  <code className="text-sm font-mono font-bold text-primary">
                                    {course.code}
                                  </code>
                                  {getCourseTypeBadge(course.type)}
                                </div>
                                <div className="flex items-center gap-1">
                                  {course.coDefined ? (
                                    <CheckCircle2 className="h-4 w-4 text-success" />
                                  ) : (
                                    <AlertCircle className="h-4 w-4 text-warning" />
                                  )}
                                  {course.mapped && (
                                    <Badge variant="outline" className="text-xs">Mapped</Badge>
                                  )}
                                </div>
                              </div>
                              <CardTitle className="text-sm line-clamp-2">
                                {course.name}
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-1">
                                  <Award className="h-4 w-4 text-muted-foreground" />
                                  <span>{course.credits} Credits</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="h-4 w-4 text-muted-foreground" />
                                  <span>{course.hours}h</span>
                                </div>
                                {getCategoryBadge(course.category)}
                              </div>
                              {course.outcomes.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {course.outcomes.map((co) => (
                                    <Badge key={co} variant="outline" className="text-xs">
                                      {co}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )
              ))}
            </Accordion>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <Card
                  key={course.code}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => {
                    setSelectedCourse(course);
                    setShowCODialog(true);
                  }}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <code className="text-sm font-mono font-bold text-primary">
                          {course.code}
                        </code>
                        {getCourseTypeBadge(course.type)}
                      </div>
                      <div className="flex items-center gap-1">
                        {course.coDefined ? (
                          <CheckCircle2 className="h-4 w-4 text-success" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-warning" />
                        )}
                      </div>
                    </div>
                    <CardTitle className="text-sm line-clamp-2">{course.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>{course.credits} Credits</span>
                      </div>
                      {getCategoryBadge(course.category)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="table">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Subject Name</TableHead>
                    <TableHead>Sem</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-center">Credits</TableHead>
                    <TableHead className="text-center">Hours</TableHead>
                    <TableHead className="text-center">CO</TableHead>
                    <TableHead className="text-center">Mapped</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCourses.map((course) => (
                    <TableRow key={course.code} className="hover:bg-muted/50 cursor-pointer"
                      onClick={() => {
                        setSelectedCourse(course);
                        setShowCODialog(true);
                      }}
                    >
                      <TableCell className="font-mono font-medium">{course.code}</TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <p className="truncate">{course.name}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{course.semester}</Badge>
                      </TableCell>
                      <TableCell>{getCourseTypeBadge(course.type)}</TableCell>
                      <TableCell>{getCategoryBadge(course.category)}</TableCell>
                      <TableCell className="text-center font-medium">{course.credits}</TableCell>
                      <TableCell className="text-center">{course.hours}</TableCell>
                      <TableCell className="text-center">
                        {course.coDefined ? (
                          <CheckCircle2 className="h-4 w-4 text-success mx-auto" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-warning mx-auto" />
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        {course.mapped ? (
                          <CheckCircle2 className="h-4 w-4 text-success mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Course Outcomes Dialog */}
      <Dialog open={showCODialog} onOpenChange={setShowCODialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Course Details
            </DialogTitle>
            <DialogDescription>
              View and edit course outcomes
            </DialogDescription>
          </DialogHeader>
          {selectedCourse && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-2">
                <code className="text-lg font-mono font-bold text-primary">
                  {selectedCourse.code}
                </code>
                {getCourseTypeBadge(selectedCourse.type)}
                {getCategoryBadge(selectedCourse.category)}
              </div>
              <h3 className="text-xl font-semibold">{selectedCourse.name}</h3>

              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg border p-3 text-center">
                  <p className="text-2xl font-bold">{selectedCourse.credits}</p>
                  <p className="text-xs text-muted-foreground">Credits</p>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <p className="text-2xl font-bold">{selectedCourse.hours}</p>
                  <p className="text-xs text-muted-foreground">Hours</p>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <Badge variant={selectedCourse.coDefined ? 'success' : 'warning'} className="text-base">
                    {selectedCourse.outcomes.length} COs
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Course Outcomes</Label>
                {selectedCourse.outcomes.length > 0 ? (
                  <div className="space-y-2">
                    {selectedCourse.outcomes.map((co, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-muted">
                        <Badge variant="outline">{co}</Badge>
                        <span className="text-sm text-muted-foreground">
                          Course Outcome {index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    <AlertCircle className="h-8 w-8 mx-auto mb-2" />
                    <p>No course outcomes defined yet</p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">CO-PO Mapping:</span>
                  {selectedCourse.mapped ? (
                    <Badge variant="success">Complete</Badge>
                  ) : (
                    <Badge variant="warning">Pending</Badge>
                  )}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCODialog(false)}>
              Close
            </Button>
            <Button>
              <Edit className="mr-2 h-4 w-4" />
              Edit Course
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
