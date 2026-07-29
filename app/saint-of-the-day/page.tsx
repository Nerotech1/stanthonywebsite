'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Calendar, ChevronLeft, ChevronRight, Cross } from 'lucide-react';
import { getLiturgicalDay } from '@/lib/liturgical-calendar';
import { supabase, Saint } from '@/lib/supabase/client';

export default function SaintOfTheDayPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dayInfo, setDayInfo] = useState<ReturnType<typeof getLiturgicalDay> | null>(null);
  const [saint, setSaint] = useState<Saint | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const litInfo = getLiturgicalDay(selectedDate);
    setDayInfo(litInfo);
    setLoading(true);

    const month = selectedDate.getMonth() + 1;
    const day = selectedDate.getDate();
    const monthDay = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    supabase
      .from('saints')
      .select('*')
      .filter('feast_date::text', 'ilike', `%-${monthDay}`)
      .order('sort_order')
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        setSaint(data);
        setLoading(false);
      });
  }, [selectedDate]);

  const changeDate = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    setSelectedDate(d);
  };

  const liturgicalSaintName =
    dayInfo?.commemorations[0]?.englishTitle || dayInfo?.englishTitle || '';
  const displayName = saint?.name || liturgicalSaintName;
  const displayBio = saint?.biography || null;
  const displayImage = saint?.image_url || null;

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Sparkles className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Saint of the Day</h1>
            <p className="font-serif text-lg text-cream/80">
              The holy men and women the Church honors today
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          {/* Date navigation */}
          <div className="mb-8 flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-sm">
            <button
              onClick={() => changeDate(-1)}
              className="rounded-lg p-2 text-burgundy transition-colors hover:bg-muted"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="text-center">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-burgundy" />
                <span className="font-serif text-lg font-bold text-burgundy">
                  {selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              {dayInfo && (
                <p className="mt-1 font-sans text-xs text-stone">
                  {dayInfo.season}
                </p>
              )}
            </div>
            <button
              onClick={() => changeDate(1)}
              className="rounded-lg p-2 text-burgundy transition-colors hover:bg-muted"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Saint card */}
          {loading ? (
            <div className="h-64 animate-pulse rounded-xl bg-muted" />
          ) : dayInfo && (
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-6 flex items-center gap-4">
                {displayImage ? (
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full">
                    <img src={displayImage} alt={displayName} className="h-full w-full object-cover" />
                  </div>
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold/20 to-burgundy/10 text-burgundy">
                    <Cross className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                )}
                <div>
                  <h2 className="font-serif text-2xl font-bold text-burgundy">
                    {displayName}
                  </h2>
                  <p className="font-sans text-sm text-stone">
                    {dayInfo.liturgicalClass <= 1
                      ? 'Solemnity'
                      : dayInfo.liturgicalClass === 2
                        ? 'Feast'
                        : dayInfo.liturgicalClass === 3
                          ? 'Memorial'
                          : 'Optional Memorial'}
                  </p>
                </div>
              </div>

              {displayBio ? (
                <p className="whitespace-pre-line font-serif text-base leading-relaxed text-foreground/80">{displayBio}</p>
              ) : (
                <div>
                  <p className="mb-4 font-serif text-base leading-relaxed text-foreground/80">
                    Today the Church commemorates <span className="font-medium">{displayName}</span>.
                    This celebration is part of the Church&apos;s liturgical calendar, which honors
                    the saints and mysteries of our faith throughout the year.
                  </p>
                  <p className="font-serif text-sm italic text-foreground/60">
                    A detailed biography for this celebration is not yet available.
                    An administrator can add one from the admin panel.
                  </p>
                </div>
              )}

              {/* Additional commemorations */}
              {dayInfo.commemorations.length > 1 && (
                <div className="mt-6 border-t border-border pt-4">
                  <h3 className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                    Also Commemorated
                  </h3>
                  <ul className="space-y-1">
                    {dayInfo.commemorations.slice(1).map((c, i) => (
                      <li key={i} className="font-sans text-sm text-foreground/70">
                        {c.englishTitle}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
