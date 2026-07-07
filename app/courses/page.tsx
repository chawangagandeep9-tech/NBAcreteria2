'use client';

import { AppShell } from '@/components/app-shell';
import { CoursesContent } from './courses-content';

export default function CoursesPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <CoursesContent />
    </AppShell>
  );
}
