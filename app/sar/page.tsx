'use client';

import { AppShell } from '@/components/app-shell';
import { SARContent } from './sar-content';

export default function SARPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <SARContent />
    </AppShell>
  );
}
