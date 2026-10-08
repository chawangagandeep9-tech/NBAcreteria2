import { supabase } from '@/lib/supabase';

// ===================== TYPES =====================

export interface C5FacultyMetrics {
  id: string;
  academic_year: string;
  department: string;
  sanctioned_intake: number;
  enrolled_students: number;
  total_faculty: number;
  adjunct_faculty: number;
  visiting_faculty: number;
  created_at: string;
}

export interface C5FacultyCadre {
  id: string;
  academic_year: string;
  department: string;
  professors: number;
  associate_professors: number;
  assistant_professors: number;
  total_sanctioned: number;
  created_at: string;
}

export interface C5FacultyQualification {
  id: string;
  academic_year: string;
  department: string;
  phd_count: number;
  pg_count: number;
  ug_count: number;
  total_faculty: number;
  created_at: string;
}

export interface C5FacultyRetention {
  id: string;
  batch_year: number;
  department: string;
  joined_count: number;
  left_count: number;
  retained_count: number;
  total_at_start: number;
  created_at: string;
}

export interface C5Innovation {
  id: string;
  faculty_name: string;
  department: string;
  academic_year: string;
  innovation_type: string;
  title: string;
  description: string | null;
  impact: string | null;
  evidence_url: string | null;
  created_at: string;
}

export interface C5FDPActivity {
  id: string;
  faculty_name: string;
  department: string;
  academic_year: string;
  program_type: string;
  title: string;
  organizer: string | null;
  duration_days: number;
  mode: string;
  start_date: string | null;
  end_date: string | null;
  evidence_url: string | null;
  created_at: string;
}

export interface C5ResearchPublication {
  id: string;
  faculty_name: string;
  department: string;
  academic_year: string;
  publication_type: string;
  title: string;
  journal_name: string | null;
  indexed_in: string | null;
  co_authors: number;
  doi: string | null;
  publication_date: string | null;
  evidence_url: string | null;
  created_at: string;
}

export interface C5ResearchProject {
  id: string;
  faculty_name: string;
  department: string;
  academic_year: string;
  project_title: string;
  funding_agency: string | null;
  amount_sanctioned: number;
  duration_months: number;
  status: string;
  evidence_url: string | null;
  created_at: string;
}

export interface C5CalculationHistory {
  id: string;
  criterion_key: string;
  total_earned: number;
  total_max: number;
  sub_scores: Record<string, unknown>;
  calculated_by: string | null;
  notes: string | null;
  created_at: string;
}

// ===================== FETCH =====================

export async function fetchFacultyMetrics(): Promise<C5FacultyMetrics[]> {
  const { data, error } = await supabase.from('c5_faculty_metrics').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5FacultyMetrics[];
}

export async function fetchFacultyCadre(): Promise<C5FacultyCadre[]> {
  const { data, error } = await supabase.from('c5_faculty_cadre').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5FacultyCadre[];
}

export async function fetchFacultyQualification(): Promise<C5FacultyQualification[]> {
  const { data, error } = await supabase.from('c5_faculty_qualification').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5FacultyQualification[];
}

export async function fetchFacultyRetention(): Promise<C5FacultyRetention[]> {
  const { data, error } = await supabase.from('c5_faculty_retention').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5FacultyRetention[];
}

export async function fetchInnovations(): Promise<C5Innovation[]> {
  const { data, error } = await supabase.from('c5_innovations').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5Innovation[];
}

export async function fetchFDPActivities(): Promise<C5FDPActivity[]> {
  const { data, error } = await supabase.from('c5_fdp_activities').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5FDPActivity[];
}

export async function fetchResearchPublications(): Promise<C5ResearchPublication[]> {
  const { data, error } = await supabase.from('c5_research_publications').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5ResearchPublication[];
}

export async function fetchResearchProjects(): Promise<C5ResearchProject[]> {
  const { data, error } = await supabase.from('c5_research_projects').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5ResearchProject[];
}

export async function fetchCalculationHistory(): Promise<C5CalculationHistory[]> {
  const { data, error } = await supabase.from('c5_calculation_history').select('*').order('created_at', { ascending: false }).limit(20);
  if (error) throw error;
  return data as C5CalculationHistory[];
}

// ===================== UPSERT =====================

export async function upsertFacultyMetrics(data: Partial<C5FacultyMetrics> & { academic_year: string; department: string }): Promise<C5FacultyMetrics> {
  const { data: result, error } = await supabase.from('c5_faculty_metrics').upsert(data, { onConflict: 'academic_year,department' }).select().single();
  if (error) throw error;
  return result as C5FacultyMetrics;
}

