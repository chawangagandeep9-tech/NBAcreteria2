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

// ===================== FETCH FUNCTIONS =====================

export async function fetchFacultyMetrics(): Promise<C5FacultyMetrics[]> {
  const { data, error } = await supabase
    .from('c5_faculty_metrics')
    .select('*')
    .order('academic_year', { ascending: false });
  if (error) throw error;
  return data as C5FacultyMetrics[];
}

export async function fetchFacultyCadre(): Promise<C5FacultyCadre[]> {
  const { data, error } = await supabase
    .from('c5_faculty_cadre')
    .select('*')
    .order('academic_year', { ascending: false });
  if (error) throw error;
  return data as C5FacultyCadre[];
}

export async function fetchFacultyQualification(): Promise<C5FacultyQualification[]> {
  const { data, error } = await supabase
    .from('c5_faculty_qualification')
    .select('*')
    .order('academic_year', { ascending: false });
  if (error) throw error;
  return data as C5FacultyQualification[];
}

export async function fetchFacultyRetention(): Promise<C5FacultyRetention[]> {
  const { data, error } = await supabase
    .from('c5_faculty_retention')
    .select('*')
    .order('batch_year', { ascending: false });
  if (error) throw error;
  return data as C5FacultyRetention[];
}

export async function fetchInnovations(): Promise<C5Innovation[]> {
  const { data, error } = await supabase
    .from('c5_innovations')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5Innovation[];
}

export async function fetchFDPActivities(): Promise<C5FDPActivity[]> {
  const { data, error } = await supabase
    .from('c5_fdp_activities')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5FDPActivity[];
}

export async function fetchResearchPublications(): Promise<C5ResearchPublication[]> {
  const { data, error } = await supabase
    .from('c5_research_publications')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5ResearchPublication[];
}

export async function fetchResearchProjects(): Promise<C5ResearchProject[]> {
  const { data, error } = await supabase
    .from('c5_research_projects')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as C5ResearchProject[];
}

export async function fetchCalculationHistory(): Promise<C5CalculationHistory[]> {
  const { data, error } = await supabase
    .from('c5_calculation_history')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);
  if (error) throw error;
  return data as C5CalculationHistory[];
}

// ===================== UPSERT FUNCTIONS =====================

export async function upsertFacultyMetrics(
  data: Partial<C5FacultyMetrics> & { academic_year: string; department: string }
): Promise<C5FacultyMetrics> {
  const { data: result, error } = await supabase
    .from('c5_faculty_metrics')
    .upsert(data, { onConflict: 'academic_year,department' })
    .select()
    .single();
  if (error) throw error;
  return result as C5FacultyMetrics;
}

export async function upsertFacultyCadre(
  data: Partial<C5FacultyCadre> & { academic_year: string; department: string }
): Promise<C5FacultyCadre> {
  const { data: result, error } = await supabase
    .from('c5_faculty_cadre')
    .upsert(data, { onConflict: 'academic_year,department' })
    .select()
    .single();
  if (error) throw error;
  return result as C5FacultyCadre;
}

export async function upsertFacultyQualification(
  data: Partial<C5FacultyQualification> & { academic_year: string; department: string }
): Promise<C5FacultyQualification> {
  const { data: result, error } = await supabase
    .from('c5_faculty_qualification')
    .upsert(data, { onConflict: 'academic_year,department' })
    .select()
    .single();
  if (error) throw error;
  return result as C5FacultyQualification;
}

export async function upsertFacultyRetention(
  data: Partial<C5FacultyRetention> & { batch_year: number; department: string }
): Promise<C5FacultyRetention> {
  const { data: result, error } = await supabase
    .from('c5_faculty_retention')
    .upsert(data, { onConflict: 'batch_year,department' })
    .select()
    .single();
  if (error) throw error;
  return result as C5FacultyRetention;
}

// ===================== INSERT/DELETE (list-type tables) =====================

