'use client';

import { AppShell } from '@/components/app-shell';
import { SettingsContent } from './settings-content';

export default function SettingsPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <SettingsContent />
    </AppShell>
  );
}
