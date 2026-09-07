'use client';

import { AppShell } from '@/components/app-shell';
import { Criterion5Content } from './criterion5-content';

export default function Criterion5Page() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <Criterion5Content />
    </AppShell>
  );
}
