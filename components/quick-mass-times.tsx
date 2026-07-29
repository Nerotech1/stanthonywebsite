'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, MapPin, Church, ArrowRight } from 'lucide-react';
import { supabase, MassTime, ConfessionTime, DAYS_OF_WEEK } from '@/lib/supabase/client';

export function QuickMassTimes() {
  const [massTimes, setMassTimes] = useState<MassTime[]>([]);
  const [confessionTimes, setConfessionTimes] = useState<ConfessionTime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from('mass_times').select('*').order('day_of_week').order('sort_order'),
      supabase.from('confession_times').select('*').order('day_of_week').order('sort_order'),
    ]).then(([massRes, confRes]) => {
      if (massRes.data) setMassTimes(massRes.data);
      if (confRes.data) setConfessionTimes(confRes.data);
      setLoading(false);
    });
  }, []);

  const weekendMasses = massTimes.filter(
    (m) => m.day_of_week === 0 || (m.day_of_week === 6 && m.mass_type?.includes('Vigil'))
  );
  const weekdayMasses = massTimes.filter(
    (m) => m.day_of_week >= 1 && m.day_of_week <= 5 && !m.mass_type?.includes('Vigil')
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Mass Times */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Church className="h-5 w-5 text-burgundy" />
          <h3 className="font-serif text-lg font-bold text-burgundy">Mass Times</h3>
        </div>
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-5 animate-pulse rounded bg-muted" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                Weekend
              </p>
              <ul className="space-y-1.5 font-sans text-sm">
                {weekendMasses.map((m) => (
                  <li key={m.id} className="flex items-center justify-between">
                    <span className="text-foreground/80">{DAYS_OF_WEEK[m.day_of_week]}</span>
                    <span className="font-medium text-foreground">{m.start_time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                Weekdays
              </p>
              <ul className="space-y-1.5 font-sans text-sm">
                {weekdayMasses.slice(0, 5).map((m) => (
                  <li key={m.id} className="flex items-center justify-between">
                    <span className="text-foreground/80">{DAYS_OF_WEEK[m.day_of_week]}</span>
                    <span className="font-medium text-foreground">{m.start_time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/sacraments"
              className="inline-flex items-center gap-1 font-sans text-sm font-medium text-burgundy hover:underline"
            >
              Full schedule <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        )}
      </div>

      {/* Confession + Location */}
      <div className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-burgundy" />
            <h3 className="font-serif text-lg font-bold text-burgundy">Confession</h3>
          </div>
          {loading ? (
            <div className="space-y-2">
              {[1, 2].map((i) => (
                <div key={i} className="h-5 animate-pulse rounded bg-muted" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <ul className="space-y-1.5 font-sans text-sm">
                {confessionTimes.map((c) => (
                  <li key={c.id} className="flex items-center justify-between">
                    <span className="text-foreground/80">{DAYS_OF_WEEK[c.day_of_week]}</span>
                    <span className="font-medium text-foreground">
                      {c.start_time}
                      {c.end_time ? ` - ${c.end_time}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-sans text-xs text-stone">
                Also available by appointment. Call (217) 555-0142.
              </p>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-burgundy" />
            <h3 className="font-serif text-lg font-bold text-burgundy">Find Us</h3>
          </div>
          <p className="mb-3 font-sans text-sm text-foreground/80">
            123 Faith Avenue<br />Springfield, IL 62704
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-sans text-sm font-medium text-burgundy hover:underline"
          >
            Get directions <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