export async function upsertFacultyCadre(data: Partial<C5FacultyCadre> & { academic_year: string; department: string }): Promise<C5FacultyCadre> {
  const { data: result, error } = await supabase.from('c5_faculty_cadre').upsert(data, { onConflict: 'academic_year,department' }).select().single();
  if (error) throw error;
  return result as C5FacultyCadre;
}

export async function upsertFacultyQualification(data: Partial<C5FacultyQualification> & { academic_year: string; department: string }): Promise<C5FacultyQualification> {
  const { data: result, error } = await supabase.from('c5_faculty_qualification').upsert(data, { onConflict: 'academic_year,department' }).select().single();
  if (error) throw error;
  return result as C5FacultyQualification;
}

export async function upsertFacultyRetention(data: Partial<C5FacultyRetention> & { batch_year: number; department: string }): Promise<C5FacultyRetention> {
  const { data: result, error } = await supabase.from('c5_faculty_retention').upsert(data, { onConflict: 'batch_year,department' }).select().single();
  if (error) throw error;
  return result as C5FacultyRetention;
}

// ===================== INSERT/DELETE =====================

export async function insertInnovation(data: Partial<C5Innovation>): Promise<C5Innovation> {
  const { data: result, error } = await supabase.from('c5_innovations').insert(data).select().single();
  if (error) throw error;
  return result as C5Innovation;
}
export async function deleteInnovation(id: string): Promise<void> {
  const { error } = await supabase.from('c5_innovations').delete().eq('id', id);
  if (error) throw error;
}

export async function insertFDPActivity(data: Partial<C5FDPActivity>): Promise<C5FDPActivity> {
  const { data: result, error } = await supabase.from('c5_fdp_activities').insert(data).select().single();
  if (error) throw error;
  return result as C5FDPActivity;
}
export async function deleteFDPActivity(id: string): Promise<void> {
  const { error } = await supabase.from('c5_fdp_activities').delete().eq('id', id);
  if (error) throw error;
}

export async function insertResearchPublication(data: Partial<C5ResearchPublication>): Promise<C5ResearchPublication> {
  const { data: result, error } = await supabase.from('c5_research_publications').insert(data).select().single();
  if (error) throw error;
  return result as C5ResearchPublication;
}
export async function deleteResearchPublication(id: string): Promise<void> {
  const { error } = await supabase.from('c5_research_publications').delete().eq('id', id);
  if (error) throw error;
}

export async function insertResearchProject(data: Partial<C5ResearchProject>): Promise<C5ResearchProject> {
  const { data: result, error } = await supabase.from('c5_research_projects').insert(data).select().single();
  if (error) throw error;
  return result as C5ResearchProject;
}
export async function deleteResearchProject(id: string): Promise<void> {
  const { error } = await supabase.from('c5_research_projects').delete().eq('id', id);
  if (error) throw error;
}

export async function deleteFacultyMetrics(id: string): Promise<void> {
  const { error } = await supabase.from('c5_faculty_metrics').delete().eq('id', id);
  if (error) throw error;
}
export async function deleteFacultyCadre(id: string): Promise<void> {
  const { error } = await supabase.from('c5_faculty_cadre').delete().eq('id', id);
  if (error) throw error;
}
export async function deleteFacultyQualification(id: string): Promise<void> {
  const { error } = await supabase.from('c5_faculty_qualification').delete().eq('id', id);
  if (error) throw error;
}
export async function deleteFacultyRetention(id: string): Promise<void> {
  const { error } = await supabase.from('c5_faculty_retention').delete().eq('id', id);
  if (error) throw error;
}

export async function insertCalculationHistory(entry: { criterion_key: string; total_earned: number; total_max: number; sub_scores: Record<string, unknown>; calculated_by: string | null; notes: string | null }): Promise<void> {
  const { error } = await supabase.from('c5_calculation_history').insert(entry);
  if (error) throw error;
}

// ===================== NBA SCORING (100 marks) =====================

export interface C5NBASubScore {
  key: string;
  title: string;
  maxMarks: number;
  earnedMarks: number;
  percentage: number;
  status: 'complete' | 'partial' | 'incomplete';
  description: string;
  dataPoints: { label: string; value: string }[];
}

export interface C5NBAScore {
  subScores: C5NBASubScore[];
  totalEarned: number;
  totalMax: number;
  overallPercentage: number;
  warnings: string[];
}

