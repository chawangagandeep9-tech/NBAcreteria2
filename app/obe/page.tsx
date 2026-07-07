'use client';

import { AppShell } from '@/components/app-shell';
import { OBEContent } from './obe-content';

export default function OBEPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <OBEContent />
    </AppShell>
  );
}
