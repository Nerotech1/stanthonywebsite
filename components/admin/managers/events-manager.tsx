'use client';

import { useEffect, useState } from 'react';
import { supabase, ParishEvent } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

export function EventsManager() {
  const [items, setItems] = useState<ParishEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: '', event_date: '', start_time: '', end_time: '', location: '', description: '', category: 'General', image_url: '' });

  const load = () => {
    supabase.from('events').select('*').order('event_date', { ascending: false }).then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const handleAdd = async () => {
    await supabase.from('events').insert({
      title: form.title,
      event_date: form.event_date,
      start_time: form.start_time || null,
      end_time: form.end_time || null,
      location: form.location || null,
      description: form.description || null,
      category: form.category,
      image_url: form.image_url || null,
    });
    setForm({ title: '', event_date: '', start_time: '', end_time: '', location: '', description: '', category: 'General', image_url: '' });
    setAdding(false);
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('events').delete().eq('id', id);
    load();
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Events</h2>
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
            <input type="date" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Start time" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="End time" value={form.end_time} onChange={(e) => setForm({ ...form, end_time: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm sm:col-span-2" />
          </div>
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <div className="mt-3 flex gap-2">
            <button onClick={handleAdd} className="rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream">Save</button>
            <button onClick={() => setAdding(false)} className="rounded-lg border border-border px-4 py-2 font-sans text-xs">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.map((e) => (
          <div key={e.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <span className="font-sans text-sm font-medium text-foreground">{e.title}</span>
              <span className="ml-2 font-sans text-xs text-stone">{new Date(e.event_date).toLocaleDateString()} {e.start_time && `• ${e.start_time}`}</span>
              <span className="ml-2 rounded-full bg-burgundy/10 px-2 py-0.5 font-sans text-xs text-burgundy">{e.category}</span>
            </div>
            <button onClick={() => handleDelete(e.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
