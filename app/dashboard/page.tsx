'use client';

import { AppShell } from '@/components/app-shell';
import { DashboardContent } from './dashboard-content';

export default function DashboardPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <DashboardContent />
    </AppShell>
  );
}
