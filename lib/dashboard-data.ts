import { DashboardStats } from './types';
import { supabase } from './supabase';

export async function getDashboardStats(
  collegeId: string,
  departmentId?: string
): Promise<DashboardStats> {
  // Fetch live faculty count from the single-tenant faculty table.
  const { count: facultyCount } = await supabase
    .from('faculty')
    .select('*', { count: 'exact', head: true });

  return {
    accreditation_readiness: 72.5,
    criteria_completion: 68.2,
    pending_actions: 15,
    faculty_count: facultyCount ?? 0,
    student_count: 1250,
    documents_uploaded: 389,
    placements_count: 245,
    publications_count: 89,
    criterion_scores: {
      '1': 85,
      '2': 90,
      '3': 65,
      '4': 70,
      '5': 78,
      '6': 82,
      '7': 75,
    },
    monthly_trend: [
      { month: 'Jan', score: 55 },
      { month: 'Feb', score: 58 },
      { month: 'Mar', score: 62 },
      { month: 'Apr', score: 65 },
      { month: 'May', score: 68 },
      { month: 'Jun', score: 72 },
    ],
    department_comparison: [
      { name: 'Computer Science', score: 78 },
      { name: 'Information Science', score: 74 },
      { name: 'Electronics', score: 72 },
      { name: 'Electrical', score: 69 },
      { name: 'Mechanical', score: 68 },
      { name: 'AI & ML', score: 82 },
      { name: 'Cyber Security', score: 76 },
      { name: 'Data Science', score: 80 },
    ],
  };
}

export async function getNBACriteria() {
  const response = await fetch('/api/nba-criteria');
  if (!response.ok) throw new Error('Failed to fetch NBA criteria');
  return response.json();
}

export async function getDepartments(collegeId: string) {
  const response = await fetch(`/api/departments?collegeId=${collegeId}`);
  if (!response.ok) throw new Error('Failed to fetch departments');
  return response.json();
}

export async function getFaculty(departmentId: string) {
  const response = await fetch(`/api/faculty?departmentId=${departmentId}`);
  if (!response.ok) throw new Error('Failed to fetch faculty');
  return response.json();
}

export async function getStudents(departmentId: string) {
  const response = await fetch(`/api/students?departmentId=${departmentId}`);
  if (!response.ok) throw new Error('Failed to fetch students');
  return response.json();
}

export async function getCourses(departmentId: string) {
  const response = await fetch(`/api/courses?departmentId=${departmentId}`);
  if (!response.ok) throw new Error('Failed to fetch courses');
  return response.json();
}

export async function getProgramOutcomes(programId: string) {
  const response = await fetch(`/api/outcomes/program?programId=${programId}`);
  if (!response.ok) throw new Error('Failed to fetch program outcomes');
  return response.json();
}

export async function getCourseOutcomes(subjectId: string) {
  const response = await fetch(`/api/outcomes/course?subjectId=${subjectId}`);
  if (!response.ok) throw new Error('Failed to fetch course outcomes');
  return response.json();
}

export async function getCoPoMapping(subjectId: string) {
  const response = await fetch(`/api/mapping/co-po?subjectId=${subjectId}`);
  if (!response.ok) throw new Error('Failed to fetch CO-PO mapping');
  return response.json();
}

export async function getEvidenceStatus(criterionId: string) {
  const response = await fetch(`/api/evidence/status?criterionId=${criterionId}`);
  if (!response.ok) throw new Error('Failed to fetch evidence status');
  return response.json();
}

export async function getNotifications(userId: string) {
  const response = await fetch(`/api/notifications?userId=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch notifications');
  return response.json();
}

export async function getTasks(userId: string) {
  const response = await fetch(`/api/tasks?userId=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch tasks');
  return response.json();
}

export async function getDocuments(collegeId: string) {
  const response = await fetch(`/api/documents?collegeId=${collegeId}`);
  if (!response.ok) throw new Error('Failed to fetch documents');
  return response.json();
}

export async function getSarReports(collegeId: string) {
  const response = await fetch(`/api/sar-reports?collegeId=${collegeId}`);
  if (!response.ok) throw new Error('Failed to fetch SAR reports');
  return response.json();
}

export async function getAuditLogs(collegeId: string, limit = 50) {
  const response = await fetch(`/api/audit-logs?collegeId=${collegeId}&limit=${limit}`);
  if (!response.ok) throw new Error('Failed to fetch audit logs');
  return response.json();
}
