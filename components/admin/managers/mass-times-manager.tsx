'use client';

import { useEffect, useState } from 'react';
import { supabase, MassTime, DAYS_OF_WEEK } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

export function MassTimesManager() {
  const [items, setItems] = useState<MassTime[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ day_of_week: 0, start_time: '', language: 'English', mass_type: 'Sunday Mass', notes: '' });

  const load = () => {
    supabase.from('mass_times').select('*').order('day_of_week').order('sort_order').then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const handleAdd = async () => {
    await supabase.from('mass_times').insert({ ...form, notes: form.notes || null });
    setForm({ day_of_week: 0, start_time: '', language: 'English', mass_type: 'Sunday Mass', notes: '' });
    setAdding(false);
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('mass_times').delete().eq('id', id);
    load();
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Mass Times</h2>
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
            <select value={form.day_of_week} onChange={(e) => setForm({ ...form, day_of_week: parseInt(e.target.value) })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm">
              {DAYS_OF_WEEK.map((d, i) => <option key={d} value={i}>{d}</option>)}
            </select>
            <input type="text" placeholder="8:00 AM" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Language" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <input type="text" placeholder="Mass type" value={form.mass_type} onChange={(e) => setForm({ ...form, mass_type: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          </div>
          <input type="text" placeholder="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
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
              <span className="font-sans text-sm font-medium text-foreground">{DAYS_OF_WEEK[m.day_of_week]} — {m.start_time}</span>
              <span className="ml-2 font-sans text-xs text-stone">{m.language} • {m.mass_type}</span>
              {m.notes && <span className="ml-2 font-sans text-xs text-foreground/50">({m.notes})</span>}
            </div>
            <button onClick={() => handleDelete(m.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
