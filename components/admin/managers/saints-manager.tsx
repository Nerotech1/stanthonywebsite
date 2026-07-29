'use client';

import { useEffect, useState, useRef } from 'react';
import { supabase, Saint } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw, Upload, X, AlertCircle, CheckCircle, Pencil } from 'lucide-react';

type SaintForm = {
  name: string;
  feast_date: string;
  biography: string;
  image_url: string;
};

const EMPTY_FORM: SaintForm = {
  name: '',
  feast_date: '',
  biography: '',
  image_url: '',
};

export function SaintsManager() {
  const [items, setItems] = useState<Saint[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SaintForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof SaintForm, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const load = () => {
    supabase.from('saints').select('*').order('feast_date').then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const validate = (): boolean => {
    const e: Partial<Record<keyof SaintForm, string>> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.feast_date) e.feast_date = 'Feast date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAdd = async () => {
    if (!validate()) return;
    setSubmitting(true);
    const { error } = await supabase.from('saints').insert({
      name: form.name.trim(),
      feast_date: form.feast_date,
      biography: form.biography || null,
      image_url: form.image_url || null,
    });
    setSubmitting(false);
    if (error) {
      setErrors({ ...errors, name: 'Failed to save. Please try again.' });
      return;
    }
    setForm(EMPTY_FORM);
    setErrors({});
    setAdding(false);
    load();
  };

  const handleEdit = (saint: Saint) => {
    setEditingId(saint.id);
    setForm({
      name: saint.name,
      feast_date: saint.feast_date,
      biography: saint.biography || '',
      image_url: saint.image_url || '',
    });
    setErrors({});
    setAdding(false);
  };

  const handleUpdate = async () => {
    if (!editingId || !validate()) return;
    setSubmitting(true);
    const { error } = await supabase.from('saints').update({
      name: form.name.trim(),
      feast_date: form.feast_date,
      biography: form.biography || null,
      image_url: form.image_url || null,
      updated_at: new Date().toISOString(),
    }).eq('id', editingId);
    setSubmitting(false);
    if (error) {
      setErrors({ ...errors, name: 'Failed to update. Please try again.' });
      return;
    }
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    load();
  };

  const handleDelete = async (id: string) => {
    await supabase.from('saints').delete().eq('id', id);
    setConfirmDelete(null);
    load();
  };

  const handlePhotoUpload = async (file: File) => {
    setUploading(true);
    setUploadError(null);
    try {
      const ext = file.name.split('.').pop() || 'jpg';
      const fileName = `saint-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('staff-photos')
        .upload(fileName, file, { contentType: file.type });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from('staff-photos').getPublicUrl(fileName);
      setForm((f) => ({ ...f, image_url: data.publicUrl }));
    } catch {
      setUploadError('Failed to upload image. Please try again.');
    }
    setUploading(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handlePhotoUpload(file);
  };

  const cancelForm = () => {
    setAdding(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setUploadError(null);
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  const isFormOpen = adding || editingId !== null;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Saints</h2>
        <div className="flex gap-2">
          <button onClick={load} className="rounded-lg border border-border p-2 text-stone hover:bg-muted"><RefreshCw className="h-4 w-4" /></button>
          {!isFormOpen && (
            <button onClick={() => { setAdding(true); setForm(EMPTY_FORM); setErrors({}); }} className="inline-flex items-center gap-1.5 rounded-lg bg-burgundy px-3 py-2 font-sans text-xs font-medium text-cream">
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          )}
        </div>
      </div>

      {isFormOpen && (
        <div className="mb-4 rounded-lg border border-border bg-muted/30 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-sans text-sm font-semibold text-foreground">
              {editingId ? 'Edit Saint' : 'Add New Saint'}
            </h3>
            <button onClick={cancelForm} className="text-stone hover:text-foreground"><X className="h-4 w-4" /></button>
          </div>

          {/* Image upload */}
          <div className="mb-4 flex items-center gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
              {form.image_url ? (
                <img src={form.image_url} alt="Preview" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-stone/40">
                  <Upload className="h-6 w-6" />
                </div>
              )}
            </div>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 font-sans text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5" />
                {uploading ? 'Uploading...' : 'Upload Image'}
              </button>
              {form.image_url && (
                <button
                  type="button"
                  onClick={() => setForm({ ...form, image_url: '' })}
                  className="ml-2 font-sans text-xs text-destructive hover:text-destructive/80"
                >
                  Remove
                </button>
              )}
              {uploadError && (
                <p className="mt-1 flex items-center gap-1 font-sans text-xs text-destructive">
                  <AlertCircle className="h-3 w-3" /> {uploadError}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-sans text-xs font-medium text-stone">Name *</label>
              <input type="text" placeholder="St. Bernadette" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
              {errors.name && <p className="mt-1 flex items-center gap-1 font-sans text-xs text-destructive"><AlertCircle className="h-3 w-3" /> {errors.name}</p>}
            </div>
            <div>
              <label className="mb-1 block font-sans text-xs font-medium text-stone">Feast Date *</label>
              <input type="date" value={form.feast_date} onChange={(e) => setForm({ ...form, feast_date: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
              {errors.feast_date && <p className="mt-1 flex items-center gap-1 font-sans text-xs text-destructive"><AlertCircle className="h-3 w-3" /> {errors.feast_date}</p>}
            </div>
          </div>
          <div className="mt-3">
            <label className="mb-1 block font-sans text-xs font-medium text-stone">Biography</label>
            <textarea placeholder="Saint's biography..." value={form.biography} onChange={(e) => setForm({ ...form, biography: e.target.value })} rows={5} className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={editingId ? handleUpdate : handleAdd}
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream disabled:opacity-50"
            >
              <CheckCircle className="h-3.5 w-3.5" />
              {submitting ? 'Saving...' : editingId ? 'Update' : 'Save'}
            </button>
            <button onClick={cancelForm} className="rounded-lg border border-border px-4 py-2 font-sans text-xs">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.length === 0 && !isFormOpen && (
          <p className="py-8 text-center font-sans text-sm text-stone">
            No saints added yet. Click &ldquo;Add&rdquo; to create one.
          </p>
        )}
        {items.map((s) => (
          <div key={s.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div className="flex items-center gap-3">
              {s.image_url ? <img src={s.image_url} alt={s.name} className="h-10 w-10 rounded-full object-cover" /> : <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-stone/40"><Upload className="h-4 w-4" /></div>}
              <div>
                <span className="font-sans text-sm font-medium text-foreground">{s.name}</span>
                <span className="ml-2 font-sans text-xs text-stone">
                  {new Date(s.feast_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => handleEdit(s)} className="text-burgundy hover:text-burgundy-deep"><Pencil className="h-4 w-4" /></button>
              {confirmDelete === s.id ? (
                <div className="flex items-center gap-1">
                  <button onClick={() => handleDelete(s.id)} className="rounded bg-destructive px-2 py-1 font-sans text-xs text-white">Confirm</button>
                  <button onClick={() => setConfirmDelete(null)} className="font-sans text-xs text-stone">Cancel</button>
                </div>
              ) : (
                <button onClick={() => setConfirmDelete(s.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
