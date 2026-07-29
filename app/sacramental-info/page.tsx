'use client';

import { useEffect, useState } from 'react';
import {
  Droplet,
  Flame,
  Compass,
  Heart,
  HeartPulse,
  CheckCircle,
  Info,
  Phone,
  Gift,
} from 'lucide-react';
import { supabase, Sacrament } from '@/lib/supabase/client';

const iconMap: Record<string, React.ReactNode> = {
  droplet: <Droplet className="h-6 w-6" />,
  bread: <Gift className="h-6 w-6" />,
  flame: <Flame className="h-6 w-6" />,
  compass: <Compass className="h-6 w-6" />,
  heart: <Heart className="h-6 w-6" />,
  'heart-pulse': <HeartPulse className="h-6 w-6" />,
};

export default function SacramentalInfoPage() {
  const [sacraments, setSacraments] = useState<Sacrament[]>([]);
  const [selected, setSelected] = useState<Sacrament | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('sacraments')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        if (data) {
          setSacraments(data);
          setSelected(data[0]);
        }
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container-parish py-20">
        <div className="mx-auto h-64 max-w-2xl animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Heart className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Sacramental Preparation</h1>
            <p className="font-serif text-lg text-cream/80">
              The seven sacraments are the visible signs of God&apos;s grace at work in our lives
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <h2 className="mb-3 px-2 font-serif text-sm font-bold uppercase tracking-wider text-stone">
                Sacraments
              </h2>
              <nav className="space-y-1">
                {sacraments.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelected(s)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-sans text-sm transition-colors ${
                      selected?.id === s.id
                        ? 'bg-burgundy text-cream'
                        : 'text-foreground/70 hover:bg-muted'
                    }`}
                  >
                    <span className={selected?.id === s.id ? 'text-gold' : 'text-burgundy'}>
                      {iconMap[s.icon || 'heart']}
                    </span>
                    {s.name}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="min-w-0">
            {selected && (
              <div className="animate-fade-in rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
                    {iconMap[selected.icon || 'heart']}
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-burgundy md:text-3xl">
                      {selected.name}
                    </h2>
                    {selected.short_description && (
                      <p className="font-sans text-sm text-foreground/70">
                        {selected.short_description}
                      </p>
                    )}
                  </div>
                </div>

                {selected.instructions && (
                  <div className="mb-6">
                    <h3 className="mb-2 flex items-center gap-2 font-serif text-lg font-bold text-foreground">
                      <Info className="h-4 w-4 text-burgundy" />
                      How to Get Started
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-foreground/80">
                      {selected.instructions}
                    </p>
                  </div>
                )}

                {selected.requirements && (
                  <div className="mb-6">
                    <h3 className="mb-2 flex items-center gap-2 font-serif text-lg font-bold text-foreground">
                      <CheckCircle className="h-4 w-4 text-burgundy" />
                      Requirements
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-foreground/80">
                      {selected.requirements}
                    </p>
                  </div>
                )}

                {selected.contact_info && (
                  <div className="rounded-lg bg-muted/50 p-4">
                    <h3 className="mb-2 flex items-center gap-2 font-serif text-base font-bold text-foreground">
                      <Phone className="h-4 w-4 text-burgundy" />
                      Contact
                    </h3>
                    <p className="font-sans text-sm text-foreground/80">
                      {selected.contact_info}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
