import type { DashboardStats } from './types';

export async function getDashboardStats(_collegeId: string): Promise<DashboardStats> {
  return {
    accreditation_readiness: 68,
    criteria_completion: 72,
    pending_actions: 12,
    faculty_count: 45,
    student_count: 1200,
    placements_count: 320,
    criterion_scores: {
      '1': 75,
      '2': 68,
      '3': 80,
      '4': 65,
      '5': 70,
      '6': 60,
      '7': 72,
    },
    monthly_trend: [
      { month: 'Jan', score: 45 },
      { month: 'Feb', score: 50 },
      { month: 'Mar', score: 55 },
      { month: 'Apr', score: 58 },
      { month: 'May', score: 62 },
      { month: 'Jun', score: 65 },
      { month: 'Jul', score: 68 },
    ],
    department_comparison: [
      { name: 'CSE', score: 78 },
      { name: 'ECE', score: 72 },
      { name: 'EEE', score: 65 },
      { name: 'ME', score: 60 },
      { name: 'AI', score: 82 },
    ],
  };
}
