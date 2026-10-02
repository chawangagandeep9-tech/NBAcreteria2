export interface DashboardStats {
  accreditation_readiness: number;
  criteria_completion: number;
  pending_actions: number;
  faculty_count: number;
  student_count: number;
  placements_count: number;
  criterion_scores: Record<string, number>;
  monthly_trend: { month: string; score: number }[];
  department_comparison: { name: string; score: number }[];
}
