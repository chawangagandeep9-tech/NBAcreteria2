'use client';

import { AppShell } from '@/components/app-shell';
import { AIContent } from './ai-content';

export default function AIPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <AIContent />
    </AppShell>
  );
}
