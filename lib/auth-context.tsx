'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from './supabase/client';

type AdminRequestStatus = 'pending' | 'approved' | 'rejected' | null;

type AuthContextType = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  adminRequestStatus: AdminRequestStatus;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  loading: true,
  isAdmin: false,
  adminRequestStatus: null,
  signIn: async () => ({ error: 'Not initialized' }),
  signUp: async () => ({ error: 'Not initialized' }),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRequestStatus, setAdminRequestStatus] = useState<AdminRequestStatus>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user) {
      setIsAdmin(false);
      setAdminRequestStatus(null);
      return;
    }
    (async () => {
      const { data: adminData } = await supabase
        .from('admins')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle();
      setIsAdmin(!!adminData);

      if (!adminData) {
        const { data: reqData } = await supabase
          .from('admin_requests')
          .select('status')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
        setAdminRequestStatus((reqData as { status: string } | null)?.status as AdminRequestStatus ?? null);
      } else {
        setAdminRequestStatus(null);
      }
    })();
  }, [session]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message || null };
  };

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error: error.message };
    if (data.user) {
      // Check if admins table is empty (bootstrap case — first admin auto-approved)
      const { data: existingAdmins } = await supabase
        .from('admins')
        .select('user_id')
        .limit(1);

      if (existingAdmins && existingAdmins.length === 0) {
        // No admins yet — first user becomes admin automatically
        await supabase.from('admins').insert({ user_id: data.user.id, email });
      } else {
        // Create a pending admin request for approval by existing admin
        await supabase.from('admin_requests').insert({
          user_id: data.user.id,
          email,
          status: 'pending',
        });
      }
    }
    return { error: null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider
      value={{ session, user: session?.user ?? null, loading, isAdmin, adminRequestStatus, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
