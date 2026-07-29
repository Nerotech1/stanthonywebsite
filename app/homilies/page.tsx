'use client';

import { useEffect, useState } from 'react';
import { Play, Headphones, Calendar, Cross, User } from 'lucide-react';
import { supabase, Homily } from '@/lib/supabase/client';

export default function HomiliesPage() {
  const [homilies, setHomilies] = useState<Homily[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Homily | null>(null);

  useEffect(() => {
    supabase
      .from('homilies')
      .select('*')
      .order('homily_date', { ascending: false })
      .then(({ data }) => {
        if (data) {
          setHomilies(data);
          setSelected(data[0]);
        }
        setLoading(false);
      });
  }, []);

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Cross className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Homily Archive</h1>
            <p className="font-serif text-lg text-cream/80">
              Reflections from our pastors to nourish your faith between Sundays
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Player / detail */}
          <div>
            {selected ? (
              <div className="animate-fade-in rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
                <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                  {new Date(selected.homily_date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
                <h2 className="mb-2 font-serif text-2xl font-bold text-burgundy">{selected.title}</h2>
                {selected.preacher && (
                  <p className="mb-4 flex items-center gap-1.5 font-sans text-sm text-foreground/70">
                    <User className="h-3.5 w-3.5" />
                    {selected.preacher}
                  </p>
                )}
                {selected.scripture_reference && (
                  <p className="mb-4 rounded-lg bg-muted/50 p-3 font-sans text-sm text-foreground/80">
                    <span className="font-medium text-burgundy">Scripture:</span>{' '}
                    {selected.scripture_reference}
                  </p>
                )}
                {selected.description && (
                  <p className="mb-6 font-serif text-base leading-relaxed text-foreground/80">
                    {selected.description}
                  </p>
                )}

                {/* Video player */}
                {selected.video_url ? (
                  <div className="mb-4 overflow-hidden rounded-lg bg-black">
                    <div className="flex aspect-video items-center justify-center">
                      <iframe
                        src={selected.video_url}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={selected.title}
                      />
                    </div>
                  </div>
                ) : selected.audio_url ? (
                  <div className="mb-4 rounded-lg bg-muted/50 p-6">
                    <div className="flex items-center gap-4">
                      <button className="flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-cream transition-transform hover:scale-110">
                        <Play className="h-5 w-5" />
                      </button>
                      <div className="flex-1">
                        <p className="font-sans text-sm font-medium text-foreground">Audio Homily</p>
                        <div className="mt-2 h-1.5 w-full rounded-full bg-border">
                          <div className="h-1.5 w-0 rounded-full bg-burgundy" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mb-4 flex items-center justify-center rounded-lg bg-muted/50 p-12">
                    <Headphones className="h-10 w-10 text-stone/40" />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center rounded-xl border border-border bg-card p-12 text-stone">
                Select a homily to listen
              </div>
            )}
          </div>

          {/* Archive list */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold text-burgundy">Archive</h3>
            <div className="space-y-2">
              {loading ? (
                [1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-20 animate-pulse rounded-lg bg-muted" />
                ))
              ) : (
                homilies.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setSelected(h)}
                    className={`w-full rounded-lg border p-4 text-left transition-all ${
                      selected?.id === h.id
                        ? 'border-burgundy bg-burgundy/5'
                        : 'border-border bg-card hover:bg-muted'
                    }`}
                  >
                    <p className="flex items-center gap-1.5 font-sans text-xs text-stone">
                      <Calendar className="h-3 w-3" />
                      {new Date(h.homily_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="mt-1 font-serif text-sm font-bold text-foreground">{h.title}</p>
                    {h.preacher && (
                      <p className="font-sans text-xs text-foreground/60">{h.preacher}</p>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
