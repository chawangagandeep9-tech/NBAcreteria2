'use client';

import { AppShell } from '@/components/app-shell';
import { AnalyticsContent } from './analytics-content';

export default function AnalyticsPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <AnalyticsContent />
    </AppShell>
  );
}
