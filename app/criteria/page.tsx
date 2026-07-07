'use client';

import { AppShell } from '@/components/app-shell';
import { CriteriaContent } from './criteria-content';

export default function CriteriaPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <CriteriaContent />
    </AppShell>
  );
}
