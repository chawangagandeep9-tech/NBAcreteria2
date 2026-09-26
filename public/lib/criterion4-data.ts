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
  sub_category: string | null;
  scope: string | null;
  created_at: string;
}

export interface C4BatchMetrics {
  id: string;
  academic_year: string;
  batch_year: number;
  sanctioned_seats: number;
  admitted_students: number;
  lateral_entry: number;
  graduated_without_backlog: number;
  graduated_within_duration: number;
  third_year_gpa_sum: number;
  third_year_students_appeared: number;
  third_year_students_successful: number;
  second_year_gpa_sum: number;
  second_year_students_appeared: number;
  second_year_students_successful: number;
  final_year_total: number;
  students_placed: number;
  students_higher_studies: number;
  students_entrepreneur: number;
  created_at: string;
}

export interface C4CalculationHistory {
  id: string;
  criterion_key: string;
  total_earned: number;
  total_max: number;
  sub_scores: Record<string, unknown>;
  calculated_by: string | null;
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

export async function fetchProfessionalActivities(): Promise<C4ProfessionalActivity[]> {
  const { data, error } = await supabase
    .from('c4_professional_activities')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C4ProfessionalActivity[];
}

export async function fetchBatchMetrics(): Promise<C4BatchMetrics[]> {
  const { data, error } = await supabase
    .from('c4_batch_metrics')
    .select('*')
    .order('batch_year', { ascending: false });
  if (error) throw error;
  return data as C4BatchMetrics[];
}

export async function upsertBatchMetrics(data: Partial<C4BatchMetrics> & { academic_year: string; batch_year: number }): Promise<C4BatchMetrics> {
  const { data: result, error } = await supabase
    .from('c4_batch_metrics')
    .upsert(data, { onConflict: 'academic_year,batch_year' })
    .select()
    .single();
  if (error) throw error;
  return result as C4BatchMetrics;
}

export async function deleteBatchMetrics(id: string): Promise<void> {
  const { error } = await supabase.from('c4_batch_metrics').delete().eq('id', id);
  if (error) throw error;
}

export async function fetchCalculationHistory(): Promise<C4CalculationHistory[]> {
  const { data, error } = await supabase
    .from('c4_calculation_history')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);
  if (error) throw error;
  return data as C4CalculationHistory[];
}

export async function insertCalculationHistory(entry: Omit<C4CalculationHistory, 'id' | 'created_at'>): Promise<void> {
  const { error } = await supabase.from('c4_calculation_history').insert(entry);
  if (error) throw error;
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
  warnings: string[];
}

function enrolmentBandedMarks(ratio: number): number {
  if (ratio >= 90) return 20;
  if (ratio >= 80) return 18;
  if (ratio >= 70) return 16;
  if (ratio >= 60) return 14;
  if (ratio >= 50) return 12;
  return 0;
}

function calcAPI(gpaSum: number, appeared: number, successful: number): number {
  if (appeared <= 0) return 0;
  const meanGPA = gpaSum / appeared;
  return (meanGPA / 10) * (successful / appeared);
}

