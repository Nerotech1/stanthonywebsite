'use client';

import { useEffect, useState } from 'react';
import { supabase, ParishSettings } from '@/lib/supabase/client';
import { Save, CheckCircle } from 'lucide-react';

export function SettingsManager() {
  const [settings, setSettings] = useState<Partial<ParishSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    supabase.from('parish_settings').select('*').maybeSingle().then(({ data }) => {
      if (data) setSettings(data);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase
      .from('parish_settings')
      .update({
        parish_name: settings.parish_name,
        tagline: settings.tagline,
        address: settings.address,
        phone: settings.phone,
        email: settings.email,
        map_lat: settings.map_lat,
        map_lng: settings.map_lng,
        mission_statement: settings.mission_statement,
        about_text: settings.about_text,
        patron_saint_name: settings.patron_saint_name,
        patron_saint_story: settings.patron_saint_story,
        history_text: settings.history_text,
        response_time: settings.response_time,
        updated_at: new Date().toISOString(),
      })
      .eq('id', settings.id);
    if (!error) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  };

  if (loading) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  const fields = [
    { key: 'parish_name', label: 'Parish Name', type: 'text' },
    { key: 'tagline', label: 'Tagline', type: 'text' },
    { key: 'address', label: 'Address', type: 'text' },
    { key: 'phone', label: 'Phone', type: 'text' },
    { key: 'email', label: 'Email', type: 'text' },
    { key: 'response_time', label: 'Response Time Message', type: 'text' },
  ];

  const textareas = [
    { key: 'mission_statement', label: 'Mission Statement' },
    { key: 'about_text', label: 'About Text' },
    { key: 'patron_saint_name', label: 'Patron Saint Name' },
    { key: 'patron_saint_story', label: 'Patron Saint Story' },
    { key: 'history_text', label: 'Parish History' },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-burgundy">Parish Settings</h2>
        {saved && (
          <span className="flex items-center gap-1 font-sans text-sm text-sage">
            <CheckCircle className="h-4 w-4" /> Saved
          </span>
        )}
      </div>

      <div className="space-y-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="mb-1 block font-sans text-sm font-medium text-foreground">
              {f.label}
            </label>
            <input
              type="text"
              value={(settings as any)[f.key] || ''}
              onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
            />
          </div>
        ))}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-sans text-sm font-medium text-foreground">Map Latitude</label>
            <input
              type="number"
              step="0.0001"
              value={settings.map_lat || 0}
              onChange={(e) => setSettings({ ...settings, map_lat: parseFloat(e.target.value) })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
            />
          </div>
          <div>
            <label className="mb-1 block font-sans text-sm font-medium text-foreground">Map Longitude</label>
            <input
              type="number"
              step="0.0001"
              value={settings.map_lng || 0}
              onChange={(e) => setSettings({ ...settings, map_lng: parseFloat(e.target.value) })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
            />
          </div>
        </div>

        {textareas.map((f) => (
          <div key={f.key}>
            <label className="mb-1 block font-sans text-sm font-medium text-foreground">
              {f.label}
            </label>
            <textarea
              rows={4}
              value={(settings as any)[f.key] || ''}
              onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
            />
          </div>
        ))}

        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-burgundy px-6 py-2.5 font-sans text-sm font-semibold text-cream transition-colors hover:bg-burgundy-deep disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
