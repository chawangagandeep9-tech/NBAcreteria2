'use client';

import { AppShell } from '@/components/app-shell';
import { Criterion6Content } from './criterion6-content';

export default function Criterion6Page() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <Criterion6Content />
    </AppShell>
  );
}
