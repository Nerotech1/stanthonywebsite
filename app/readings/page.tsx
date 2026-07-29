'use client';

import { useState, useEffect } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Calendar, AlertCircle } from 'lucide-react';
import { getLiturgicalDay } from '@/lib/liturgical-calendar';

type Reading = {
  type: string;
  reference: string;
  text: string;
};

type DayReadings = {
  date: Date;
  liturgicalInfo: ReturnType<typeof getLiturgicalDay>;
  dayTitle: string;
  readings: Reading[];
};

const readingLabels: Record<string, string> = {
  first: 'First Reading',
  psalm: 'Responsorial Psalm',
  second: 'Second Reading',
  alleluia: 'Alleluia',
  gospel: 'Gospel',
};

const readingColors: Record<string, string> = {
  first: 'bg-burgundy/10 text-burgundy',
  psalm: 'bg-sage/10 text-sage',
  second: 'bg-burgundy/10 text-burgundy',
  alleluia: 'bg-gold/10 text-gold',
  gospel: 'bg-burgundy/10 text-burgundy',
};

function formatDateISO(date: Date): string {
  return date.toISOString().split('T')[0];
}

export default function ReadingsPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dayReadings, setDayReadings] = useState<DayReadings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const litInfo = getLiturgicalDay(selectedDate);
    const dateStr = formatDateISO(selectedDate);

    fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/daily-readings?date=${dateStr}`, {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    })
      .then(async (resp) => {
        if (!resp.ok) {
          const data = await resp.json().catch(() => ({}));
          throw new Error(data.error || 'Unable to load readings');
        }
        return resp.json();
      })
      .then((data) => {
        if (cancelled) return;
        setDayReadings({
          date: selectedDate,
          liturgicalInfo: litInfo,
          dayTitle: data.dayTitle || 'Daily Readings',
          readings: data.readings || [],
        });
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Unable to load readings. Please try again later.');
        setDayReadings({
          date: selectedDate,
          liturgicalInfo: litInfo,
          dayTitle: 'Daily Readings',
          readings: [],
        });
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <BookOpen className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Daily Mass Readings</h1>
            <p className="font-serif text-lg text-cream/80">
              The Word of God for each day&apos;s liturgy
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
              aria-label="Previous day"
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
              {dayReadings?.liturgicalInfo && (
                <p className="mt-1 font-sans text-xs text-stone">
                  {dayReadings.liturgicalInfo.season} — {dayReadings.liturgicalInfo.englishTitle}
                </p>
              )}
            </div>
            <button
              onClick={() => changeDate(1)}
              className="rounded-lg p-2 text-burgundy transition-colors hover:bg-muted"
              aria-label="Next day"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Readings */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 animate-pulse rounded-xl bg-muted" />
              ))}
            </div>
          ) : error && dayReadings && dayReadings.readings.length === 0 ? (
            <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-8 text-center">
              <AlertCircle className="mx-auto mb-3 h-10 w-10 text-destructive/60" />
              <p className="font-serif text-lg font-medium text-foreground">{error}</p>
              <p className="mt-2 font-sans text-sm text-foreground/60">
                You can also visit the readings directly at the USCCB website.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {dayReadings?.readings.map((reading, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1 font-sans text-xs font-semibold ${readingColors[reading.type] || 'bg-burgundy/10 text-burgundy'}`}>
                      {readingLabels[reading.type] || reading.type}
                    </span>
                    {reading.reference && (
                      <span className="font-serif text-sm font-bold text-foreground">
                        {reading.reference}
                      </span>
                    )}
                  </div>
                  <p className="whitespace-pre-line font-serif text-base leading-relaxed text-foreground/80">
                    {reading.text}
                  </p>
                </div>
              ))}

              <div className="rounded-xl bg-gold/10 p-6 text-center">
                <p className="font-sans text-sm text-foreground/70">
                  Readings are provided for prayer and study from the USCCB. For the official text,
                  please refer to the daily Missal or the{' '}
                  <a
                    href={`https://bible.usccb.org/bible/readings/${String(selectedDate.getMonth() + 1).padStart(2, '0')}${String(selectedDate.getDate()).padStart(2, '0')}${String(selectedDate.getFullYear()).slice(2)}.cfm`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-burgundy underline hover:text-burgundy-deep"
                  >
                    USCCB website
                  </a>
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
