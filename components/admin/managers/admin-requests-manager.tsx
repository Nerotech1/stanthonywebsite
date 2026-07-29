'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { RefreshCw, CheckCircle, XCircle, Clock, UserCheck } from 'lucide-react';

type AdminRequest = {
  id: string;
  user_id: string;
  email: string | null;
  status: string;
  created_at: string;
  reviewed_at: string | null;
};

export function AdminRequestsManager() {
  const [requests, setRequests] = useState<AdminRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  const load = () => {
    supabase
      .from('admin_requests')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setRequests(data as AdminRequest[]);
        setLoading(false);
      });
  };

  useEffect(load, []);

  const handleApprove = async (req: AdminRequest) => {
    setProcessing(req.id);
    try {
      // Add user to admins table
      const { error: insertErr } = await supabase
        .from('admins')
        .insert({ user_id: req.user_id, email: req.email });

      if (insertErr) {
        // Check if already an admin
        if (insertErr.code !== '23505') throw insertErr;
      }

      // Update request status
      await supabase
        .from('admin_requests')
        .update({
          status: 'approved',
          reviewed_by: (await supabase.auth.getUser()).data.user?.id,
          reviewed_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', req.id);

      load();
    } catch {
      // Error - could show a toast
    }
    setProcessing(null);
  };

  const handleReject = async (req: AdminRequest) => {
    setProcessing(req.id);
    try {
      await supabase
        .from('admin_requests')
        .update({
          status: 'rejected',
          reviewed_by: (await supabase.auth.getUser()).data.user?.id,
          reviewed_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', req.id);
      load();
    } catch {
      // Error
    }
    setProcessing(null);
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  const pending = requests.filter((r) => r.status === 'pending');
  const reviewed = requests.filter((r) => r.status !== 'pending');

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Staff Access Requests</h2>
        <button onClick={load} className="rounded-lg border border-border p-2 text-stone hover:bg-muted">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {pending.length === 0 && reviewed.length === 0 && (
        <p className="py-8 text-center font-sans text-sm text-stone">
          No staff access requests yet.
        </p>
      )}

      {/* Pending requests */}
      {pending.length > 0 && (
        <div className="mb-6">
          <h3 className="mb-3 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
            <Clock className="h-3.5 w-3.5" /> Pending Approval ({pending.length})
          </h3>
          <div className="space-y-2">
            {pending.map((req) => (
              <div
                key={req.id}
                className="flex items-center justify-between rounded-lg border border-gold/30 bg-gold/5 p-3"
              >
                <div>
                  <p className="font-sans text-sm font-medium text-foreground">{req.email}</p>
                  <p className="font-sans text-xs text-stone">
                    Requested {new Date(req.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleApprove(req)}
                    disabled={processing === req.id}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sage px-3 py-2 font-sans text-xs font-medium text-white transition-colors hover:bg-sage/90 disabled:opacity-50"
                  >
                    <CheckCircle className="h-3.5 w-3.5" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(req)}
                    disabled={processing === req.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 font-sans text-xs font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviewed requests */}
      {reviewed.length > 0 && (
        <div>
          <h3 className="mb-3 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
            Reviewed ({reviewed.length})
          </h3>
          <div className="space-y-2">
            {reviewed.map((req) => (
              <div
                key={req.id}
                className="flex items-center justify-between rounded-lg border border-border p-3 opacity-70"
              >
                <div>
                  <p className="font-sans text-sm font-medium text-foreground">{req.email}</p>
                  <p className="font-sans text-xs text-stone">
                    {new Date(req.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-sans text-xs font-medium ${
                    req.status === 'approved'
                      ? 'bg-sage/10 text-sage'
                      : 'bg-destructive/10 text-destructive'
                  }`}
                >
                  {req.status === 'approved' ? (
                    <><UserCheck className="h-3 w-3" /> Approved</>
                  ) : (
                    <><XCircle className="h-3 w-3" /> Rejected</>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
