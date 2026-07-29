'use client';

import { useEffect, useState } from 'react';
import { supabase, Ministry } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

export function MinistriesManager() {
  const [items, setItems] = useState<Ministry[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ category: '', name: '', description: '', audience: '', how_to_join: '', contact_name: '', contact_email: '', meeting_time: '' });

  const load = () => {
    supabase.from('ministries').select('*').order('category').order('sort_order').then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const handleAdd = async () => {
    await supabase.from('ministries').insert({
      category: form.category,
      name: form.name,
      description: form.description || null,
      audience: form.audience || null,
      how_to_join: form.how_to_join || null,
      contact_name: form.contact_name || null,
      contact_email: form.contact_email || null,
      meeting_time: form.meeting_time || null,
    });
    setForm({ category: '', name: '', description: '', audience: '', how_to_join: '', contact_name: '', contact_email: '', meeting_time: '' });
    setAdding(false);
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('ministries').delete().eq('id', id);
    load();
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Ministries</h2>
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
            <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Audience" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Meeting time" value={form.meeting_time} onChange={(e) => setForm({ ...form, meeting_time: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Contact name" value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="email" placeholder="Contact email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          </div>
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <textarea placeholder="How to join" value={form.how_to_join} onChange={(e) => setForm({ ...form, how_to_join: e.target.value })} rows={2} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <div className="mt-3 flex gap-2">
            <button onClick={handleAdd} className="rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream">Save</button>
            <button onClick={() => setAdding(false)} className="rounded-lg border border-border px-4 py-2 font-sans text-xs">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.map((m) => (
          <div key={m.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <span className="font-sans text-sm font-medium text-foreground">{m.name}</span>
              <span className="ml-2 rounded-full bg-burgundy/10 px-2 py-0.5 font-sans text-xs text-burgundy">{m.category}</span>
            </div>
            <button onClick={() => handleDelete(m.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
