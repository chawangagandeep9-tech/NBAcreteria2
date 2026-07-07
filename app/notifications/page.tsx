'use client';

import { AppShell } from '@/components/app-shell';
import { NotificationsContent } from './notifications-content';

export default function NotificationsPage() {
  const mockUser = {
    name: 'Dr. John Smith',
    email: 'john.smith@college.edu',
    role: 'NBA Coordinator',
    college: 'ABC Engineering College',
  };

  return (
    <AppShell user={mockUser}>
      <NotificationsContent />
    </AppShell>
  );
}
