'use client';

import { ReactNode } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { useState } from 'react';

interface AppShellProps {
  children: ReactNode;
  user?: {
    name: string;
    email: string;
    role: string;
    college?: string;
    avatar?: string;
  };
}

export function AppShell({ children, user }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <Sidebar />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className={cn('lg:pl-64', 'transition-all duration-300')}>
        <Header
          onMenuClick={() => setMobileOpen(!mobileOpen)}
          user={user}
        />
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
