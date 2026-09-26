import { supabase } from '@/lib/supabase';

// ===================== TYPES =====================

export interface C6Laboratory {
  id: string;
  lab_name: string;
  lab_code: string | null;
  department: string;
  academic_year: string;
  floor_area_sqm: number;
  capacity: number;
  utilization_pct: number;
  lab_in_charge: string | null;
  established_year: number | null;
  purpose: string | null;
  created_at: string;
}

export interface C6Equipment {
  id: string;
  lab_id: string | null;
  equipment_name: string;
  make_model: string | null;
  department: string;
  academic_year: string;
  quantity: number;
  unit_cost: number;
  purchase_date: string | null;
  condition_status: string;
  status: string;
  last_service_date: string | null;
  created_at: string;
}

export interface C6TechnicalStaff {
  id: string;
  name: string;
  designation: string;
  department: string;
  academic_year: string;
  qualification: string | null;
  lab_assigned: string | null;
  experience_years: number;
  employment_type: string;
  status: string;
  created_at: string;
}

export interface C6MaintenanceRecord {
  id: string;
  lab_id: string | null;
  equipment_name: string | null;
  department: string;
  academic_year: string;
  maintenance_type: string;
  description: string | null;
  cost: number;
  service_date: string | null;
  next_service_date: string | null;
  performed_by: string | null;
  status: string;
  created_at: string;
}

export interface C6ProjectLab {
  id: string;
  project_title: string;
  department: string;
  academic_year: string;
  lab_name: string | null;
  student_count: number;
  faculty_mentor: string | null;
  funding_source: string | null;
  amount: number;
  outcome: string | null;
  start_date: string | null;
  end_date: string | null;
  status: string;
  created_at: string;
}

export interface C6SafetyChecklist {
  id: string;
  lab_name: string;
  department: string;
  academic_year: string;
  fire_safety: boolean;
  first_aid: boolean;
  emergency_exit: boolean;
  electrical_safety: boolean;
  chemical_safety: boolean;
  safety_training: boolean;
  signage: boolean;
  ppe: boolean;
  inspection_date: string | null;
  inspected_by: string | null;
  remarks: string | null;
  compliance_pct: number;
  created_at: string;
}

export interface C6Evidence {
  id: string;
  sub_criterion: string;
  department: string;
  academic_year: string;
  title: string;
  description: string | null;
  file_url: string | null;
  file_type: string | null;
  uploaded_by: string | null;
  verification_status: string;
  verified_by: string | null;
  verified_at: string | null;
  created_at: string;
}

export interface C6Marks {
  id: string;
  sub_criterion: string;
  department: string;
  academic_year: string;
  max_marks: number;
  earned_marks: number;
  verification_status: string;
  remarks: string | null;
  created_at: string;
}

