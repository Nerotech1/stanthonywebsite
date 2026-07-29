'use client';

import { useEffect, useState } from 'react';
import { supabase, Homily } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

export function HomiliesManager() {
  const [items, setItems] = useState<Homily[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: '', homily_date: '', preacher: '', video_url: '', audio_url: '', description: '', scripture_reference: '' });

  const load = () => {
    supabase.from('homilies').select('*').order('homily_date', { ascending: false }).then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const handleAdd = async () => {
    await supabase.from('homilies').insert({
      title: form.title,
      homily_date: form.homily_date,
      preacher: form.preacher || null,
      video_url: form.video_url || null,
      audio_url: form.audio_url || null,
      description: form.description || null,
      scripture_reference: form.scripture_reference || null,
    });
    setForm({ title: '', homily_date: '', preacher: '', video_url: '', audio_url: '', description: '', scripture_reference: '' });
    setAdding(false);
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('homilies').delete().eq('id', id);
    load();
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Homilies</h2>
        <div className="flex gap-2">
          <button onClick={load} className="rounded-lg border border-border p-2 text-stone hover:bg-muted"><RefreshCw className="h-4 w-4" /></button>
          <button onClick={() => setAdding(!adding)} className="inline-flex items-center gap-1.5 rounded-lg bg-burgundy px-3 py-2 font-sans text-xs font-medium text-cream">
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>

      {adding && (
        <div className="mb-4 rounded-lg border border-border bg-muted/30 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="date" value={form.homily_date} onChange={(e) => setForm({ ...form, homily_date: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Preacher" value={form.preacher} onChange={(e) => setForm({ ...form, preacher: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Scripture reference" value={form.scripture_reference} onChange={(e) => setForm({ ...form, scripture_reference: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Video URL (YouTube embed)" value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Audio URL" value={form.audio_url} onChange={(e) => setForm({ ...form, audio_url: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          </div>
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <div className="mt-3 flex gap-2">
            <button onClick={handleAdd} className="rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream">Save</button>
            <button onClick={() => setAdding(false)} className="rounded-lg border border-border px-4 py-2 font-sans text-xs">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.map((h) => (
          <div key={h.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <span className="font-sans text-sm font-medium text-foreground">{h.title}</span>
              <span className="ml-2 font-sans text-xs text-stone">{new Date(h.homily_date).toLocaleDateString()}</span>
              {h.preacher && <span className="ml-2 font-sans text-xs text-foreground/60">{h.preacher}</span>}
              {h.video_url && <span className="ml-2 font-sans text-xs text-sage">Video</span>}
              {h.audio_url && <span className="ml-2 font-sans text-xs text-sage">Audio</span>}
            </div>
            <button onClick={() => handleDelete(h.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
