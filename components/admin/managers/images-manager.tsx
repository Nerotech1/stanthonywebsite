'use client';

import { useEffect, useState, useRef } from 'react';
import { supabase, SiteImage } from '@/lib/supabase/client';
import { RefreshCw, Upload, AlertCircle, CheckCircle } from 'lucide-react';

export function ImagesManager() {
  const [images, setImages] = useState<SiteImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [savedSlot, setSavedSlot] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const load = () => {
    supabase.from('site_images').select('*').order('label').then(({ data }) => {
      if (data) setImages(data as SiteImage[]);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const handleUpload = async (slot: string, file: File) => {
    setUploadingSlot(slot);
    setUploadError(null);
    try {
      const ext = file.name.split('.').pop() || 'jpg';
      const fileName = `site-${slot}-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('staff-photos')
        .upload(fileName, file, { contentType: file.type });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from('staff-photos').getPublicUrl(fileName);

      const { error: updateErr } = await supabase
        .from('site_images')
        .update({ image_url: data.publicUrl, updated_at: new Date().toISOString() })
        .eq('slot', slot);
      if (updateErr) throw updateErr;

      setSavedSlot(slot);
      setTimeout(() => setSavedSlot(null), 3000);
      load();
    } catch {
      setUploadError('Failed to upload image. Please try again.');
    }
    setUploadingSlot(null);
  };

  const handleFileChange = (slot: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(slot, file);
  };

  const handleUrlChange = async (slot: string, url: string) => {
    const { error } = await supabase
      .from('site_images')
      .update({ image_url: url || null, updated_at: new Date().toISOString() })
      .eq('slot', slot);
    if (!error) {
      setSavedSlot(slot);
      setTimeout(() => setSavedSlot(null), 3000);
      load();
    }
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Home Page Images</h2>
        <button onClick={load} className="rounded-lg border border-border p-2 text-stone hover:bg-muted">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {uploadError && (
        <p className="mb-4 flex items-center gap-1 font-sans text-sm text-destructive">
          <AlertCircle className="h-4 w-4" /> {uploadError}
        </p>
      )}

      <div className="space-y-6">
        {images.map((img) => (
          <div key={img.id} className="rounded-lg border border-border p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-sans text-sm font-semibold text-foreground">{img.label}</h3>
              {savedSlot === img.slot && (
                <span className="flex items-center gap-1 font-sans text-xs text-sage">
                  <CheckCircle className="h-3.5 w-3.5" /> Saved
                </span>
              )}
            </div>

            {/* Preview */}
            <div className="mb-3 aspect-video overflow-hidden rounded-lg bg-muted">
              {img.image_url ? (
                <img src={img.image_url} alt={img.label} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-stone/40">
                  <Upload className="h-8 w-8" />
                </div>
              )}
            </div>

            {/* Upload button */}
            <input
              ref={(el) => { fileInputRefs.current[img.slot] = el; }}
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange(img.slot, e)}
              className="hidden"
            />
            <div className="flex items-center gap-2">
              <button
                onClick={() => fileInputRefs.current[img.slot]?.click()}
                disabled={uploadingSlot === img.slot}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 font-sans text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5" />
                {uploadingSlot === img.slot ? 'Uploading...' : 'Upload New Image'}
              </button>
              <input
                type="text"
                placeholder="Or paste image URL"
                defaultValue={img.image_url || ''}
                onBlur={(e) => handleUrlChange(img.slot, e.target.value)}
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 font-sans text-xs"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
