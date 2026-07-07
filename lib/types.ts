// NBA Accreditation Management System - Type Definitions

export type UserRole =
  | 'super_admin'
  | 'college_admin'
  | 'iqac_coordinator'
  | 'nba_coordinator'
  | 'department_hod'
  | 'faculty'
  | 'student'
  | 'auditor';

export type StatusType = 'active' | 'inactive' | 'pending' | 'suspended' | 'draft';
export type GenderType = 'male' | 'female' | 'other';

export interface College {
  id: string;
  name: string;
  code: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country: string;
  website?: string;
  email?: string;
  phone?: string;
  established_year?: number;
  affiliation?: string;
  university?: string;
  aicte_id?: string;
  naac_grade?: string;
  naac_score?: number;
  nba_accredited: boolean;
  nba_accreditation_date?: string;
  nba_validity_date?: string;
  logo_url?: string;
  status: StatusType;
  subscription_plan: string;
  settings?: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface Department {
  id: string;
  college_id: string;
  name: string;
  code: string;
  short_name?: string;
  hod_id?: string;
  establishment_year?: number;
  intake?: number;
  accredited: boolean;
  vision?: string;
  mission?: string;
  peo?: string;
  pso?: string;
  status: StatusType;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  college_id?: string;
  email: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  phone?: string;
  gender?: GenderType;
  date_of_birth?: string;
  profile_image_url?: string;
  department_id?: string;
  designation?: string;
  employee_id?: string;
  student_id?: string;
  enrollment_number?: string;
  batch_year?: number;
  semester?: number;
  status: StatusType;
  email_verified: boolean;
  mfa_enabled: boolean;
  last_login?: string;
  created_at: string;
  updated_at: string;
  college?: College;
  department?: Department;
}

export interface FacultyDetails {
  id: string;
  user_id: string;
  college_id: string;
  department_id: string;
  employee_code: string;
  joining_date: string;
  designation: string;
  employment_type?: string;
  teaching_experience_years?: number;
  industry_experience_years?: number;
  research_experience_years?: number;
  total_experience_years?: number;
  specialization?: string;
  api_score?: number;
  api_approved: boolean;
  status: StatusType;
  user?: User;
  department?: Department;
}

export interface StudentDetails {
  id: string;
  user_id: string;
  college_id: string;
  department_id: string;
  program_id: string;
  admission_number: string;
  registration_number?: string;
  admission_date?: string;
  batch_year: number;
  current_semester: number;
  section?: string;
  academic_status: string;
  cgpa?: number;
  sgpa?: number;
  father_name?: string;
  mother_name?: string;
  category?: string;
  user?: User;
  department?: Department;
}

export interface Program {
  id: string;
  college_id: string;
  department_id: string;
  name: string;
  code: string;
  degree: string;
  duration: number;
  credits?: number;
  intake?: number;
  status: StatusType;
}

export interface Subject {
  id: string;
  college_id: string;
  department_id: string;
  program_id: string;
  subject_code: string;
  subject_name: string;
  semester: number;
  credits: number;
  subject_type?: string;
  status: StatusType;
}

export interface Course {
  id: string;
  subject_id: string;
  semester_id: string;
  faculty_id?: string;
  section?: string;
  enrolled_students?: number;
  status: StatusType;
  subject?: Subject;
}

export interface ProgramOutcome {
  id: string;
  program_id: string;
  college_id: string;
  po_number: string;
  code: string;
  title: string;
  description: string;
  blooms_level?: string;
  target_attainment: number;
  current_attainment?: number;
  status: StatusType;
}

export interface ProgramSpecificOutcome {
  id: string;
  program_id: string;
  college_id: string;
  pso_number: string;
  code: string;
  title: string;
  description: string;
  target_attainment: number;
  current_attainment?: number;
  status: StatusType;
}

export interface CourseOutcome {
  id: string;
  subject_id: string;
  college_id: string;
  co_number: string;
  code: string;
  description: string;
  blooms_level: string;
  blooms_verb?: string;
  target_attainment: number;
  direct_attainment?: number;
  indirect_attainment?: number;
  total_attainment?: number;
  attainment_status?: string;
  status: StatusType;
  subject?: Subject;
}

export interface CoPoMapping {
  id: string;
  co_id: string;
  po_id: string;
  correlation_strength: number; // 1-3
  attainment_calculated?: number;
  status: StatusType;
  co?: CourseOutcome;
  po?: ProgramOutcome;
}

export interface CoPsoMapping {
  id: string;
  co_id: string;
  pso_id: string;
  correlation_strength: number;
  attainment_calculated?: number;
  status: StatusType;
}

export interface NBACriterion {
  id: string;
  criterion_number: number;
  name: string;
  description?: string;
  weightage?: number;
  max_marks?: number;
  parent_criterion_id?: string;
  is_sub_criterion: boolean;
  order_index: number;
  status: StatusType;
  parent?: NBACriterion;
  sub_criteria?: NBACriterion[];
}

export interface NBACriteriaConfig {
  id: string;
  college_id: string;
  criterion_id: string;
  department_id: string;
  is_enabled: boolean;
  weightage?: number;
  max_marks?: number;
  target_completion_date?: string;
  assigned_to?: string;
  status: StatusType;
  criterion?: NBACriterion;
}

export interface Document {
  id: string;
  college_id: string;
  department_id?: string;
  uploaded_by?: string;
  file_name: string;
  original_name: string;
  file_path: string;
  file_size?: number;
  file_type?: string;
  mime_type?: string;
  s3_url?: string;
  document_type?: string;
  category?: string;
  sub_category?: string;
  criterion_id?: string;
  tags?: string[];
  metadata?: Record<string, unknown>;
  is_verified: boolean;
  status: StatusType;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface EvidenceCollection {
  id: string;
  college_id: string;
  department_id?: string;
  criterion_id: string;
  academic_year_id: string;
  evidence_code: string;
  title: string;
  description?: string;
  expected_files?: string[];
  collected_files?: string[];
  document_ids?: string[];
  evidence_type?: string;
  is_complete: boolean;
  completion_percentage: number;
  quality_score?: number;
  status: StatusType;
  criterion?: NBACriterion;
}

export interface NBASarReport {
  id: string;
  college_id: string;
  department_id: string;
  academic_year_id: string;
  report_type: string;
  title: string;
  report_data?: Record<string, unknown>;
  pdf_url?: string;
  word_url?: string;
  excel_url?: string;
  status: StatusType;
  version: number;
  ai_generated: boolean;
  is_final: boolean;
  submitted: boolean;
  created_at: string;
  updated_at: string;
}

export interface GapAnalysis {
  id: string;
  college_id: string;
  department_id?: string;
  academic_year_id: string;
  criterion_id: string;
  current_status?: string;
  expected_status?: string;
  gap_description: string;
  root_cause?: string;
  impact?: string;
  remedial_actions?: string[];
  priority?: number;
  estimated_completion_date?: string;
  responsible_person?: string;
  ai_recommendation?: string;
  status: string;
  criterion?: NBACriterion;
}

export interface AccreditationReadiness {
  id: string;
  college_id: string;
  department_id?: string;
  academic_year_id: string;
  overall_score?: number;
  max_score: number;
  readiness_percentage?: number;
  criterion_scores?: Record<string, number>;
  ai_prediction?: number;
  ai_confidence?: number;
  recommendations?: string[];
  last_calculated?: string;
}

export interface Notification {
  id: string;
  college_id: string;
  user_id: string;
  notification_type: string;
  title: string;
  message: string;
  link?: string;
  priority: string;
  read_at?: string;
  created_at: string;
}

export interface Task {
  id: string;
  college_id: string;
  department_id?: string;
  assigned_by?: string;
  assigned_to: string;
  title: string;
  description?: string;
  task_type?: string;
  priority: string;
  due_date?: string;
  criterion_id?: string;
  status: string;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  college_id?: string;
  user_id?: string;
  action: string;
  resource_type: string;
  resource_id?: string;
  old_values?: Record<string, unknown>;
  new_values?: Record<string, unknown>;
  ip_address?: string;
  user_agent?: string;
  status: string;
  created_at: string;
  user?: User;
}

export interface DashboardStats {
  accreditation_readiness: number;
  criteria_completion: number;
  pending_actions: number;
  faculty_count: number;
  student_count: number;
  documents_uploaded: number;
  placements_count: number;
  publications_count: number;
  criterion_scores: Record<string, number>;
  monthly_trend: { month: string; score: number }[];
  department_comparison: { name: string; score: number }[];
}

export interface CoAttainment {
  id: string;
  co_id: string;
  semester_id: string;
  course_id: string;
  total_students: number;
  students_attained: number;
  direct_attainment_percentage: number;
  indirect_attainment_percentage: number;
  final_attainment: number;
  target_met: boolean;
  gap_analysis?: string;
  improvement_actions?: string;
}

export interface PoAttainment {
  id: string;
  po_id: string;
  program_id: string;
  academic_year_id: string;
  final_attainment: number;
  target_met: boolean;
  gap_analysis?: string;
}

export interface Publication {
  id: string;
  faculty_id: string;
  title: string;
  authors: string[];
  journal_name?: string;
  conference_name?: string;
  publication_type: string;
  indexing?: string;
  impact_factor?: number;
  citation_count: number;
  publication_date?: string;
  doi?: string;
  created_at: string;
}

export interface StudentPlacement {
  id: string;
  student_id: string;
  company_name: string;
  designation?: string;
  package_lpa?: number;
  placement_type: string;
  offer_date?: string;
  status: string;
}