export interface C6CalculationHistory {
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

export async function fetchLaboratories(): Promise<C6Laboratory[]> {
  const { data, error } = await supabase.from('c6_laboratories').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6Laboratory[];
}

export async function fetchEquipment(): Promise<C6Equipment[]> {
  const { data, error } = await supabase.from('c6_equipment').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6Equipment[];
}

export async function fetchTechnicalStaff(): Promise<C6TechnicalStaff[]> {
  const { data, error } = await supabase.from('c6_technical_staff').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6TechnicalStaff[];
}

export async function fetchMaintenanceRecords(): Promise<C6MaintenanceRecord[]> {
  const { data, error } = await supabase.from('c6_maintenance_records').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6MaintenanceRecord[];
}

export async function fetchProjectLabs(): Promise<C6ProjectLab[]> {
  const { data, error } = await supabase.from('c6_project_labs').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6ProjectLab[];
}

export async function fetchSafetyChecklists(): Promise<C6SafetyChecklist[]> {
  const { data, error } = await supabase.from('c6_safety_checklists').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6SafetyChecklist[];
}

export async function fetchEvidence(): Promise<C6Evidence[]> {
  const { data, error } = await supabase.from('c6_evidence').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6Evidence[];
}

export async function fetchMarks(): Promise<C6Marks[]> {
  const { data, error } = await supabase.from('c6_marks').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as C6Marks[];
}

export async function fetchCalculationHistory(): Promise<C6CalculationHistory[]> {
  const { data, error } = await supabase.from('c6_calculation_history').select('*').order('created_at', { ascending: false }).limit(20);
  if (error) throw error;
  return data as C6CalculationHistory[];
}

// ===================== UPSERT (unique-constraint tables) =====================

export async function upsertLaboratory(data: Partial<C6Laboratory> & { lab_name: string; academic_year: string }): Promise<C6Laboratory> {
  const { data: result, error } = await supabase
    .from('c6_laboratories')
    .upsert(data, { onConflict: 'lab_name,academic_year' })
    .select().single();
  if (error) throw error;
  return result as C6Laboratory;
}

export async function upsertSafetyChecklist(data: Partial<C6SafetyChecklist> & { lab_name: string; academic_year: string }): Promise<C6SafetyChecklist> {
  const { data: result, error } = await supabase
    .from('c6_safety_checklists')
    .upsert(data, { onConflict: 'lab_name,academic_year' })
    .select().single();
  if (error) throw error;
  return result as C6SafetyChecklist;
}

export async function upsertMarks(data: Partial<C6Marks> & { sub_criterion: string; department: string; academic_year: string }): Promise<C6Marks> {
  const { data: result, error } = await supabase
    .from('c6_marks')
    .upsert(data, { onConflict: 'sub_criterion,department,academic_year' })
    .select().single();
  if (error) throw error;
  return result as C6Marks;
}

// ===================== INSERT/DELETE (list-type tables) =====================

export async function insertEquipment(data: Partial<C6Equipment>): Promise<C6Equipment> {
  const { data: result, error } = await supabase.from('c6_equipment').insert(data).select().single();
  if (error) throw error;
  return result as C6Equipment;
}
export async function deleteEquipment(id: string): Promise<void> {
  const { error } = await supabase.from('c6_equipment').delete().eq('id', id);
  if (error) throw error;
}

export async function insertTechnicalStaff(data: Partial<C6TechnicalStaff>): Promise<C6TechnicalStaff> {
  const { data: result, error } = await supabase.from('c6_technical_staff').insert(data).select().single();
  if (error) throw error;
  return result as C6TechnicalStaff;
}
export async function deleteTechnicalStaff(id: string): Promise<void> {
  const { error } = await supabase.from('c6_technical_staff').delete().eq('id', id);
  if (error) throw error;
}

export async function insertMaintenance(data: Partial<C6MaintenanceRecord>): Promise<C6MaintenanceRecord> {
  const { data: result, error } = await supabase.from('c6_maintenance_records').insert(data).select().single();
  if (error) throw error;
  return result as C6MaintenanceRecord;
}
export async function deleteMaintenance(id: string): Promise<void> {
  const { error } = await supabase.from('c6_maintenance_records').delete().eq('id', id);
  if (error) throw error;
}

export async function insertProjectLab(data: Partial<C6ProjectLab>): Promise<C6ProjectLab> {
  const { data: result, error } = await supabase.from('c6_project_labs').insert(data).select().single();
  if (error) throw error;
  return result as C6ProjectLab;
}
export async function deleteProjectLab(id: string): Promise<void> {
  const { error } = await supabase.from('c6_project_labs').delete().eq('id', id);
  if (error) throw error;
}

export async function insertEvidence(data: Partial<C6Evidence>): Promise<C6Evidence> {
  const { data: result, error } = await supabase.from('c6_evidence').insert(data).select().single();
  if (error) throw error;
  return result as C6Evidence;
}
export async function deleteEvidence(id: string): Promise<void> {
  const { error } = await supabase.from('c6_evidence').delete().eq('id', id);
  if (error) throw error;
}

export async function deleteLaboratory(id: string): Promise<void> {
  const { error } = await supabase.from('c6_laboratories').delete().eq('id', id);
  if (error) throw error;
}

export async function deleteSafetyChecklist(id: string): Promise<void> {
  const { error } = await supabase.from('c6_safety_checklists').delete().eq('id', id);
  if (error) throw error;
}

export async function deleteMarks(id: string): Promise<void> {
  const { error } = await supabase.from('c6_marks').delete().eq('id', id);
  if (error) throw error;
}

export async function insertCalculationHistory(entry: Omit<C6CalculationHistory, 'id' | 'created_at'>): Promise<void> {
  const { error } = await supabase.from('c6_calculation_history').insert(entry);
  if (error) throw error;
}

// ===================== NBA SCORING ENGINE (Criterion 6, 80 marks) =====================
// 6.1 Labs & technical manpower (30) | 6.2 Additional facilities (25)
// 6.3 Lab maintenance & ambience (10) | 6.4 Project laboratory (5)
// 6.5 Safety measures (10) = 80

export interface C6NBASubScore {
  key: string;
  title: string;
  maxMarks: number;
  earnedMarks: number;
  percentage: number;
  status: 'complete' | 'partial' | 'incomplete';
  description: string;
  guidelines: string[];
  dataPoints: { label: string; value: string }[];
}

export interface C6NBAScore {
  subScores: C6NBASubScore[];
  totalEarned: number;
  totalMax: number;
  overallPercentage: number;
  warnings: string[];
  evidenceUploaded: number;
  evidencePending: number;
  labUtilization: number;
  safetyCompliance: number;
}

export const C6_SUB_CRITERIA = [
  { key: '6.1', title: 'Adequate & well-equipped laboratories and technical manpower', maxMarks: 30 },
  { key: '6.2', title: 'Additional facilities for improving laboratory learning', maxMarks: 25 },
  { key: '6.3', title: 'Laboratory maintenance & overall ambience', maxMarks: 10 },
  { key: '6.4', title: 'Project laboratory', maxMarks: 5 },
  { key: '6.5', title: 'Safety measures in laboratories', maxMarks: 10 },
];

export const C6_GUIDELINES: Record<string, string[]> = {
  '6.1': [
    'Number of laboratories available vs. required as per norms',
    'Adequacy of equipment and machinery for student strength',
    'Qualification and adequacy of technical manpower',
    'Lab manuals and standard operating procedures available',
    'Internet and computing facilities in labs',
  ],
  '6.2': [
    'Simulation software and virtual labs',
    'Modern instruments beyond curriculum requirements',
    'Industry-sponsored labs or Centers of Excellence',
    'ICT-enabled teaching aids in laboratories',
    'Additional library resources in lab area',
  ],
  '6.3': [
    'Preventive maintenance schedule and records',
    'Equipment servicing frequency and log',
    'Lab cleanliness, lighting, and ventilation',
    'Ambience and ergonomics of workspaces',
    'Calibration records for measuring instruments',
  ],
  '6.4': [
    'Dedicated project laboratory for student projects',
    'Equipment and components available for projects',
    'Industry/real-world project assignments',
    'Funding support for student projects',
    'Project outcomes and deliverables documented',
  ],
  '6.5': [
    'Fire safety equipment (extinguishers, alarms)',
    'First aid kit availability and accessibility',
    'Emergency exit routes clearly marked',
    'Electrical safety (earthing, MCBs, isolation)',
    'Chemical safety storage and handling protocols',
    'Safety training conducted for students and staff',
    'Safety signage displayed in labs',
    'Personal Protective Equipment (PPE) provided',
  ],
};

export function computeC6NBAScore(
  labs: C6Laboratory[],
  equipment: C6Equipment[],
  staff: C6TechnicalStaff[],
  maintenance: C6MaintenanceRecord[],
  projects: C6ProjectLab[],
  safety: C6SafetyChecklist[],
  evidence: C6Evidence[],
  marks: C6Marks[]
): C6NBAScore {
  const warnings: string[] = [];

  // Use marks entries if available, otherwise compute from data
  const marksMap = new Map<string, C6Marks>();
  for (const m of marks) {
    marksMap.set(`${m.sub_criterion}|${m.department}|${m.academic_year}`, m);
  }

  // ---- 6.1 Labs & Technical Manpower (30 marks) ----
  // Labs adequacy (15) + Equipment adequacy (10) + Technical staff (5)
  let labScore = 0;
  const labCount = labs.length;
  const totalEquipment = equipment.reduce((s, e) => s + (e.quantity || 0), 0);
  const activeStaff = staff.filter((s) => s.status === 'active').length;

  // Lab adequacy: >= 8 labs -> 15, >= 6 -> 12, >= 4 -> 9, >= 2 -> 6, >= 1 -> 3
  const labAdequacy = labCount >= 8 ? 15 : labCount >= 6 ? 12 : labCount >= 4 ? 9 : labCount >= 2 ? 6 : labCount >= 1 ? 3 : 0;
  // Equipment adequacy: >= 50 items -> 10, >= 30 -> 8, >= 20 -> 6, >= 10 -> 4, >= 5 -> 2
  const equipAdequacy = totalEquipment >= 50 ? 10 : totalEquipment >= 30 ? 8 : totalEquipment >= 20 ? 6 : totalEquipment >= 10 ? 4 : totalEquipment >= 5 ? 2 : 0;
  // Technical staff: >= 10 -> 5, >= 7 -> 4, >= 5 -> 3, >= 3 -> 2, >= 1 -> 1
  const staffAdequacy = activeStaff >= 10 ? 5 : activeStaff >= 7 ? 4 : activeStaff >= 5 ? 3 : activeStaff >= 3 ? 2 : activeStaff >= 1 ? 1 : 0;

  labScore = labAdequacy + equipAdequacy + staffAdequacy;
  if (labCount === 0) warnings.push('6.1: No laboratories registered. Add laboratory details.');
  if (activeStaff === 0) warnings.push('6.1: No technical staff recorded. Add technical manpower details.');

  // ---- 6.2 Additional Facilities (25 marks) ----
  // Based on equipment with modern/specialized status and utilization
  const modernEquipment = equipment.filter((e) => e.condition_status === 'excellent' || e.condition_status === 'good').length;
  const avgUtilization = labs.length > 0 ? labs.reduce((s, l) => s + (l.utilization_pct || 0), 0) / labs.length : 0;
  // Additional facilities: based on modern equipment count + utilization
  // >= 20 modern + util >= 80% -> 25, >= 15 -> 20, >= 10 -> 15, >= 5 -> 10, >= 1 -> 5
  let additionalScore = 0;
  if (modernEquipment >= 20 && avgUtilization >= 80) additionalScore = 25;
  else if (modernEquipment >= 15 && avgUtilization >= 70) additionalScore = 20;
  else if (modernEquipment >= 10 && avgUtilization >= 60) additionalScore = 15;
  else if (modernEquipment >= 5) additionalScore = 10;
  else if (modernEquipment >= 1) additionalScore = 5;
  if (modernEquipment === 0) warnings.push('6.2: No additional/specialized facilities recorded.');

  // ---- 6.3 Lab Maintenance & Ambience (10 marks) ----
  const maintenanceCount = maintenance.length;
  const completedMaintenance = maintenance.filter((m) => m.status === 'completed').length;
  // >= 10 records with > 80% completion -> 10, >= 7 -> 8, >= 5 -> 6, >= 3 -> 4, >= 1 -> 2
  let maintenanceScore = 0;
  if (maintenanceCount >= 10 && completedMaintenance / Math.max(maintenanceCount, 1) >= 0.8) maintenanceScore = 10;
  else if (maintenanceCount >= 7) maintenanceScore = 8;
  else if (maintenanceCount >= 5) maintenanceScore = 6;
  else if (maintenanceCount >= 3) maintenanceScore = 4;
  else if (maintenanceCount >= 1) maintenanceScore = 2;
  if (maintenanceCount === 0) warnings.push('6.3: No maintenance records found. Add lab maintenance logs.');

  // ---- 6.4 Project Laboratory (5 marks) ----
  const projectCount = projects.length;
  // >= 5 projects -> 5, >= 3 -> 4, >= 2 -> 3, >= 1 -> 2
  let projectScore = projectCount >= 5 ? 5 : projectCount >= 3 ? 4 : projectCount >= 2 ? 3 : projectCount >= 1 ? 2 : 0;
  if (projectCount === 0) warnings.push('6.4: No project laboratory entries found.');

  // ---- 6.5 Safety Measures (10 marks) ----
  const safetyChecklists = safety.length;
  let safetyScore = 0;
  let avgCompliance = 0;
  if (safetyChecklists > 0) {
    avgCompliance = safety.reduce((s, c) => s + (c.compliance_pct || 0), 0) / safetyChecklists;
    // >= 90% compliance -> 10, >= 80% -> 8, >= 70% -> 6, >= 50% -> 4, >= 30% -> 2
    safetyScore = avgCompliance >= 90 ? 10 : avgCompliance >= 80 ? 8 : avgCompliance >= 70 ? 6 : avgCompliance >= 50 ? 4 : avgCompliance >= 30 ? 2 : 0;
  } else {
    warnings.push('6.5: No safety checklists recorded. Add lab safety inspection data.');
  }

  // Override with manual marks entries if they exist (and are higher or verified)
  const sub6_1Mark = marks.find((m) => m.sub_criterion === '6.1' && m.verification_status === 'verified');
  const sub6_2Mark = marks.find((m) => m.sub_criterion === '6.2' && m.verification_status === 'verified');
  const sub6_3Mark = marks.find((m) => m.sub_criterion === '6.3' && m.verification_status === 'verified');
  const sub6_4Mark = marks.find((m) => m.sub_criterion === '6.4' && m.verification_status === 'verified');
  const sub6_5Mark = marks.find((m) => m.sub_criterion === '6.5' && m.verification_status === 'verified');

  if (sub6_1Mark) labScore = Math.max(labScore, sub6_1Mark.earned_marks);
  if (sub6_2Mark) additionalScore = Math.max(additionalScore, sub6_2Mark.earned_marks);
  if (sub6_3Mark) maintenanceScore = Math.max(maintenanceScore, sub6_3Mark.earned_marks);
  if (sub6_4Mark) projectScore = Math.max(projectScore, sub6_4Mark.earned_marks);
  if (sub6_5Mark) safetyScore = Math.max(safetyScore, sub6_5Mark.earned_marks);

  // ---- Build sub-scores ----
  const subScores: C6NBASubScore[] = [
    {
      key: '6.1', title: 'Adequate & well-equipped laboratories and technical manpower',
      maxMarks: 30, earnedMarks: labScore,
      percentage: (labScore / 30) * 100,
      status: labScore >= 24 ? 'complete' : labScore >= 15 ? 'partial' : 'incomplete',
      description: 'Lab adequacy (15) + Equipment adequacy (10) + Technical manpower (5)',
      guidelines: C6_GUIDELINES['6.1'],
      dataPoints: [
        { label: 'Total Labs', value: String(labCount) },
        { label: 'Total Equipment', value: String(totalEquipment) },
        { label: 'Active Technical Staff', value: String(activeStaff) },
        { label: 'Score', value: `${labScore} / 30` },
      ],
    },
    {
      key: '6.2', title: 'Additional facilities for improving laboratory learning',
      maxMarks: 25, earnedMarks: additionalScore,
      percentage: (additionalScore / 25) * 100,
      status: additionalScore >= 20 ? 'complete' : additionalScore >= 12 ? 'partial' : 'incomplete',
      description: 'Modern/specialized equipment + lab utilization rate',
      guidelines: C6_GUIDELINES['6.2'],
      dataPoints: [
        { label: 'Modern Equipment', value: String(modernEquipment) },
        { label: 'Avg Utilization', value: `${avgUtilization.toFixed(1)}%` },
        { label: 'Score', value: `${additionalScore} / 25` },
      ],
    },
    {
      key: '6.3', title: 'Laboratory maintenance & overall ambience',
      maxMarks: 10, earnedMarks: maintenanceScore,
      percentage: (maintenanceScore / 10) * 100,
      status: maintenanceScore >= 8 ? 'complete' : maintenanceScore >= 5 ? 'partial' : 'incomplete',
      description: 'Maintenance records and completion rate',
      guidelines: C6_GUIDELINES['6.3'],
      dataPoints: [
        { label: 'Maintenance Records', value: String(maintenanceCount) },
        { label: 'Completed', value: `${completedMaintenance} / ${maintenanceCount}` },
        { label: 'Score', value: `${maintenanceScore} / 10` },
      ],
    },
    {
      key: '6.4', title: 'Project laboratory',
      maxMarks: 5, earnedMarks: projectScore,
      percentage: (projectScore / 5) * 100,
      status: projectScore >= 4 ? 'complete' : projectScore >= 2 ? 'partial' : 'incomplete',
      description: 'Student project lab entries and outcomes',
      guidelines: C6_GUIDELINES['6.4'],
      dataPoints: [
        { label: 'Projects', value: String(projectCount) },
        { label: 'Score', value: `${projectScore} / 5` },
      ],
    },
    {
      key: '6.5', title: 'Safety measures in laboratories',
      maxMarks: 10, earnedMarks: safetyScore,
      percentage: (safetyScore / 10) * 100,
      status: safetyScore >= 8 ? 'complete' : safetyScore >= 5 ? 'partial' : 'incomplete',
      description: 'Safety compliance based on checklist inspections',
      guidelines: C6_GUIDELINES['6.5'],
      dataPoints: [
        { label: 'Safety Checklists', value: String(safetyChecklists) },
        { label: 'Avg Compliance', value: `${avgCompliance.toFixed(1)}%` },
        { label: 'Score', value: `${safetyScore} / 10` },
      ],
    },
  ];

  const totalEarned = subScores.reduce((sum, s) => sum + s.earnedMarks, 0);
  const totalMax = 80;
  const overallPercentage = (totalEarned / totalMax) * 100;

  const evidenceUploaded = evidence.length;
  const evidencePending = evidence.filter((e) => e.verification_status === 'pending').length;

  return {
    subScores, totalEarned, totalMax, overallPercentage, warnings,
    evidenceUploaded, evidencePending,
    labUtilization: avgUtilization,
    safetyCompliance: avgCompliance,
  };
}

// ===================== CONSTANTS =====================

export const DEPARTMENTS = ['Computer Science', 'Electronics', 'Mechanical', 'Civil'];
export const ACADEMIC_YEARS = ['2025-2026', '2024-2025', '2023-2024', '2022-2023', '2021-2022'];
export const EQUIPMENT_CONDITIONS = ['excellent', 'good', 'fair', 'poor', 'damaged'];
export const EQUIPMENT_STATUS = ['operational', 'under_repair', 'non_functional', 'obsolete'];
export const MAINTENANCE_TYPES = ['preventive', 'corrective', 'calibration', 'upgrade', 'annual'];
export const MAINTENANCE_STATUS = ['completed', 'in_progress', 'scheduled', 'overdue'];
export const PROJECT_STATUS = ['ongoing', 'completed', 'submitted', 'dropped'];
export const EMPLOYMENT_TYPES = ['regular', 'contract', 'guest', 'outsourced'];
export const STAFF_STATUS = ['active', 'on_leave', 'inactive'];
export const VERIFICATION_STATUSES = ['pending', 'verified', 'rejected'];
export const SUB_CRITERIA_KEYS = ['6.1', '6.2', '6.3', '6.4', '6.5'];

export const SAFETY_CHECKLIST_ITEMS = [
  { key: 'fire_safety', label: 'Fire Safety (extinguishers, alarms)' },
  { key: 'first_aid', label: 'First Aid Kit' },
  { key: 'emergency_exit', label: 'Emergency Exit Routes' },
  { key: 'electrical_safety', label: 'Electrical Safety (earthing, MCBs)' },
  { key: 'chemical_safety', label: 'Chemical Safety Storage' },
  { key: 'safety_training', label: 'Safety Training Conducted' },
  { key: 'signage', label: 'Safety Signage Displayed' },
  { key: 'ppe', label: 'Personal Protective Equipment' },
] as const;
