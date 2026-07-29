'use client';

import { useEffect, useState } from 'react';
import { supabase, Bulletin } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

export function BulletinsManager() {
  const [items, setItems] = useState<Bulletin[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: '', bulletin_date: '', content: '', file_url: '' });

  const load = () => {
    supabase.from('bulletins').select('*').order('bulletin_date', { ascending: false }).then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const handleAdd = async () => {
    await supabase.from('bulletins').insert({
      title: form.title,
      bulletin_date: form.bulletin_date,
      content: form.content || null,
      file_url: form.file_url || null,
    });
    setForm({ title: '', bulletin_date: '', content: '', file_url: '' });
    setAdding(false);
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('bulletins').delete().eq('id', id);
    load();
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Bulletins</h2>
        <div className="flex gap-2">
          <button onClick={load} className="rounded-lg border border-border p-2 text-stone hover:bg-muted"><RefreshCw className="h-4 w-4" /></button>
          <button onClick={() => setAdding(!adding)} className="inline-flex items-center gap-1.5 rounded-lg bg-burgundy px-3 py-2 font-sans text-xs font-medium text-cream">
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>

      {adding && (
        <div className="mb-4 rounded-lg border border-border bg-muted/30 p-4">
          <div className="grid gap-3">
            <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="date" value={form.bulletin_date} onChange={(e) => setForm({ ...form, bulletin_date: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="PDF URL (optional)" value={form.file_url} onChange={(e) => setForm({ ...form, file_url: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <textarea placeholder="Content (shown when no PDF)" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={4} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={handleAdd} className="rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream">Save</button>
            <button onClick={() => setAdding(false)} className="rounded-lg border border-border px-4 py-2 font-sans text-xs">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.map((b) => (
          <div key={b.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <span className="font-sans text-sm font-medium text-foreground">{b.title}</span>
              <span className="ml-2 font-sans text-xs text-stone">{new Date(b.bulletin_date).toLocaleDateString()}</span>
              {b.file_url && <span className="ml-2 font-sans text-xs text-sage">PDF</span>}
            </div>
            <button onClick={() => handleDelete(b.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
