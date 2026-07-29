'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { AdminDashboard } from '@/components/admin/admin-dashboard';
import { Church, UserPlus, LogIn, ShieldAlert, Clock, XCircle } from 'lucide-react';

export default function AdminPage() {
  const { user, loading, isAdmin, adminRequestStatus, signIn, signUp, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-burgundy border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitting(true);
      setError(null);
      const { error } =
        mode === 'signin'
          ? await signIn(email, password)
          : await signUp(email, password);
      if (error) setError(error);
      setSubmitting(false);
    };

    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-lg">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
              <Church className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h1 className="font-serif text-2xl font-bold text-burgundy">
              {mode === 'signin' ? 'Staff Login' : 'Create Admin Account'}
            </h1>
            <p className="mt-1 font-sans text-sm text-foreground/60">
              {mode === 'signin'
                ? 'Sign in to manage parish content'
                : 'Set up the first administrator account'}
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block font-sans text-sm font-medium text-foreground">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
              />
            </div>
            <div>
              <label className="mb-1 block font-sans text-sm font-medium text-foreground">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
              />
            </div>
            {error && (
              <p className="rounded-lg bg-destructive/10 p-3 font-sans text-sm text-destructive">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-burgundy px-4 py-2.5 font-sans text-sm font-semibold text-cream transition-colors hover:bg-burgundy-deep disabled:opacity-50"
            >
              {mode === 'signin' ? (
                <>
                  <LogIn className="h-4 w-4" />
                  {submitting ? 'Signing in...' : 'Sign In'}
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" />
                  {submitting ? 'Creating...' : 'Create Account'}
                </>
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            {mode === 'signin' ? (
              <button
                onClick={() => {
                  setMode('signup');
                  setError(null);
                }}
                className="font-sans text-xs text-burgundy hover:underline"
              >
                Need to create an admin account? Sign up
              </button>
            ) : (
              <button
                onClick={() => {
                  setMode('signin');
                  setError(null);
                }}
                className="font-sans text-xs text-burgundy hover:underline"
              >
                Already have an account? Sign in
              </button>
            )}
          </div>

          <p className="mt-4 text-center font-sans text-xs text-stone">
            Authorized parish staff only. Contact the office if you need access.
          </p>
        </div>
      </div>
    );
  }

  if (user && !isAdmin) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 text-center shadow-lg">
          {adminRequestStatus === 'pending' ? (
            <>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                <Clock className="h-7 w-7" />
              </div>
              <h1 className="mb-2 font-serif text-xl font-bold text-foreground">Access Pending</h1>
              <p className="mb-6 font-sans text-sm text-foreground/70">
                Your registration has been received. An administrator needs to approve your access before you can manage parish content. Please check back later.
              </p>
            </>
          ) : adminRequestStatus === 'rejected' ? (
            <>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <XCircle className="h-7 w-7" />
              </div>
              <h1 className="mb-2 font-serif text-xl font-bold text-foreground">Access Denied</h1>
              <p className="mb-6 font-sans text-sm text-foreground/70">
                Your request for admin access was not approved. Please contact the parish office if you believe this is an error.
              </p>
            </>
          ) : (
            <>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <ShieldAlert className="h-7 w-7" />
              </div>
              <h1 className="mb-2 font-serif text-xl font-bold text-foreground">Not Authorized</h1>
              <p className="mb-6 font-sans text-sm text-foreground/70">
                You are signed in as {user.email}, but your account does not have admin access. Please contact the parish office to request access.
              </p>
            </>
          )}
          <button
            onClick={signOut}
            className="rounded-lg border border-border bg-background px-6 py-2.5 font-sans text-sm font-medium text-foreground/70 transition-colors hover:bg-muted"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return <AdminDashboard onSignOut={signOut} />;
}
