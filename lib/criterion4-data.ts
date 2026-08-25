import { supabase } from '@/lib/supabase';

// Types
export interface C4Student {
  id: string;
  usn: string;
  name: string;
  email: string | null;
  phone: string | null;
  gender: string | null;
  department: string;
  batch_year: number;
  current_semester: number;
  section: string | null;
  category: string | null;
  admission_number: string | null;
  status: string;
  cgpa: number | null;
  sgpa: number | null;
  backlogs: number;
  attendance_percentage: number | null;
  created_at: string;
}

export interface C4AcademicRecord {
  id: string;
  student_id: string;
  semester: number;
  academic_year: string | null;
  sgpa: number | null;
  cgpa: number | null;
  total_credits: number | null;
  earned_credits: number | null;
  backlogs: number;
  cleared_backlogs: number;
  result: string | null;
  attendance_percentage: number | null;
  created_at: string;
}

export interface C4Placement {
  id: string;
  student_id: string;
  company_name: string;
  company_type: string | null;
  designation: string | null;
  package_lpa: number | null;
  placement_type: string | null;
  offer_date: string | null;
  status: string;
  academic_year: string | null;
  created_at: string;
}

export interface C4HigherStudies {
  id: string;
  student_id: string;
  institution_name: string;
  country: string | null;
  program_name: string | null;
  degree: string | null;
  entrance_exam: string | null;
  exam_score: number | null;
  admission_date: string | null;
  academic_year: string | null;
  created_at: string;
}

export interface C4Entrepreneurship {
  id: string;
  student_id: string;
  venture_name: string;
  description: string | null;
  sector: string | null;
  funding_amount: number | null;
  funding_source: string | null;
  start_date: string | null;
  status: string;
  academic_year: string | null;
  created_at: string;
}

export interface C4Achievement {
  id: string;
  student_id: string;
  achievement_type: string;
  title: string;
  description: string | null;
  organization: string | null;
  level: string | null;
  achievement_date: string | null;
  outcome: string | null;
  evidence_url: string | null;
  academic_year: string | null;
  created_at: string;
}

export interface C4MentorAllocation {
  id: string;
  mentor_name: string;
  mentor_email: string | null;
  mentee_id: string;
  academic_year: string | null;
  allocated_date: string | null;
  status: string;
  created_at: string;
}

export interface C4MentoringSession {
  id: string;
  allocation_id: string;
  session_date: string;
  topic: string | null;
  discussion_summary: string | null;
  action_items: string | null;
  student_feedback: string | null;
  created_at: string;
}

export interface C4RemedialIntervention {
  id: string;
  student_id: string;
  intervention_type: string;
  subject: string | null;
  reason: string | null;
  start_date: string | null;
  end_date: string | null;
  outcome: string | null;
  notes: string | null;
  academic_year: string | null;
  created_at: string;
}

export interface C4Evidence {
  id: string;
  title: string;
  description: string | null;
  evidence_type: string | null;
  file_name: string | null;
  file_url: string | null;
  file_size: number | null;
  criterion_section: string | null;
  academic_year: string | null;
  verification_status: string;
  verified_by: string | null;
  verified_at: string | null;
  notes: string | null;
  created_at: string;
}

// Fetch functions
export async function fetchStudents(): Promise<C4Student[]> {
  const { data, error } = await supabase
    .from('c4_students')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C4Student[];
}

export async function fetchAcademicRecords(studentId?: string): Promise<C4AcademicRecord[]> {
  let query = supabase.from('c4_academic_records').select('*');
  if (studentId) query = query.eq('student_id', studentId);
  const { data, error } = await query.order('semester', { ascending: true });
  if (error) throw error;
  return data as C4AcademicRecord[];
}

