'use client';

import { useEffect, useState } from 'react';
import { Church, Clock, Heart, Sparkles, Calendar } from 'lucide-react';
import {
  supabase,
  MassTime,
  ConfessionTime,
  AdorationTime,
  HolyDay,
  DAYS_OF_WEEK,
} from '@/lib/supabase/client';

export default function SacramentsPage() {
  const [massTimes, setMassTimes] = useState<MassTime[]>([]);
  const [confessionTimes, setConfessionTimes] = useState<ConfessionTime[]>([]);
  const [adorationTimes, setAdorationTimes] = useState<AdorationTime[]>([]);
  const [holyDays, setHolyDays] = useState<HolyDay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from('mass_times').select('*').order('day_of_week').order('sort_order'),
      supabase.from('confession_times').select('*').order('day_of_week').order('sort_order'),
      supabase.from('adoration_times').select('*').order('day_of_week').order('sort_order'),
      supabase.from('holy_days').select('*').order('feast_date'),
    ]).then(([m, c, a, h]) => {
      if (m.data) setMassTimes(m.data);
      if (c.data) setConfessionTimes(c.data);
      if (a.data) setAdorationTimes(a.data);
      if (h.data) setHolyDays(h.data);
      setLoading(false);
    });
  }, []);

  const groupByDay = <T extends { day_of_week: number; sort_order: number }>(items: T[]) => {
    const groups: Record<number, T[]> = {};
    for (const item of items) {
      if (!groups[item.day_of_week]) groups[item.day_of_week] = [];
      groups[item.day_of_week].push(item);
    }
    return groups;
  };

  const massByDay = groupByDay(massTimes);
  const upcomingHolyDays = holyDays.filter(
    (h) => new Date(h.feast_date) >= new Date(new Date().toDateString())
  );

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Church className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Mass &amp; Sacraments</h1>
            <p className="font-serif text-lg text-cream/80">
              The source and summit of our life together in Christ
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="container-parish py-20">
          <div className="mx-auto h-64 max-w-2xl animate-pulse rounded-xl bg-muted" />
        </div>
      ) : (
        <div className="container-parish py-12 md:py-16">
          {/* Mass Times */}
          <section id="mass-times" className="mb-16">
            <div className="mb-8 flex items-center gap-2">
              <Church className="h-6 w-6 text-burgundy" />
              <h2 className="font-serif text-3xl font-bold text-burgundy">Mass Schedule</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {DAYS_OF_WEEK.map((day, idx) => (
                <div
                  key={day}
                  className="rounded-xl border border-border bg-card p-5 shadow-sm"
                >
                  <h3 className="mb-3 border-b border-border pb-2 font-serif text-lg font-bold text-burgundy">
                    {day}
                  </h3>
                  {massByDay[idx]?.length ? (
                    <ul className="space-y-2">
                      {massByDay[idx].map((m: MassTime) => (
                        <li key={m.id}>
                          <div className="flex items-center justify-between">
                            <span className="font-sans text-sm font-medium text-foreground">
                              {m.start_time}
                            </span>
                            <span className="font-sans text-xs text-stone">{m.language}</span>
                          </div>
                          {m.mass_type && (
                            <p className="font-sans text-xs text-foreground/60">{m.mass_type}</p>
                          )}
                          {m.notes && (
                            <p className="font-sans text-xs italic text-stone">{m.notes}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-sans text-sm text-stone">No scheduled Mass</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Confession */}
          <section id="confession" className="mb-16">
            <div className="mb-8 flex items-center gap-2">
              <Clock className="h-6 w-6 text-burgundy" />
              <h2 className="font-serif text-3xl font-bold text-burgundy">
                Confession (Reconciliation)
              </h2>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <ul className="space-y-3">
                {confessionTimes.map((c) => (
                  <li key={c.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                    <div>
                      <span className="font-sans font-medium text-foreground">
                        {DAYS_OF_WEEK[c.day_of_week]}
                      </span>
                      {c.notes && (
                        <p className="font-sans text-xs text-stone">{c.notes}</p>
                      )}
                    </div>
                    <span className="font-sans text-sm text-foreground/80">
                      {c.start_time}
                      {c.end_time ? ` - ${c.end_time}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-sans text-sm text-stone">
                Confession is also available by appointment. Please call the parish office at (217) 555-0142.
              </p>
            </div>
          </section>

          {/* Adoration */}
          <section id="adoration" className="mb-16">
            <div className="mb-8 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-burgundy" />
              <h2 className="font-serif text-3xl font-bold text-burgundy">
                Eucharistic Adoration
              </h2>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <ul className="space-y-3">
                {adorationTimes.map((a) => (
                  <li key={a.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                    <div>
                      <span className="font-sans font-medium text-foreground">
                        {DAYS_OF_WEEK[a.day_of_week]}
                      </span>
                      {a.notes && (
                        <p className="font-sans text-sm text-foreground/70">{a.notes}</p>
                      )}
                    </div>
                    <span className="font-sans text-sm text-foreground/80">
                      {a.start_time}
                      {a.end_time ? ` - ${a.end_time}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Holy Days */}
          <section id="holy-days">
            <div className="mb-8 flex items-center gap-2">
              <Calendar className="h-6 w-6 text-burgundy" />
              <h2 className="font-serif text-3xl font-bold text-burgundy">
                Holy Days of Obligation
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {upcomingHolyDays.map((h) => (
                <div
                  key={h.id}
                  className="rounded-xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-serif text-lg font-bold text-foreground">{h.name}</h3>
                    {h.is_obligation && (
                      <span className="rounded-full bg-burgundy/10 px-2 py-0.5 font-sans text-xs font-medium text-burgundy">
                        Obligation
                      </span>
                    )}
                  </div>
                  <p className="mb-2 font-sans text-sm text-stone">
                    {new Date(h.feast_date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                  {h.mass_time && (
                    <p className="font-sans text-sm text-foreground/80">
                      <span className="font-medium">Mass:</span> {h.mass_time}
                    </p>
                  )}
                  {h.description && (
                    <p className="mt-1 font-sans text-sm text-foreground/60">{h.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Sacramental prep link */}
          <section className="mt-16 rounded-xl bg-gradient-to-br from-burgundy to-burgundy-deep p-8 text-center text-cream md:p-12">
            <Heart className="mx-auto mb-4 h-10 w-10 text-gold" />
            <h2 className="mb-3 font-serif text-2xl font-bold md:text-3xl">
              Preparing for a Sacrament?
            </h2>
            <p className="mb-6 mx-auto max-w-xl font-sans text-sm text-cream/80">
              Whether you are seeking Baptism for your child, preparing for Marriage, or
              interested in becoming Catholic through RCIA, we are here to walk with you.
            </p>
            <a
              href="/sacramental-info"
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 font-sans text-sm font-semibold text-foreground shadow-lg transition-all hover:scale-105 hover:bg-gold-light"
            >
              Sacramental Information
            </a>
          </section>
        </div>
      )}
    </div>
  );
}
