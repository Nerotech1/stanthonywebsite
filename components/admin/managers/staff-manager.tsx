'use client';

import { useEffect, useState, useRef } from 'react';
import { supabase, StaffMember } from '@/lib/supabase/client';
import { Plus, Trash2, RefreshCw, Upload, X, AlertCircle, CheckCircle, Pencil } from 'lucide-react';

type StaffForm = {
  name: string;
  role: string;
  title: string;
  email: string;
  phone: string;
  photo_url: string;
  bio: string;
  is_clergy: boolean;
};

const EMPTY_FORM: StaffForm = {
  name: '',
  role: '',
  title: '',
  email: '',
  phone: '',
  photo_url: '',
  bio: '',
  is_clergy: false,
};

export function StaffManager() {
  const [items, setItems] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<StaffForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof StaffForm, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const load = () => {
    supabase.from('staff').select('*').order('sort_order').then(({ data }) => {
      if (data) setItems(data);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const validate = (): boolean => {
    const e: Partial<Record<keyof StaffForm, string>> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.role.trim()) e.role = 'Role is required';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAdd = async () => {
    if (!validate()) return;
    setSubmitting(true);
    const { error } = await supabase.from('staff').insert({
      name: form.name.trim(),
      role: form.role.trim(),
      title: form.title || null,
      email: form.email || null,
      phone: form.phone || null,
      photo_url: form.photo_url || null,
      bio: form.bio || null,
      is_clergy: form.is_clergy,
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

  const handleEdit = (member: StaffMember) => {
    setEditingId(member.id);
    setForm({
      name: member.name,
      role: member.role,
      title: member.title || '',
      email: member.email || '',
      phone: member.phone || '',
      photo_url: member.photo_url || '',
      bio: member.bio || '',
      is_clergy: member.is_clergy,
    });
    setErrors({});
    setAdding(false);
  };

  const handleUpdate = async () => {
    if (!editingId || !validate()) return;
    setSubmitting(true);
    const { error } = await supabase.from('staff').update({
      name: form.name.trim(),
      role: form.role.trim(),
      title: form.title || null,
      email: form.email || null,
      phone: form.phone || null,
      photo_url: form.photo_url || null,
      bio: form.bio || null,
      is_clergy: form.is_clergy,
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
    await supabase.from('staff').delete().eq('id', id);
    setConfirmDelete(null);
    load();
  };

  const handlePhotoUpload = async (file: File) => {
    setUploading(true);
    setUploadError(null);
    try {
      const ext = file.name.split('.').pop() || 'jpg';
      const fileName = `staff-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('staff-photos')
        .upload(fileName, file, { contentType: file.type });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from('staff-photos').getPublicUrl(fileName);
      setForm((f) => ({ ...f, photo_url: data.publicUrl }));
    } catch {
      setUploadError('Failed to upload photo. Please try again.');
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
        <h2 className="font-serif text-xl font-bold text-burgundy">Staff Directory</h2>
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
              {editingId ? 'Edit Staff Member' : 'Add New Staff Member'}
            </h3>
            <button onClick={cancelForm} className="text-stone hover:text-foreground"><X className="h-4 w-4" /></button>
          </div>

          {/* Photo upload */}
          <div className="mb-4 flex items-center gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
              {form.photo_url ? (
                <img src={form.photo_url} alt="Preview" className="h-full w-full object-cover" />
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
                {uploading ? 'Uploading...' : 'Upload Photo'}
              </button>
              {form.photo_url && (
                <button
                  type="button"
                  onClick={() => setForm({ ...form, photo_url: '' })}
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
              <input type="text" placeholder="Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
              {errors.name && <p className="mt-1 flex items-center gap-1 font-sans text-xs text-destructive"><AlertCircle className="h-3 w-3" /> {errors.name}</p>}
            </div>
            <div>
              <input type="text" placeholder="Role *" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
              {errors.role && <p className="mt-1 flex items-center gap-1 font-sans text-xs text-destructive"><AlertCircle className="h-3 w-3" /> {errors.role}</p>}
            </div>
            <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
            <div>
              <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
              {errors.email && <p className="mt-1 flex items-center gap-1 font-sans text-xs text-destructive"><AlertCircle className="h-3 w-3" /> {errors.email}</p>}
            </div>
            <input type="tel" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          </div>
          <textarea placeholder="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} className="mt-3 w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm" />
          <label className="mt-3 flex items-center gap-2 font-sans text-sm">
            <input type="checkbox" checked={form.is_clergy} onChange={(e) => setForm({ ...form, is_clergy: e.target.checked })} className="rounded" />
            Clergy
          </label>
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
        {items.map((s) => (
          <div key={s.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div className="flex items-center gap-3">
              {s.photo_url ? <img src={s.photo_url} alt={s.name} className="h-10 w-10 rounded-full object-cover" /> : <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-stone/40"><Upload className="h-4 w-4" /></div>}
              <div>
                <span className="font-sans text-sm font-medium text-foreground">{s.name}</span>
                <span className="ml-2 font-sans text-xs text-stone">{s.title || s.role}</span>
                {s.is_clergy && <span className="ml-2 rounded-full bg-burgundy/10 px-2 py-0.5 font-sans text-xs text-burgundy">Clergy</span>}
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