export async function fetchPlacements(): Promise<(C4Placement & { student?: C4Student })[]> {
  const { data, error } = await supabase
    .from('c4_placements')
    .select('*, student:c4_students(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as (C4Placement & { student?: C4Student })[];
}

export async function fetchHigherStudies(): Promise<(C4HigherStudies & { student?: C4Student })[]> {
  const { data, error } = await supabase
    .from('c4_higher_studies')
    .select('*, student:c4_students(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as (C4HigherStudies & { student?: C4Student })[];
}

export async function fetchEntrepreneurship(): Promise<(C4Entrepreneurship & { student?: C4Student })[]> {
  const { data, error } = await supabase
    .from('c4_entrepreneurship')
    .select('*, student:c4_students(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as (C4Entrepreneurship & { student?: C4Student })[];
}

export async function fetchAchievements(): Promise<(C4Achievement & { student?: C4Student })[]> {
  const { data, error } = await supabase
    .from('c4_achievements')
    .select('*, student:c4_students(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as (C4Achievement & { student?: C4Student })[];
}

export async function fetchMentorAllocations(): Promise<(C4MentorAllocation & { mentee?: C4Student })[]> {
  const { data, error } = await supabase
    .from('c4_mentor_allocations')
    .select('*, mentee:c4_students(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as (C4MentorAllocation & { mentee?: C4Student })[];
}

export async function fetchMentoringSessions(): Promise<C4MentoringSession[]> {
  const { data, error } = await supabase
    .from('c4_mentoring_sessions')
    .select('*')
    .order('session_date', { ascending: false });
  if (error) throw error;
  return data as C4MentoringSession[];
}

export async function fetchRemedialInterventions(): Promise<(C4RemedialIntervention & { student?: C4Student })[]> {
  const { data, error } = await supabase
    .from('c4_remedial_interventions')
    .select('*, student:c4_students(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as (C4RemedialIntervention & { student?: C4Student })[];
}

export async function fetchEvidence(): Promise<C4Evidence[]> {
  const { data, error } = await supabase
    .from('c4_evidence')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C4Evidence[];
}

// CRUD operations
export async function insertStudent(data: Partial<C4Student>): Promise<C4Student> {
  const { data: result, error } = await supabase
    .from('c4_students')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4Student;
}

export async function updateStudent(id: string, data: Partial<C4Student>): Promise<C4Student> {
  const { data: result, error } = await supabase
    .from('c4_students')
    .update(data)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return result as C4Student;
}

export async function deleteStudent(id: string): Promise<void> {
  const { error } = await supabase.from('c4_students').delete().eq('id', id);
  if (error) throw error;
}

export async function insertPlacement(data: Partial<C4Placement>): Promise<C4Placement> {
  const { data: result, error } = await supabase
    .from('c4_placements')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4Placement;
}

export async function deletePlacement(id: string): Promise<void> {
  const { error } = await supabase.from('c4_placements').delete().eq('id', id);
  if (error) throw error;
}

export async function insertHigherStudies(data: Partial<C4HigherStudies>): Promise<C4HigherStudies> {
  const { data: result, error } = await supabase
    .from('c4_higher_studies')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4HigherStudies;
}

export async function deleteHigherStudies(id: string): Promise<void> {
  const { error } = await supabase.from('c4_higher_studies').delete().eq('id', id);
  if (error) throw error;
}

export async function insertEntrepreneurship(data: Partial<C4Entrepreneurship>): Promise<C4Entrepreneurship> {
  const { data: result, error } = await supabase
    .from('c4_entrepreneurship')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4Entrepreneurship;
}

export async function deleteEntrepreneurship(id: string): Promise<void> {
  const { error } = await supabase.from('c4_entrepreneurship').delete().eq('id', id);
  if (error) throw error;
}

export async function insertAchievement(data: Partial<C4Achievement>): Promise<C4Achievement> {
  const { data: result, error } = await supabase
    .from('c4_achievements')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4Achievement;
}

export async function deleteAchievement(id: string): Promise<void> {
  const { error } = await supabase.from('c4_achievements').delete().eq('id', id);
  if (error) throw error;
}

export async function insertMentorAllocation(data: Partial<C4MentorAllocation>): Promise<C4MentorAllocation> {
  const { data: result, error } = await supabase
    .from('c4_mentor_allocations')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4MentorAllocation;
}

export async function deleteMentorAllocation(id: string): Promise<void> {
  const { error } = await supabase.from('c4_mentor_allocations').delete().eq('id', id);
  if (error) throw error;
}

export async function insertMentoringSession(data: Partial<C4MentoringSession>): Promise<C4MentoringSession> {
  const { data: result, error } = await supabase
    .from('c4_mentoring_sessions')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4MentoringSession;
}

export async function insertRemedialIntervention(data: Partial<C4RemedialIntervention>): Promise<C4RemedialIntervention> {
  const { data: result, error } = await supabase
    .from('c4_remedial_interventions')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4RemedialIntervention;
}

export async function deleteRemedialIntervention(id: string): Promise<void> {
  const { error } = await supabase.from('c4_remedial_interventions').delete().eq('id', id);
  if (error) throw error;
}

export async function insertEvidence(data: Partial<C4Evidence>): Promise<C4Evidence> {
  const { data: result, error } = await supabase
    .from('c4_evidence')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4Evidence;
}

export async function updateEvidence(id: string, data: Partial<C4Evidence>): Promise<C4Evidence> {
  const { data: result, error } = await supabase
    .from('c4_evidence')
    .update(data)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return result as C4Evidence;
}

export async function deleteEvidence(id: string): Promise<void> {
  const { error } = await supabase.from('c4_evidence').delete().eq('id', id);
  if (error) throw error;
}

// Analytics computations
export interface C4Analytics {
  totalStudents: number;
  activeStudents: number;
  completedStudents: number;
  passPercentage: number;
  averageCGPA: number;
  backlogPercentage: number;
  placementPercentage: number;
  higherStudiesPercentage: number;
  totalAchievements: number;
  totalPlacements: number;
  totalHigherStudies: number;
  totalEntrepreneurship: number;
  cgpaDistribution: { range: string; count: number }[];
  batchDistribution: { batch: string; count: number }[];
  departmentDistribution: { department: string; count: number }[];
  placementTrend: { year: string; placed: number; avgPackage: number }[];
  achievementByType: { type: string; count: number }[];
  weakStudentsCount: number;
  mentoringActiveCount: number;
  evidencePending: number;
  evidenceVerified: number;
  readinessScore: number;
}

export function computeAnalytics(
  students: C4Student[],
  placements: C4Placement[],
  higherStudies: C4HigherStudies[],
  entrepreneurship: C4Entrepreneurship[],
  achievements: C4Achievement[],
  mentorAllocations: C4MentorAllocation[],
  remedial: C4RemedialIntervention[],
  evidence: C4Evidence[]
): C4Analytics {
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === 'active').length;
  const completedStudents = students.filter((s) => s.status === 'completed').length;

  const studentsWithCGPA = students.filter((s) => s.cgpa !== null);
  const averageCGPA = studentsWithCGPA.length > 0
    ? studentsWithCGPA.reduce((sum, s) => sum + (s.cgpa || 0), 0) / studentsWithCGPA.length
    : 0;

  const studentsWithBacklogs = students.filter((s) => s.backlogs > 0).length;
  const backlogPercentage = totalStudents > 0 ? (studentsWithBacklogs / totalStudents) * 100 : 0;

  const studentsNoBacklog = students.filter((s) => s.backlogs === 0).length;
  const passPercentage = totalStudents > 0 ? (studentsNoBacklog / totalStudents) * 100 : 0;

  const eligibleForPlacement = students.filter((s) =>
    s.status === 'completed' || (s.status === 'active' && s.current_semester >= 8)
  ).length;
  const placementPercentage = eligibleForPlacement > 0
    ? (new Set(placements.map((p) => p.student_id)).size / eligibleForPlacement) * 100
    : 0;

  const higherStudiesPercentage = eligibleForPlacement > 0
    ? (new Set(higherStudies.map((h) => h.student_id)).size / eligibleForPlacement) * 100
    : 0;

  const cgpaRanges = [
    { range: '9.0+', min: 9.0, max: 10.1 },
    { range: '8.0-8.99', min: 8.0, max: 9.0 },
    { range: '7.0-7.99', min: 7.0, max: 8.0 },
    { range: '6.0-6.99', min: 6.0, max: 7.0 },
    { range: '< 6.0', min: 0, max: 6.0 },
  ];
  const cgpaDistribution = cgpaRanges.map((r) => ({
    range: r.range,
    count: studentsWithCGPA.filter((s) => (s.cgpa || 0) >= r.min && (s.cgpa || 0) < r.max).length,
  }));

  const batchMap = new Map<string, number>();
  students.forEach((s) => {
    const key = String(s.batch_year);
    batchMap.set(key, (batchMap.get(key) || 0) + 1);
  });
  const batchDistribution = Array.from(batchMap.entries())
    .map(([batch, count]) => ({ batch, count }))
    .sort((a, b) => a.batch.localeCompare(b.batch));

  const deptMap = new Map<string, number>();
  students.forEach((s) => {
    deptMap.set(s.department, (deptMap.get(s.department) || 0) + 1);
  });
  const departmentDistribution = Array.from(deptMap.entries())
    .map(([department, count]) => ({ department, count }));

  const placementYearMap = new Map<string, { placed: number; totalPackage: number; count: number }>();
  placements.forEach((p) => {
    const year = p.academic_year || 'Unknown';
    const existing = placementYearMap.get(year) || { placed: 0, totalPackage: 0, count: 0 };
    existing.placed += 1;
    if (p.package_lpa) {
      existing.totalPackage += p.package_lpa;
      existing.count += 1;
    }
    placementYearMap.set(year, existing);
  });
  const placementTrend = Array.from(placementYearMap.entries())
    .map(([year, val]) => ({
      year,
      placed: val.placed,
      avgPackage: val.count > 0 ? val.totalPackage / val.count : 0,
    }))
    .sort((a, b) => a.year.localeCompare(b.year));

  const achTypeMap = new Map<string, number>();
  achievements.forEach((a) => {
    achTypeMap.set(a.achievement_type, (achTypeMap.get(a.achievement_type) || 0) + 1);
  });
  const achievementByType = Array.from(achTypeMap.entries())
    .map(([type, count]) => ({ type, count }));

  const weakStudentsCount = students.filter((s) =>
    s.backlogs > 0 || (s.cgpa !== null && s.cgpa < 7.0) || (s.attendance_percentage !== null && s.attendance_percentage < 75)
  ).length;

  const mentoringActiveCount = mentorAllocations.filter((m) => m.status === 'active').length;
  const evidencePending = evidence.filter((e) => e.verification_status === 'pending').length;
  const evidenceVerified = evidence.filter((e) => e.verification_status === 'verified').length;

  // Readiness score calculation
  const metrics = [
    passPercentage,
    Math.min((averageCGPA / 9.0) * 100, 100),
    100 - backlogPercentage,
    placementPercentage,
    Math.min((achievements.length / 10) * 100, 100),
    evidenceVerified > 0 ? (evidenceVerified / (evidenceVerified + evidencePending)) * 100 : 0,
    mentoringActiveCount > 0 ? Math.min((mentoringActiveCount / students.length) * 100, 100) : 0,
  ];
  const readinessScore = metrics.reduce((sum, m) => sum + m, 0) / metrics.length;

  return {
    totalStudents,
    activeStudents,
    completedStudents,
    passPercentage,
    averageCGPA,
    backlogPercentage,
    placementPercentage,
    higherStudiesPercentage,
    totalAchievements: achievements.length,
    totalPlacements: placements.length,
    totalHigherStudies: higherStudies.length,
    totalEntrepreneurship: entrepreneurship.length,
    cgpaDistribution,
    batchDistribution,
    departmentDistribution,
    placementTrend,
    achievementByType,
    weakStudentsCount,
    mentoringActiveCount,
    evidencePending,
    evidenceVerified,
    readinessScore,
  };
}