export function computeNBAScore(
  _students: C4Student[],
  _placements: C4Placement[],
  _higherStudies: C4HigherStudies[],
  _entrepreneurship: C4Entrepreneurship[],
  _academicRecords: C4AcademicRecord[],
  professionalActivities: C4ProfessionalActivity[],
  batchMetrics: C4BatchMetrics[]
): NBAScore {
  const warnings: string[] = [];
  const sortedBatches = [...batchMetrics].sort((a, b) => a.batch_year - b.batch_year);
  const latest3 = sortedBatches.slice(-3);

  // ---- 4.1 Enrolment Ratio (20 marks) ----
  // Average first-year enrolment % for previous 3 academic years
  let enrolmentMarks = 0;
  let avgEnrolmentRatio = 0;
  const enrolmentPerYear: { year: string; ratio: number }[] = [];

  if (latest3.length > 0) {
    const ratios = latest3.map((b) => {
      const ratio = b.sanctioned_seats > 0 ? ((b.admitted_students + b.lateral_entry) / b.sanctioned_seats) * 100 : 0;
      enrolmentPerYear.push({ year: b.academic_year, ratio });
      return ratio;
    });
    avgEnrolmentRatio = ratios.reduce((s, r) => s + r, 0) / ratios.length;
    enrolmentMarks = enrolmentBandedMarks(avgEnrolmentRatio);
  } else {
    warnings.push('4.1: No batch metrics found. Add batch data to calculate enrolment ratio.');
  }

  if (latest3.length < 3) {
    warnings.push(`4.1: Only ${latest3.length} batch(es) found. NBA requires 3 years of data.`);
  }

  // ---- 4.2 Success Rate (40 marks = 25 without backlog + 15 within duration) ----
  // 4.2.1: SI = graduated_without_backlog / admitted_in_first_year; avg of 3 batches; score = 25 * avgSI
  // 4.2.2: SI = graduated_within_duration / admitted_in_first_year; avg of 3 batches; score = 15 * avgSI
  let withoutBacklogMarks = 0;
  let withinDurationMarks = 0;
  let avgSIWithoutBacklog = 0;
  let avgSIWithinDuration = 0;

  if (latest3.length > 0) {
    const siWithout = latest3.map((b) =>
      (b.admitted_students + b.lateral_entry) > 0
        ? b.graduated_without_backlog / (b.admitted_students + b.lateral_entry)
        : 0
    );
    const siDuration = latest3.map((b) =>
      (b.admitted_students + b.lateral_entry) > 0
        ? b.graduated_within_duration / (b.admitted_students + b.lateral_entry)
        : 0
    );
    avgSIWithoutBacklog = siWithout.reduce((s, r) => s + r, 0) / siWithout.length;
    avgSIWithinDuration = siDuration.reduce((s, r) => s + r, 0) / siDuration.length;
    withoutBacklogMarks = Math.min(avgSIWithoutBacklog * 25, 25);
    withinDurationMarks = Math.min(avgSIWithinDuration * 15, 15);
  } else {
    warnings.push('4.2: No batch metrics found. Add graduation data to calculate success rate.');
  }

  const successMarks = withoutBacklogMarks + withinDurationMarks;

  // ---- 4.3 API Third Year (15 marks) ----
  // API = (mean 3rd-year GPA / 10) * (successful / appeared); score = 1.5 * avg API
  let apiThirdYearMarks = 0;
  let avgApiThirdYear = 0;

  if (latest3.length > 0) {
    const apis = latest3.map((b) =>
      calcAPI(b.third_year_gpa_sum, b.third_year_students_appeared, b.third_year_students_successful)
    );
    avgApiThirdYear = apis.reduce((s, r) => s + r, 0) / apis.length;
    apiThirdYearMarks = Math.min(avgApiThirdYear * 15, 15);
  } else {
    warnings.push('4.3: No batch metrics found. Add third-year academic data.');
  }

  // ---- 4.4 API Second Year (15 marks) ----
  let apiSecondYearMarks = 0;
  let avgApiSecondYear = 0;

  if (latest3.length > 0) {
    const apis = latest3.map((b) =>
      calcAPI(b.second_year_gpa_sum, b.second_year_students_appeared, b.second_year_students_successful)
    );
    avgApiSecondYear = apis.reduce((s, r) => s + r, 0) / apis.length;
    apiSecondYearMarks = Math.min(avgApiSecondYear * 15, 15);
  } else {
    warnings.push('4.4: No batch metrics found. Add second-year academic data.');
  }

  // ---- 4.5 Placement, Higher Studies & Entrepreneurship (40 marks) ----
  // Year Index = (x+y+z)/N; Score = 40 * avg of 3 yearly indices
  let progressionMarks = 0;
  let avgYearIndex = 0;
  const yearIndices: { year: string; index: number }[] = [];

  if (latest3.length > 0) {
    const indices = latest3.map((b) => {
      const N = b.final_year_total > 0 ? b.final_year_total : 1;
      const idx = (b.students_placed + b.students_higher_studies + b.students_entrepreneur) / N;
      yearIndices.push({ year: b.academic_year, index: idx });
      return idx;
    });
    avgYearIndex = indices.reduce((s, r) => s + r, 0) / indices.length;
    progressionMarks = Math.min(avgYearIndex * 40, 40);
  } else {
    warnings.push('4.5: No batch metrics found. Add placement/higher studies/entrepreneurship data.');
  }

  // ---- 4.6 Professional Activities (20 marks) ----
  // 4.6.1: Societies/chapters (3) + Engineering events (2) = 5
  // 4.6.2: Technical publications/magazines quality (3) + Student participation (2) = 5
  // 4.6.3: Within state (2) + Outside state (3) + Prizes/awards (5) = 10
  const societies = professionalActivities.filter((a) => a.sub_category === 'society' || (a.activity_type === 'society_chapter' && !a.sub_category)).length;
  const engineeringEvents = professionalActivities.filter((a) => a.sub_category === 'engineering_event' || (a.activity_type === 'technical_event' && !a.sub_category)).length;
  const magazines = professionalActivities.filter((a) => a.sub_category === 'magazine' || (a.activity_type === 'technical_magazine' && !a.sub_category)).length;
  const withinState = professionalActivities.filter((a) => a.sub_category === 'within_state').length;
  const outsideState = professionalActivities.filter((a) => a.sub_category === 'outside_state').length;
  const prizes = professionalActivities.filter((a) => a.sub_category === 'prize' || (a.activity_type === 'award_prize' && !a.sub_category)).length;

  // 4.6.1: societies up to 2 -> 3 marks; events up to 3 -> 2 marks
  const societyMarks = Math.min(societies / 2, 1) * 3;
  const eventMarks = Math.min(engineeringEvents / 3, 1) * 2;
  const sub461 = societyMarks + eventMarks;

  // 4.6.2: quality up to 2 -> 3 marks; participation up to 2 -> 2 marks
  const magazineQualityMarks = Math.min(magazines / 2, 1) * 3;
  const magazineParticipationMarks = Math.min(magazines / 2, 1) * 2;
  const sub462 = magazineQualityMarks + magazineParticipationMarks;

  // 4.6.3: within state up to 3 -> 2; outside state up to 3 -> 3; prizes up to 3 -> 5
  const withinStateMarks = Math.min(withinState / 3, 1) * 2;
  const outsideStateMarks = Math.min(outsideState / 3, 1) * 3;
  const prizeMarks = Math.min(prizes / 3, 1) * 5;
  const sub463 = withinStateMarks + outsideStateMarks + prizeMarks;

  const paMarks = Math.min(sub461 + sub462 + sub463, 20);

  if (professionalActivities.length === 0) {
    warnings.push('4.6: No professional activities recorded. Add societies, events, magazines, and competition data.');
  }

  // ---- Build sub-scores ----
  const subScores: NBASubScore[] = [
    {
      key: '4.1', title: 'Enrolment Ratio', maxMarks: 20, earnedMarks: enrolmentMarks,
      percentage: enrolmentMarks / 20 * 100,
      status: enrolmentMarks >= 16 ? 'complete' : enrolmentMarks >= 10 ? 'partial' : 'incomplete',
      description: 'Average first-year enrolment percentage for previous 3 academic years (banded scoring)',
      dataPoints: [
        ...enrolmentPerYear.map((e) => ({ label: `${e.year} Enrolment`, value: `${e.ratio.toFixed(1)}%` })),
        { label: 'Avg Enrolment Ratio', value: `${avgEnrolmentRatio.toFixed(1)}%` },
        { label: 'Banded Score', value: `${enrolmentMarks.toFixed(1)} / 20` },
      ],
    },
    {
      key: '4.2', title: 'Success Rate', maxMarks: 40, earnedMarks: successMarks,
      percentage: successMarks / 40 * 100,
      status: successMarks >= 32 ? 'complete' : successMarks >= 20 ? 'partial' : 'incomplete',
      description: '4.2.1 Without backlogs (25) + 4.2.2 Within stipulated duration (15)',
      dataPoints: [
        { label: 'Avg SI (no backlog)', value: `${(avgSIWithoutBacklog * 100).toFixed(1)}%` },
        { label: '4.2.1 Score', value: `${withoutBacklogMarks.toFixed(1)} / 25` },
        { label: 'Avg SI (within duration)', value: `${(avgSIWithinDuration * 100).toFixed(1)}%` },
        { label: '4.2.2 Score', value: `${withinDurationMarks.toFixed(1)} / 15` },
      ],
    },
    {
      key: '4.3', title: 'Academic Performance - Third Year', maxMarks: 15, earnedMarks: apiThirdYearMarks,
      percentage: apiThirdYearMarks / 15 * 100,
      status: apiThirdYearMarks >= 12 ? 'complete' : apiThirdYearMarks >= 8 ? 'partial' : 'incomplete',
      description: 'API = (mean 3rd-year GPA/10) x (successful/appeared); Score = 1.5 x avg API',
      dataPoints: [
        { label: 'Avg API (3rd year)', value: avgApiThirdYear.toFixed(3) },
        { label: 'Score (1.5 x API)', value: `${apiThirdYearMarks.toFixed(1)} / 15` },
      ],
    },
    {
      key: '4.4', title: 'Academic Performance - Second Year', maxMarks: 15, earnedMarks: apiSecondYearMarks,
      percentage: apiSecondYearMarks / 15 * 100,
      status: apiSecondYearMarks >= 12 ? 'complete' : apiSecondYearMarks >= 8 ? 'partial' : 'incomplete',
      description: 'API = (mean 2nd-year GPA/10) x (successful/appeared); Score = 1.5 x avg API',
      dataPoints: [
        { label: 'Avg API (2nd year)', value: avgApiSecondYear.toFixed(3) },
        { label: 'Score (1.5 x API)', value: `${apiSecondYearMarks.toFixed(1)} / 15` },
      ],
    },
    {
      key: '4.5', title: 'Placement, Higher Studies & Entrepreneurship', maxMarks: 40, earnedMarks: progressionMarks,
      percentage: progressionMarks / 40 * 100,
      status: progressionMarks >= 32 ? 'complete' : progressionMarks >= 20 ? 'partial' : 'incomplete',
      description: 'Year Index = (placed + higher studies + entrepreneurs) / final-year total; Score = 40 x avg index',
      dataPoints: [
        ...yearIndices.map((y) => ({ label: `${y.year} Index`, value: `${(y.index * 100).toFixed(1)}%` })),
        { label: 'Avg Year Index', value: `${(avgYearIndex * 100).toFixed(1)}%` },
        { label: 'Score (40 x index)', value: `${progressionMarks.toFixed(1)} / 40` },
      ],
    },
    {
      key: '4.6', title: 'Professional Activities', maxMarks: 20, earnedMarks: paMarks,
      percentage: paMarks / 20 * 100,
      status: paMarks >= 16 ? 'complete' : paMarks >= 10 ? 'partial' : 'incomplete',
      description: '4.6.1 Societies & events (5) + 4.6.2 Magazines (5) + 4.6.3 Competitions & prizes (10)',
      dataPoints: [
        { label: '4.6.1 Societies/Events', value: `${sub461.toFixed(1)} / 5 (soc: ${societies}, evt: ${engineeringEvents})` },
        { label: '4.6.2 Magazines', value: `${sub462.toFixed(1)} / 5 (mags: ${magazines})` },
        { label: '4.6.3 Competitions', value: `${sub463.toFixed(1)} / 10 (in: ${withinState}, out: ${outsideState}, prizes: ${prizes})` },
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
    warnings,
  };
}
