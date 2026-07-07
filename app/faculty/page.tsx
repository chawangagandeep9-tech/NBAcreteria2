'use client';

import { AppShell } from '@/components/app-shell';
import { FacultyContent } from './faculty-content';

export default function FacultyPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <FacultyContent />
    </AppShell>
  );
}