export function computeC5NBAScore(
  metrics: C5FacultyMetrics[],
  cadre: C5FacultyCadre[],
  qualification: C5FacultyQualification[],
  retention: C5FacultyRetention[],
  innovations: C5Innovation[],
  fdpActivities: C5FDPActivity[],
  publications: C5ResearchPublication[],
  projects: C5ResearchProject[]
): C5NBAScore {
  const warnings: string[] = [];

  // 5.1 SFR (20): average over 3 years
  let sfrScore = 0;
  const sfrValues = metrics.filter((m) => m.total_faculty > 0).map((m) => m.enrolled_students / m.total_faculty);
  const avgSFR = sfrValues.length > 0 ? sfrValues.reduce((s, v) => s + v, 0) / sfrValues.length : 0;
  if (avgSFR > 0) {
    sfrScore = avgSFR <= 15 ? 20 : avgSFR <= 20 ? 16 : avgSFR <= 25 ? 12 : avgSFR <= 30 ? 8 : 0;
  }
  if (metrics.length === 0) warnings.push('5.1: No faculty metrics (SFR) recorded.');

  // 5.2 Cadre (15)
  let cadreScore = 0;
  if (cadre.length > 0) {
    const avgProf = cadre.reduce((s, c) => s + (c.total_sanctioned > 0 ? (c.professors / c.total_sanctioned) * 100 : 0), 0) / cadre.length;
    const avgAssoc = cadre.reduce((s, c) => s + (c.total_sanctioned > 0 ? (c.associate_professors / c.total_sanctioned) * 100 : 0), 0) / cadre.length;
    const avgAsst = cadre.reduce((s, c) => s + (c.total_sanctioned > 0 ? (c.assistant_professors / c.total_sanctioned) * 100 : 0), 0) / cadre.length;
    const profMarks = avgProf >= 20 ? 5 : avgProf >= 15 ? 4 : avgProf >= 10 ? 3 : 0;
    const assocMarks = avgAssoc >= 30 ? 5 : avgAssoc >= 20 ? 4 : avgAssoc >= 10 ? 3 : 0;
    const asstMarks = avgAsst <= 30 ? 5 : avgAsst <= 40 ? 4 : avgAsst <= 50 ? 3 : 0;
    cadreScore = profMarks + assocMarks + asstMarks;
  } else {
    warnings.push('5.2: No faculty cadre distribution recorded.');
  }

  // 5.3 Qualification (20)
  let qualScore = 0;
  if (qualification.length > 0) {
    const avgPhd = qualification.reduce((s, q) => s + (q.total_faculty > 0 ? (q.phd_count / q.total_faculty) * 100 : 0), 0) / qualification.length;
    qualScore = avgPhd >= 50 ? 20 : avgPhd >= 40 ? 16 : avgPhd >= 30 ? 12 : avgPhd >= 20 ? 8 : avgPhd >= 10 ? 4 : 0;
  } else {
    warnings.push('5.3: No faculty qualification data recorded.');
  }

  // 5.4 Retention (15)
  let retentionScore = 0;
  if (retention.length > 0) {
    const avgRetention = retention.reduce((s, r) => s + (r.total_at_start > 0 ? (r.retained_count / r.total_at_start) * 100 : 0), 0) / retention.length;
    retentionScore = avgRetention >= 90 ? 15 : avgRetention >= 80 ? 12 : avgRetention >= 70 ? 9 : avgRetention >= 60 ? 6 : avgRetention >= 50 ? 3 : 0;
  } else {
    warnings.push('5.4: No faculty retention data recorded.');
  }

  // 5.5 Innovations (10)
  const innovationCount = innovations.length;
  let innovationScore = innovationCount >= 10 ? 10 : innovationCount >= 7 ? 8 : innovationCount >= 5 ? 6 : innovationCount >= 3 ? 4 : innovationCount >= 1 ? 2 : 0;
  if (innovationCount === 0) warnings.push('5.5: No innovations recorded.');

  // 5.6 FDP (10)
  const fdpCount = fdpActivities.length;
  let fdpScore = fdpCount >= 15 ? 10 : fdpCount >= 10 ? 8 : fdpCount >= 7 ? 6 : fdpCount >= 4 ? 4 : fdpCount >= 1 ? 2 : 0;
  if (fdpCount === 0) warnings.push('5.6: No FDP activities recorded.');

  // 5.7 R&D (10): Publications (6) + Projects (4)
  const pubCount = publications.length;
  const projectCount = projects.length;
  const pubScore = pubCount >= 10 ? 6 : pubCount >= 7 ? 5 : pubCount >= 5 ? 4 : pubCount >= 3 ? 3 : pubCount >= 1 ? 2 : 0;
  const projScore = projectCount >= 3 ? 4 : projectCount >= 2 ? 3 : projectCount >= 1 ? 2 : 0;
  const rdScore = pubScore + projScore;
  if (pubCount === 0 && projectCount === 0) warnings.push('5.7: No research publications or projects recorded.');

  const subScores: C5NBASubScore[] = [
    { key: '5.1', title: 'Student-Faculty Ratio (SFR)', maxMarks: 20, earnedMarks: sfrScore, percentage: (sfrScore / 20) * 100, status: sfrScore >= 16 ? 'complete' : sfrScore >= 8 ? 'partial' : 'incomplete', description: 'Averaged over 3 years', dataPoints: [{ label: 'Avg SFR', value: avgSFR.toFixed(1) }, { label: 'Score', value: `${sfrScore} / 20` }] },
    { key: '5.2', title: 'Faculty Cadre Distribution', maxMarks: 15, earnedMarks: cadreScore, percentage: (cadreScore / 15) * 100, status: cadreScore >= 12 ? 'complete' : cadreScore >= 8 ? 'partial' : 'incomplete', description: 'Prof + Assoc Prof + Asst Prof balance', dataPoints: [{ label: 'Score', value: `${cadreScore} / 15` }] },
    { key: '5.3', title: 'Faculty Qualification', maxMarks: 20, earnedMarks: qualScore, percentage: (qualScore / 20) * 100, status: qualScore >= 16 ? 'complete' : qualScore >= 8 ? 'partial' : 'incomplete', description: 'PhD percentage of total faculty', dataPoints: [{ label: 'Score', value: `${qualScore} / 20` }] },
    { key: '5.4', title: 'Faculty Retention', maxMarks: 15, earnedMarks: retentionScore, percentage: (retentionScore / 15) * 100, status: retentionScore >= 12 ? 'complete' : retentionScore >= 6 ? 'partial' : 'incomplete', description: 'Average retention over 3 batches', dataPoints: [{ label: 'Score', value: `${retentionScore} / 15` }] },
    { key: '5.5', title: 'Innovations by Faculty', maxMarks: 10, earnedMarks: innovationScore, percentage: (innovationScore / 10) * 100, status: innovationScore >= 8 ? 'complete' : innovationScore >= 4 ? 'partial' : 'incomplete', description: 'Count of faculty innovations', dataPoints: [{ label: 'Innovations', value: String(innovationCount) }, { label: 'Score', value: `${innovationScore} / 10` }] },
    { key: '5.6', title: 'FDP Activities', maxMarks: 10, earnedMarks: fdpScore, percentage: (fdpScore / 10) * 100, status: fdpScore >= 8 ? 'complete' : fdpScore >= 4 ? 'partial' : 'incomplete', description: 'Faculty development programs attended', dataPoints: [{ label: 'FDP Count', value: String(fdpCount) }, { label: 'Score', value: `${fdpScore} / 10` }] },
    { key: '5.7', title: 'Research & Development', maxMarks: 10, earnedMarks: rdScore, percentage: (rdScore / 10) * 100, status: rdScore >= 8 ? 'complete' : rdScore >= 4 ? 'partial' : 'incomplete', description: 'Publications (6) + Projects (4)', dataPoints: [{ label: 'Publications', value: String(pubCount) }, { label: 'Projects', value: String(projectCount) }, { label: 'Score', value: `${rdScore} / 10` }] },
  ];

  const totalEarned = subScores.reduce((sum, s) => sum + s.earnedMarks, 0);
  return { subScores, totalEarned, totalMax: 100, overallPercentage: (totalEarned / 100) * 100, warnings };
}

// ===================== CONSTANTS =====================

export const INNOVATION_TYPES = ['teaching', 'process', 'product', 'service', 'research'];
export const FDP_PROGRAM_TYPES = ['fdp', 'sttp', 'workshop', 'conference', 'seminar', 'training'];
export const PUBLICATION_TYPES = ['journal', 'conference', 'book', 'book_chapter', 'patent'];
export const INDEXED_IN_OPTIONS = ['scopus', 'wos', 'ugc_care', 'esci', 'sci', 'none'];
export const PROJECT_STATUS = ['ongoing', 'completed', 'submitted'];
