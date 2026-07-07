'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, getUserProfile } from './supabase';

interface UserProfile {
  id: string;
  college_id?: string;
  email: string;
  role: string;
  first_name: string;
  last_name: string;
  department_id?: string;
  designation?: string;
  college?: {
    id: string;
    name: string;
    code: string;
    logo_url?: string;
  };
  department?: {
    id: string;
    name: string;
    code: string;
  };
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchProfile(userId: string) {
    try {
      const profileData = await getUserProfile(userId);
      setProfile(profileData);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setProfile(null);
    setSession(null);
  }

  async function refreshProfile() {
    if (user) {
      await fetchProfile(user.id);
    }
  }

  const value = {
    user,
    profile,
    session,
    loading,
    signIn,
    signOut,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Role-based access control helper
export function hasRole(profile: UserProfile | null, roles: string[]): boolean {
  if (!profile) return false;
  return roles.includes(profile.role);
}

// Check if user has specific permission
export function hasPermission(
  profile: UserProfile | null,
  permission: string
): boolean {
  if (!profile) return false;

  const rolePermissions: Record<string, string[]> = {
    super_admin: ['all'],
    college_admin: [
      'manage_college',
      'manage_departments',
      'manage_users',
      'manage_faculty',
      'manage_students',
      'manage_courses',
      'manage_obe',
      'manage_documents',
      'manage_sar',
      'view_analytics',
      'manage_settings',
    ],
    iqac_coordinator: [
      'manage_quality',
      'manage_documents',
      'manage_obe',
      'view_analytics',
      'manage_sar',
    ],
    nba_coordinator: [
      'manage_nba',
      'manage_criteria',
      'manage_evidence',
      'manage_documents',
      'manage_sar',
      'view_analytics',
    ],
    department_hod: [
      'manage_department',
      'manage_faculty',
      'manage_students',
      'manage_courses',
      'manage_obe',
      'manage_documents',
      'view_analytics',
    ],
    faculty: [
      'view_courses',
      'manage_assessments',
      'view_students',
      'upload_documents',
      'view_obe',
    ],
    student: ['view_courses', 'view_results', 'upload_assignments'],
    auditor: ['view_all', 'view_audit', 'view_reports'],
  };

  const userPermissions = rolePermissions[profile.role] || [];
  return (
    userPermissions.includes('all') || userPermissions.includes(permission)
  );
}