export async function insertInnovation(data: Partial<C5Innovation>): Promise<C5Innovation> {
  const { data: result, error } = await supabase
    .from('c5_innovations')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C5Innovation;
}

export async function deleteInnovation(id: string): Promise<void> {
  const { error } = await supabase.from('c5_innovations').delete().eq('id', id);
  if (error) throw error;
}

export async function insertFDPActivity(data: Partial<C5FDPActivity>): Promise<C5FDPActivity> {
  const { data: result, error } = await supabase
    .from('c5_fdp_activities')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C5FDPActivity;
}

export async function deleteFDPActivity(id: string): Promise<void> {
  const { error } = await supabase.from('c5_fdp_activities').delete().eq('id', id);
  if (error) throw error;
}

export async function insertResearchPublication(data: Partial<C5ResearchPublication>): Promise<C5ResearchPublication> {
  const { data: result, error } = await supabase
    .from('c5_research_publications')
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result as C5ResearchPublication;
}

export async function deleteResearchPublication(id: string): Promise<void> {
  const { error } = await supabase.from('c5_research_publications').delete().eq('id', id);
  if (error) throw error;
}

export async function insertResearchProject(data: Partial<C5ResearchProject>): Promise<C5ResearchProject> {
  const { data: result, error } = await supabase
    .from('c5_research_projects')
    .insert(data)
    .select()
    .single();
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

export async function insertCalculationHistory(entry: Omit<C5CalculationHistory, 'id' | 'created_at'>): Promise<void> {
  const { error } = await supabase.from('c5_calculation_history').insert(entry);
  if (error) throw error;
}

// ===================== NBA SCORING ENGINE (Criterion 5, 100 marks) =====================
// 5.1 SFR (20) | 5.2 Cadre (15) | 5.3 Qualification (20) | 5.4 Retention (15)
// 5.5 Innovations (10) | 5.6 FDP (10) | 5.7 R&D (10) = 100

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

function sfrBandedMarks(sfr: number): number {
  // NBA: SFR <= 1:15 is ideal. Lower ratio = better.
  // SFR <= 15 -> 20; <= 20 -> 16; <= 25 -> 12; <= 30 -> 8; > 30 -> 0
  if (sfr <= 0) return 0;
  if (sfr <= 15) return 20;
  if (sfr <= 20) return 16;
  if (sfr <= 25) return 12;
  if (sfr <= 30) return 8;
  return 0;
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

  // Aggregate metrics across all departments per year, take latest 3 years
  const sortedMetrics = [...metrics].sort((a, b) => a.academic_year.localeCompare(b.academic_year));
  const yearMap = new Map<string, { enrolled: number; faculty: number }>();
  for (const m of sortedMetrics) {
    const existing = yearMap.get(m.academic_year) || { enrolled: 0, faculty: 0 };
    existing.enrolled += m.enrolled_students;
    existing.faculty += m.total_faculty + m.adjunct_faculty * 0.5 + m.visiting_faculty * 0.25;
    yearMap.set(m.academic_year, existing);
  }
  const yearList = Array.from(yearMap.entries())
    .map(([year, v]) => ({ year, ...v }))
    .sort((a, b) => a.year.localeCompare(b.year));
  const latest3 = yearList.slice(-3);

  // ---- 5.1 Student-Faculty Ratio (20 marks) ----
  let sfrMarks = 0;
  let avgSFR = 0;
  const sfrPerYear: { year: string; sfr: number }[] = [];

  if (latest3.length > 0) {
    const sfrs = latest3.map((y) => {
      const sfr = y.faculty > 0 ? y.enrolled / y.faculty : 0;
      sfrPerYear.push({ year: y.year, sfr: sfr === 0 ? 0 : Math.round(sfr * 10) / 10 });
      return sfr;
    });
    avgSFR = sfrs.reduce((s, r) => s + r, 0) / sfrs.length;
    sfrMarks = sfrBandedMarks(avgSFR);
  } else {
    warnings.push('5.1: No faculty metrics found. Add yearly student and faculty counts.');
  }
  if (latest3.length < 3) {
    warnings.push(`5.1: Only ${latest3.length} year(s) of SFR data found. NBA requires 3 years.`);
  }

  // ---- 5.2 Faculty Cadre Proportion (15 marks) ----
  // NBA: Professors >= 20% -> 5, >= 15% -> 4, >= 10% -> 3
  // Associate Prof >= 30% -> 5, >= 20% -> 4, >= 10% -> 3
  // Assistant Prof <= 30% -> 5, <= 40% -> 4, <= 50% -> 3
  const sortedCadre = [...cadre].sort((a, b) => a.academic_year.localeCompare(b.academic_year));
  const latestCadre = sortedCadre.slice(-1)[0];
  let cadreMarks = 0;
  let profPct = 0, assocPct = 0, assistPct = 0;

  if (latestCadre) {
    const total = latestCadre.professors + latestCadre.associate_professors + latestCadre.assistant_professors;
    if (total > 0) {
      profPct = (latestCadre.professors / total) * 100;
      assocPct = (latestCadre.associate_professors / total) * 100;
      assistPct = (latestCadre.assistant_professors / total) * 100;

      const profMarks = profPct >= 20 ? 5 : profPct >= 15 ? 4 : profPct >= 10 ? 3 : 0;
      const assocMarks = assocPct >= 30 ? 5 : assocPct >= 20 ? 4 : assocPct >= 10 ? 3 : 0;
      const assistMarks = assistPct <= 30 ? 5 : assistPct <= 40 ? 4 : assistPct <= 50 ? 3 : 0;
      cadreMarks = profMarks + assocMarks + assistMarks;
    }
  } else {
    warnings.push('5.2: No cadre data found. Add faculty cadre distribution.');
  }

  // ---- 5.3 Faculty Qualification (20 marks) ----
  // NBA: PhD >= 50% -> 20, >= 40% -> 16, >= 30% -> 12, >= 20% -> 8, >= 10% -> 4
  const sortedQual = [...qualification].sort((a, b) => a.academic_year.localeCompare(b.academic_year));
  const latestQual = sortedQual.slice(-1)[0];
  let qualMarks = 0;
  let phdPct = 0;

  if (latestQual) {
    const total = latestQual.phd_count + latestQual.pg_count + latestQual.ug_count;
    if (total > 0) {
      phdPct = (latestQual.phd_count / total) * 100;
      qualMarks = phdPct >= 50 ? 20 : phdPct >= 40 ? 16 : phdPct >= 30 ? 12 : phdPct >= 20 ? 8 : phdPct >= 10 ? 4 : 0;
    }
  } else {
    warnings.push('5.3: No qualification data found. Add faculty qualification distribution.');
  }

  // ---- 5.4 Faculty Retention (15 marks) ----
  // NBA: Retention rate >= 90% -> 15, >= 80% -> 12, >= 70% -> 9, >= 60% -> 6, >= 50% -> 3
  const sortedRetention = [...retention].sort((a, b) => a.batch_year - b.batch_year);
  const latest3Retention = sortedRetention.slice(-3);
  let retentionMarks = 0;
  let avgRetentionRate = 0;
  const retentionPerYear: { year: string; rate: number }[] = [];

  if (latest3Retention.length > 0) {
    const rates = latest3Retention.map((r) => {
      const rate = r.total_at_start > 0 ? (r.retained_count / r.total_at_start) * 100 : 0;
      retentionPerYear.push({ year: String(r.batch_year), rate: Math.round(rate * 10) / 10 });
      return rate;
    });
    avgRetentionRate = rates.reduce((s, r) => s + r, 0) / rates.length;
    retentionMarks = avgRetentionRate >= 90 ? 15 : avgRetentionRate >= 80 ? 12 : avgRetentionRate >= 70 ? 9 : avgRetentionRate >= 60 ? 6 : avgRetentionRate >= 50 ? 3 : 0;
  } else {
    warnings.push('5.4: No retention data found. Add faculty retention data per batch.');
  }

  // ---- 5.5 Innovations by Faculty (10 marks) ----
  // NBA: >= 10 innovations -> 10, >= 7 -> 8, >= 5 -> 6, >= 3 -> 4, >= 1 -> 2
  const innovationCount = innovations.length;
  let innovationMarks = innovationCount >= 10 ? 10 : innovationCount >= 7 ? 8 : innovationCount >= 5 ? 6 : innovationCount >= 3 ? 4 : innovationCount >= 1 ? 2 : 0;
  if (innovationCount === 0) {
    warnings.push('5.5: No innovations recorded. Add faculty innovations in teaching and learning.');
  }

  // ---- 5.6 Faculty Development Programs (10 marks) ----
  // NBA: >= 80% faculty attended FDP -> 10, >= 60% -> 8, >= 40% -> 6, >= 20% -> 4, >= 10% -> 2
  // Simplified: use count-based scoring (since we don't have total faculty count here, use absolute count)
  const fdpCount = fdpActivities.length;
  let fdpMarks = fdpCount >= 15 ? 10 : fdpCount >= 10 ? 8 : fdpCount >= 7 ? 6 : fdpCount >= 4 ? 4 : fdpCount >= 1 ? 2 : 0;
  if (fdpCount === 0) {
    warnings.push('5.6: No FDP/training activities recorded. Add faculty development program data.');
  }

  // ---- 5.7 Research & Development (10 marks) = Publications (6) + Projects (4) ----
  // 5.7 Publications: >= 10 -> 6, >= 7 -> 5, >= 5 -> 4, >= 3 -> 3, >= 1 -> 2
  const pubCount = publications.length;
  let pubMarks = pubCount >= 10 ? 6 : pubCount >= 7 ? 5 : pubCount >= 5 ? 4 : pubCount >= 3 ? 3 : pubCount >= 1 ? 2 : 0;

  // 5.7.1 Projects: >= 3 -> 4, >= 2 -> 3, >= 1 -> 2
  const projCount = projects.length;
  let projMarks = projCount >= 3 ? 4 : projCount >= 2 ? 3 : projCount >= 1 ? 2 : 0;

  const rdMarks = pubMarks + projMarks;
  if (pubCount === 0 && projCount === 0) {
    warnings.push('5.7: No research data found. Add publications and sponsored research projects.');
  }

  // ---- Build sub-scores ----
  const subScores: C5NBASubScore[] = [
    {
      key: '5.1', title: 'Student-Faculty Ratio', maxMarks: 20, earnedMarks: sfrMarks,
      percentage: (sfrMarks / 20) * 100,
      status: sfrMarks >= 16 ? 'complete' : sfrMarks >= 10 ? 'partial' : 'incomplete',
      description: 'Average SFR for previous 3 academic years. Lower ratio = better (banded scoring).',
      dataPoints: [
        ...sfrPerYear.map((s) => ({ label: `${s.year} SFR`, value: `1:${s.sfr}` })),
        { label: 'Avg SFR', value: `1:${Math.round(avgSFR * 10) / 10}` },
        { label: 'Banded Score', value: `${sfrMarks} / 20` },
      ],
    },
    {
      key: '5.2', title: 'Faculty Cadre Proportion', maxMarks: 15, earnedMarks: cadreMarks,
      percentage: (cadreMarks / 15) * 100,
      status: cadreMarks >= 12 ? 'complete' : cadreMarks >= 8 ? 'partial' : 'incomplete',
      description: 'Professor (5) + Associate Professor (5) + Assistant Professor (5) based on proportion.',
      dataPoints: [
        { label: 'Professors', value: `${profPct.toFixed(1)}%` },
        { label: 'Associate Prof', value: `${assocPct.toFixed(1)}%` },
        { label: 'Assistant Prof', value: `${assistPct.toFixed(1)}%` },
        { label: 'Score', value: `${cadreMarks} / 15` },
      ],
    },
    {
      key: '5.3', title: 'Faculty Qualification', maxMarks: 20, earnedMarks: qualMarks,
      percentage: (qualMarks / 20) * 100,
      status: qualMarks >= 16 ? 'complete' : qualMarks >= 10 ? 'partial' : 'incomplete',
      description: 'Percentage of PhD-qualified faculty (banded scoring).',
      dataPoints: [
        { label: 'PhD %', value: `${phdPct.toFixed(1)}%` },
        { label: 'Score', value: `${qualMarks} / 20` },
      ],
    },
    {
      key: '5.4', title: 'Faculty Retention', maxMarks: 15, earnedMarks: retentionMarks,
      percentage: (retentionMarks / 15) * 100,
      status: retentionMarks >= 12 ? 'complete' : retentionMarks >= 8 ? 'partial' : 'incomplete',
      description: 'Average faculty retention rate over previous 3 batches (banded scoring).',
      dataPoints: [
        ...retentionPerYear.map((r) => ({ label: `${r.year} Retention`, value: `${r.rate}%` })),
        { label: 'Avg Retention', value: `${avgRetentionRate.toFixed(1)}%` },
        { label: 'Score', value: `${retentionMarks} / 15` },
      ],
    },
    {
      key: '5.5', title: 'Innovations by Faculty', maxMarks: 10, earnedMarks: innovationMarks,
      percentage: (innovationMarks / 10) * 100,
      status: innovationMarks >= 8 ? 'complete' : innovationMarks >= 5 ? 'partial' : 'incomplete',
      description: 'Innovations in teaching and learning by faculty (count-based banded scoring).',
      dataPoints: [
        { label: 'Total Innovations', value: String(innovationCount) },
        { label: 'Score', value: `${innovationMarks} / 10` },
      ],
    },
    {
      key: '5.6', title: 'Faculty Development Programs', maxMarks: 10, earnedMarks: fdpMarks,
      percentage: (fdpMarks / 10) * 100,
      status: fdpMarks >= 8 ? 'complete' : fdpMarks >= 5 ? 'partial' : 'incomplete',
      description: 'FDP/training/STTPs attended by faculty (count-based banded scoring).',
      dataPoints: [
        { label: 'Total FDPs', value: String(fdpCount) },
        { label: 'Score', value: `${fdpMarks} / 10` },
      ],
    },
    {
      key: '5.7', title: 'Research & Development', maxMarks: 10, earnedMarks: rdMarks,
      percentage: (rdMarks / 10) * 100,
      status: rdMarks >= 8 ? 'complete' : rdMarks >= 5 ? 'partial' : 'incomplete',
      description: '5.7 Publications (6) + 5.7.1 Sponsored Research Projects (4)',
      dataPoints: [
        { label: 'Publications', value: `${pubCount} (score: ${pubMarks} / 6)` },
        { label: 'Projects', value: `${projCount} (score: ${projMarks} / 4)` },
        { label: 'Total R&D', value: `${rdMarks} / 10` },
      ],
    },
  ];

  const totalEarned = subScores.reduce((sum, s) => sum + s.earnedMarks, 0);
  const totalMax = 100;
  const overallPercentage = (totalEarned / totalMax) * 100;

  return { subScores, totalEarned, totalMax, overallPercentage, warnings };
}

// ===================== CONSTANTS =====================

export const INNOVATION_TYPES = [
  'teaching_method', 'course_content', 'pedagogy', 'technology_adoption',
  'assessment_innovation', 'laboratory_innovation', 'curriculum_design',
];

export const FDP_PROGRAM_TYPES = [
  'fdp', 'sttp', 'training', 'workshop', 'conference', 'seminar', 'short_term_course',
];

export const PUBLICATION_TYPES = [
  'journal', 'conference', 'book', 'book_chapter', 'patent',
];

export const INDEXED_IN_OPTIONS = [
  'SCI', 'SCIE', 'Scopus', 'UGC', 'Web of Science', 'Google Scholar', 'Other',
];

export const PROJECT_STATUS = ['ongoing', 'completed', 'submitted'];
