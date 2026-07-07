'use client';

import { AppShell } from '@/components/app-shell';
import { StudentsContent } from './students-content';

export default function StudentsPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <StudentsContent />
    </AppShell>
  );
}
