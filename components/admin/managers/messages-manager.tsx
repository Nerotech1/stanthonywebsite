'use client';

import { useEffect, useState } from 'react';
import { supabase, ContactSubmission, PrayerRequest } from '@/lib/supabase/client';
import { Trash2, RefreshCw, Check, Mail, Heart } from 'lucide-react';

export function MessagesManager() {
  const [messages, setMessages] = useState<ContactSubmission[]>([]);
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'messages' | 'prayers'>('messages');

  const load = () => {
    Promise.all([
      supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }),
      supabase.from('prayer_requests').select('*').order('created_at', { ascending: false }),
    ]).then(([m, p]) => {
      if (m.data) setMessages(m.data);
      if (p.data) setPrayers(p.data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const markRead = async (id: string) => {
    await supabase.from('contact_submissions').update({ is_read: true }).eq('id', id);
    load();
  };

  const deleteMessage = async (id: string) => {
    await supabase.from('contact_submissions').delete().eq('id', id);
    load();
  };

  const approvePrayer = async (p: PrayerRequest) => {
    await supabase.from('prayer_requests').update({ is_approved: !p.is_approved }).eq('id', p.id);
    load();
  };

  const deletePrayer = async (id: string) => {
    await supabase.from('prayer_requests').delete().eq('id', id);
    load();
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  const pendingPrayers = prayers.filter((p) => !p.is_approved);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Messages &amp; Prayer Requests</h2>
        <button onClick={load} className="rounded-lg border border-border p-2 text-stone hover:bg-muted"><RefreshCw className="h-4 w-4" /></button>
      </div>

      <div className="mb-4 flex gap-2">
        <button onClick={() => setTab('messages')} className={`rounded-lg px-4 py-2 font-sans text-sm font-medium ${tab === 'messages' ? 'bg-burgundy text-cream' : 'border border-border text-foreground/70'}`}>
          Messages ({messages.length})
        </button>
        <button onClick={() => setTab('prayers')} className={`rounded-lg px-4 py-2 font-sans text-sm font-medium ${tab === 'prayers' ? 'bg-burgundy text-cream' : 'border border-border text-foreground/70'}`}>
          Prayers ({pendingPrayers.length} pending)
        </button>
      </div>

      {tab === 'messages' ? (
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`rounded-lg border p-4 ${m.is_read ? 'border-border bg-muted/20' : 'border-gold bg-gold/5'}`}>
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <span className="font-sans text-sm font-bold text-foreground">{m.name}</span>
                  <span className="ml-2 font-sans text-xs text-stone">{new Date(m.created_at).toLocaleDateString()}</span>
                  {!m.is_read && <span className="ml-2 rounded-full bg-gold/20 px-2 py-0.5 font-sans text-xs text-burgundy">New</span>}
                </div>
                <div className="flex gap-2">
                  {!m.is_read && <button onClick={() => markRead(m.id)} className="text-sage hover:text-sage/80"><Check className="h-4 w-4" /></button>}
                  <button onClick={() => deleteMessage(m.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <p className="font-sans text-xs text-stone">{m.email}{m.phone && ` • ${m.phone}`}</p>
              {m.subject && <p className="mt-1 font-sans text-sm font-medium text-foreground">{m.subject}</p>}
              <p className="mt-1 font-sans text-sm text-foreground/80">{m.message}</p>
            </div>
          ))}
          {messages.length === 0 && <p className="py-8 text-center font-sans text-sm text-stone">No messages yet.</p>}
        </div>
      ) : (
        <div className="space-y-3">
          {prayers.map((p) => (
            <div key={p.id} className={`rounded-lg border p-4 ${p.is_approved ? 'border-border bg-muted/20' : 'border-gold bg-gold/5'}`}>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-burgundy" />
                  <span className="font-sans text-sm font-medium text-foreground">{p.name || 'Anonymous'}</span>
                  <span className="font-sans text-xs text-stone">{new Date(p.created_at).toLocaleDateString()}</span>
                  {p.is_approved ? (
                    <span className="rounded-full bg-sage/20 px-2 py-0.5 font-sans text-xs text-sage">Approved</span>
                  ) : (
                    <span className="rounded-full bg-gold/20 px-2 py-0.5 font-sans text-xs text-burgundy">Pending</span>
                  )}
                  {p.is_public && <span className="font-sans text-xs text-stone">Public</span>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => approvePrayer(p)} className="text-sage hover:text-sage/80"><Check className="h-4 w-4" /></button>
                  <button onClick={() => deletePrayer(p.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <p className="font-serif text-sm italic text-foreground/80">&ldquo;{p.intention}&rdquo;</p>
            </div>
          ))}
          {prayers.length === 0 && <p className="py-8 text-center font-sans text-sm text-stone">No prayer requests yet.</p>}
        </div>
      )}
    </div>
  );
}
