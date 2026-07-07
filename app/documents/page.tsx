'use client';

import { AppShell } from '@/components/app-shell';
import { DocumentsContent } from './documents-content';

export default function DocumentsPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <DocumentsContent />
    </AppShell>
  );
}
