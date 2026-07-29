'use client';

import { useEffect, useState } from 'react';
import { supabase, Sacrament } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

export function SacramentsManager() {
  const [items, setItems] = useState<Sacrament[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ slug: '', name: '', short_description: '', instructions: '', requirements: '', contact_info: '', icon: 'heart' });

  const load = () => {
    supabase.from('sacraments').select('*').order('sort_order').then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const handleAdd = async () => {
    await supabase.from('sacraments').insert({
      slug: form.slug,
      name: form.name,
      short_description: form.short_description || null,
      instructions: form.instructions || null,
      requirements: form.requirements || null,
      contact_info: form.contact_info || null,
      icon: form.icon,
    });
    setForm({ slug: '', name: '', short_description: '', instructions: '', requirements: '', contact_info: '', icon: 'heart' });
    setAdding(false);
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('sacraments').delete().eq('id', id);
    load();
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Sacraments</h2>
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
            <input type="text" placeholder="Slug (e.g. baptism)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Icon (droplet, bread, flame, compass, heart, heart-pulse)" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          </div>
          <textarea placeholder="Short description" value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} rows={2} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <textarea placeholder="Instructions (how to get started)" value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} rows={3} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <textarea placeholder="Requirements" value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} rows={3} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <textarea placeholder="Contact info" value={form.contact_info} onChange={(e) => setForm({ ...form, contact_info: e.target.value })} rows={2} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <div className="mt-3 flex gap-2">
            <button onClick={handleAdd} className="rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream">Save</button>
            <button onClick={() => setAdding(false)} className="rounded-lg border border-border px-4 py-2 font-sans text-xs">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.map((s) => (
          <div key={s.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <span className="font-sans text-sm font-medium text-foreground">{s.name}</span>
              <span className="ml-2 font-sans text-xs text-stone">/{s.slug}</span>
            </div>
            <button onClick={() => handleDelete(s.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
