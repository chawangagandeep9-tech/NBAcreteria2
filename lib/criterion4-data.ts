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

export interface C4ProfessionalActivity {
  id: string;
  activity_type: string;
  title: string;
  description: string | null;
  organization: string | null;
  level: string | null;
  event_date: string | null;
  outcome: string | null;
  student_count: number;
  prize_count: number;
  academic_year: string | null;
  evidence_url: string | null;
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

export async function fetchProfessionalActivities(): Promise<C4ProfessionalActivity[]> {
  const { data, error } = await supabase
    .from('c4_professional_activities')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C4ProfessionalActivity[];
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

export async function insertProfessionalActivity(data: Partial<C4ProfessionalActivity>): Promise<C4ProfessionalActivity> {
  const { data: result, error } = await supabase
    .from('c4_professional_activities')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C4ProfessionalActivity;
}

export async function deleteProfessionalActivity(id: string): Promise<void> {
  const { error } = await supabase.from('c4_professional_activities').delete().eq('id', id);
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

// ===================== NBA SCORING ENGINE (4.1 - 4.6, 150 marks) =====================

export interface NBASubScore {
  key: string;
  title: string;
  maxMarks: number;
  earnedMarks: number;
  percentage: number;
  status: 'complete' | 'partial' | 'incomplete';
  description: string;
  dataPoints: { label: string; value: string }[];
}

export interface NBAScore {
  subScores: NBASubScore[];
  totalEarned: number;
  totalMax: number;
  overallPercentage: number;
  // 4.1
  enrolmentRatio: number;
  sanctionedSeats: number;
  admittedStudents: number;
  // 4.2
  successRateWithoutBacklog: number;
  successRateWithBacklog: number;
  // 4.3
  apiThirdYear: number;
  apiSecondYear: number;
  // 4.5
  placementPercentage: number;
  higherStudiesPercentage: number;
  entrepreneurshipPercentage: number;
  combinedProgressionPercentage: number;
  finalYearStudents: number;
  // 4.6
  professionalActivityCount: number;
}

export function computeNBAScore(
  students: C4Student[],
  placements: C4Placement[],
  higherStudies: C4HigherStudies[],
  entrepreneurship: C4Entrepreneurship[],
  academicRecords: C4AcademicRecord[],
  professionalActivities: C4ProfessionalActivity[],
  evidence: C4Evidence[]
): NBAScore {
  const years = ['2022-23', '2023-24', '2024-25'];
  const batchesByYear: Record<string, number> = { '2022-23': 2020, '2023-24': 2021, '2024-25': 2022 };
  const completedStudents = students.filter((s) => s.status === 'completed');
  const finalYearStudents = students.filter((s) => s.status === 'completed' || (s.status === 'active' && s.current_semester >= 8));

  // ---- 4.1 Enrolment Ratio (20 marks) ----
  const sanctionedSeats = 120;
  let totalAdmitted = 0;
  let yearCount = 0;
  years.forEach((y) => {
    const batchYear = batchesByYear[y];
    const admitted = students.filter((s) => s.batch_year === batchYear).length;
    if (admitted > 0) { totalAdmitted += admitted; yearCount++; }
  });
  const avgAdmitted = yearCount > 0 ? totalAdmitted / yearCount : 0;
  const enrolmentRatio = sanctionedSeats > 0 ? (avgAdmitted / sanctionedSeats) * 100 : 0;
  const enrolmentMarks = Math.min((enrolmentRatio / 100) * 20, 20);

  // ---- 4.2 Success Rate (40 marks = 25 without backlog + 15 with backlog) ----
  const eligibleFinalYear = completedStudents.length > 0 ? completedStudents : finalYearStudents;
  const successDenominator = eligibleFinalYear.length || 1;
  const withoutBacklog = eligibleFinalYear.filter((s) => s.backlogs === 0).length;
  const withBacklog = eligibleFinalYear.filter((s) => s.backlogs > 0 && s.backlogs <= 2).length;
  const successRateWithoutBacklog = (withoutBacklog / successDenominator) * 100;
  const successRateWithBacklog = (withBacklog / successDenominator) * 100;
  const withoutBacklogMarks = Math.min((successRateWithoutBacklog / 100) * 25, 25);
  const withBacklogMarks = Math.min((successRateWithBacklog / 100) * 15, 15);
  const successMarks = withoutBacklogMarks + withBacklogMarks;

  // ---- 4.3 API Third Year (15 marks) ----
  // API = (Sum of SGPA of all students in 3rd year) / (Number of students * 10) * 100
  const thirdYearStudents = students.filter((s) => s.current_semester === 5 || s.current_semester === 6);
  let apiThirdYear = 0;
  if (thirdYearStudents.length > 0) {
    const thirdYearRecords = academicRecords.filter((r) =>
      thirdYearStudents.some((s) => s.id === r.student_id) && (r.semester === 5 || r.semester === 6)
    );
    if (thirdYearRecords.length > 0) {
      const totalSGPA = thirdYearRecords.reduce((sum, r) => sum + (r.sgpa || 0), 0);
      apiThirdYear = (totalSGPA / (thirdYearRecords.length * 10)) * 100;
    }
  }
  const apiThirdYearMarks = Math.min((apiThirdYear / 100) * 15, 15);

  // ---- 4.4 API Second Year (15 marks) ----
  const secondYearStudents = students.filter((s) => s.current_semester === 3 || s.current_semester === 4);
  let apiSecondYear = 0;
  if (secondYearStudents.length > 0) {
    const secondYearRecords = academicRecords.filter((r) =>
      secondYearStudents.some((s) => s.id === r.student_id) && (r.semester === 3 || r.semester === 4)
    );
    if (secondYearRecords.length > 0) {
      const totalSGPA = secondYearRecords.reduce((sum, r) => sum + (r.sgpa || 0), 0);
      apiSecondYear = (totalSGPA / (secondYearRecords.length * 10)) * 100;
    }
  }
  const apiSecondYearMarks = Math.min((apiSecondYear / 100) * 15, 15);

  // ---- 4.5 Placement, Higher Studies & Entrepreneurship (40 marks) ----
  const finalYearCount = finalYearStudents.length || 1;
  const placedStudents = new Set(placements.map((p) => p.student_id)).size;
  const higherStudiesStudents = new Set(higherStudies.map((h) => h.student_id)).size;
  const entrepStudents = new Set(entrepreneurship.map((e) => e.student_id)).size;
  const placementPercentage = (placedStudents / finalYearCount) * 100;
  const higherStudiesPercentage = (higherStudiesStudents / finalYearCount) * 100;
  const entrepreneurshipPercentage = (entrepStudents / finalYearCount) * 100;
  const combinedProgressionPercentage = placementPercentage + higherStudiesPercentage + entrepreneurshipPercentage;
  // Combined % mapped to 40 marks: 80%+ => 40, linear scale
  const progressionMarks = Math.min((combinedProgressionPercentage / 80) * 40, 40);

  // ---- 4.6 Professional Activities (20 marks) ----
  const societies = professionalActivities.filter((a) => a.activity_type === 'society_chapter').length;
  const technicalEvents = professionalActivities.filter((a) => a.activity_type === 'technical_event').length;
  const magazines = professionalActivities.filter((a) => a.activity_type === 'technical_magazine').length;
  const competitions = professionalActivities.filter((a) => a.activity_type === 'inter_institution_competition').length;
  const prizes = professionalActivities.filter((a) => a.activity_type === 'award_prize').length;
  const totalActivities = societies + technicalEvents + magazines + competitions + prizes;
  // Scoring: societies (6), events (5), magazines (3), competitions (4), prizes (2)
  const paMarks = Math.min(
    Math.min(societies / 2, 1) * 6 +
    Math.min(technicalEvents / 3, 1) * 5 +
    Math.min(magazines / 2, 1) * 3 +
    Math.min(competitions / 3, 1) * 4 +
    Math.min(prizes / 3, 1) * 2,
    20
  );

  const subScores: NBASubScore[] = [
    {
      key: '4.1', title: 'Enrolment Ratio', maxMarks: 20, earnedMarks: enrolmentMarks,
      percentage: enrolmentMarks / 20 * 100,
      status: enrolmentMarks >= 16 ? 'complete' : enrolmentMarks >= 10 ? 'partial' : 'incomplete',
      description: 'Average enrolment ratio across the latest three academic years',
      dataPoints: [
        { label: 'Sanctioned Seats', value: String(sanctionedSeats) },
        { label: 'Avg Admitted (3 yrs)', value: avgAdmitted.toFixed(0) },
        { label: 'Enrolment Ratio', value: `${enrolmentRatio.toFixed(1)}%` },
      ],
    },
    {
      key: '4.2', title: 'Success Rate in Stipulated Period', maxMarks: 40, earnedMarks: successMarks,
      percentage: successMarks / 40 * 100,
      status: successMarks >= 32 ? 'complete' : successMarks >= 20 ? 'partial' : 'incomplete',
      description: 'Without backlogs (25 marks) + With backlogs (15 marks)',
      dataPoints: [
        { label: 'Without Backlog', value: `${successRateWithoutBacklog.toFixed(1)}% (${withoutBacklogMarks.toFixed(1)}/25)` },
        { label: 'With Backlog', value: `${successRateWithBacklog.toFixed(1)}% (${withBacklogMarks.toFixed(1)}/15)` },
        { label: 'Final Year Students', value: String(eligibleFinalYear.length) },
      ],
    },
    {
      key: '4.3', title: 'Academic Performance - Third Year', maxMarks: 15, earnedMarks: apiThirdYearMarks,
      percentage: apiThirdYearMarks / 15 * 100,
      status: apiThirdYearMarks >= 12 ? 'complete' : apiThirdYearMarks >= 8 ? 'partial' : 'incomplete',
      description: 'Academic Performance Index for third-year students',
      dataPoints: [
        { label: 'API Third Year', value: `${apiThirdYear.toFixed(1)}%` },
        { label: 'Third Year Students', value: String(thirdYearStudents.length) },
      ],
    },
    {
      key: '4.4', title: 'Academic Performance - Second Year', maxMarks: 15, earnedMarks: apiSecondYearMarks,
      percentage: apiSecondYearMarks / 15 * 100,
      status: apiSecondYearMarks >= 12 ? 'complete' : apiSecondYearMarks >= 8 ? 'partial' : 'incomplete',
      description: 'Academic Performance Index for second-year students',
      dataPoints: [
        { label: 'API Second Year', value: `${apiSecondYear.toFixed(1)}%` },
        { label: 'Second Year Students', value: String(secondYearStudents.length) },
      ],
    },
    {
      key: '4.5', title: 'Placement, Higher Studies & Entrepreneurship', maxMarks: 40, earnedMarks: progressionMarks,
      percentage: progressionMarks / 40 * 100,
      status: progressionMarks >= 32 ? 'complete' : progressionMarks >= 20 ? 'partial' : 'incomplete',
      description: 'Combined placement + higher studies + entrepreneurship percentage',
      dataPoints: [
        { label: 'Placement %', value: `${placementPercentage.toFixed(1)}%` },
        { label: 'Higher Studies %', value: `${higherStudiesPercentage.toFixed(1)}%` },
        { label: 'Entrepreneurship %', value: `${entrepreneurshipPercentage.toFixed(1)}%` },
        { label: 'Combined %', value: `${combinedProgressionPercentage.toFixed(1)}%` },
      ],
    },
    {
      key: '4.6', title: 'Professional Activities', maxMarks: 20, earnedMarks: paMarks,
      percentage: paMarks / 20 * 100,
      status: paMarks >= 16 ? 'complete' : paMarks >= 10 ? 'partial' : 'incomplete',
      description: 'Societies, technical events, magazines, inter-institution competitions, prizes',
      dataPoints: [
        { label: 'Societies/Chapters', value: String(societies) },
        { label: 'Technical Events', value: String(technicalEvents) },
        { label: 'Magazines', value: String(magazines) },
        { label: 'Competitions', value: String(competitions) },
        { label: 'Prizes/Awards', value: String(prizes) },
      ],
    },
  ];

  const totalEarned = subScores.reduce((sum, s) => sum + s.earnedMarks, 0);
  const totalMax = 150;
  const overallPercentage = (totalEarned / totalMax) * 100;

  return {
    subScores,
    totalEarned,
    totalMax,
    overallPercentage,
    enrolmentRatio,
    sanctionedSeats,
    admittedStudents: avgAdmitted,
    successRateWithoutBacklog,
    successRateWithBacklog,
    apiThirdYear,
    apiSecondYear,
    placementPercentage,
    higherStudiesPercentage,
    entrepreneurshipPercentage,
    combinedProgressionPercentage,
    finalYearStudents: finalYearStudents.length,
    professionalActivityCount: totalActivities,
  };
}
