'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Cross, Calendar as CalIcon } from 'lucide-react';
import {
  getLiturgicalDay,
  getLiturgicalMonth,
  getLiturgicalClassLabel,
  type LiturgicalDayInfo,
} from '@/lib/liturgical-calendar';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function LiturgicalCalendarPage() {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date>(today);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthDays = useMemo(() => getLiturgicalMonth(year, month + 1), [year, month]);

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const selectedDayInfo = useMemo(() => getLiturgicalDay(selectedDate), [selectedDate]);

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const dayInfoMap = useMemo(() => {
    const map: Record<number, LiturgicalDayInfo> = {};
    for (const d of monthDays) {
      map[d.date.getDate()] = d;
    }
    return map;
  }, [monthDays]);

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Cross className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Liturgical Calendar</h1>
            <p className="font-serif text-lg text-cream/80">
              The Church&apos;s year of grace — seasons, feasts, and celebrations
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Calendar */}
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm md:p-6">
            {/* Month navigation */}
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={prevMonth}
                className="rounded-lg p-2 text-burgundy transition-colors hover:bg-muted"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h2 className="font-serif text-xl font-bold text-burgundy">
                {MONTH_NAMES[month]} {year}
              </h2>
              <button
                onClick={nextMonth}
                className="rounded-lg p-2 text-burgundy transition-colors hover:bg-muted"
                aria-label="Next month"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Weekday headers */}
            <div className="mb-2 grid grid-cols-7 gap-1">
              {WEEKDAY_SHORT.map((d) => (
                <div key={d} className="py-2 text-center font-sans text-xs font-semibold uppercase text-stone">
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const dayDate = new Date(year, month, dayNum);
                const info = dayInfoMap[dayNum];
                const isToday = dayDate.toDateString() === today.toDateString();
                const isSelected = dayDate.toDateString() === selectedDate.toDateString();

                return (
                  <button
                    key={dayNum}
                    onClick={() => setSelectedDate(dayDate)}
                    className={`relative aspect-square rounded-lg p-1.5 text-left transition-all ${
                      isSelected
                        ? 'bg-burgundy text-cream'
                        : isToday
                          ? 'ring-2 ring-gold'
                          : 'hover:bg-muted'
                    }`}
                  >
                    <span
                      className={`font-sans text-xs font-medium ${
                        isSelected ? 'text-cream' : 'text-foreground'
                      }`}
                    >
                      {dayNum}
                    </span>
                    {info && info.liturgicalClass <= 3 && (
                      <div
                        className="absolute bottom-1 left-1.5 right-1.5 truncate font-sans text-[9px] leading-tight"
                        style={{
                          color: isSelected ? 'hsl(var(--gold-light))' : info.seasonColor,
                        }}
                      >
                        {info.englishTitle.length > 20
                          ? info.englishTitle.slice(0, 18) + '...'
                          : info.englishTitle}
                      </div>
                    )}
                    {info && info.liturgicalClass <= 2 && (
                      <div
                        className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: info.seasonColor }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap gap-4 border-t border-border pt-4">
              {[
                { color: '#2D6A4F', label: 'Ordinary Time' },
                { color: '#8B4513', label: 'Advent' },
                { color: '#C9A227', label: 'Christmas' },
                { color: '#6B2D5C', label: 'Lent' },
                { color: '#D4AF37', label: 'Easter' },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-1.5">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="font-sans text-xs text-foreground/70">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Day detail */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {selectedDayInfo && (
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <CalIcon className="h-5 w-5 text-burgundy" />
                  <h3 className="font-serif text-lg font-bold text-burgundy">
                    {selectedDayInfo.date.toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </h3>
                </div>

                <div className="mb-4 flex items-center gap-2">
                  <div
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: selectedDayInfo.seasonColor }}
                  />
                  <span className="font-sans text-sm font-medium text-foreground">
                    {selectedDayInfo.season}
                  </span>
                </div>

                <div className="mb-4">
                  <h4 className="mb-1 font-serif text-xl font-bold text-foreground">
                    {selectedDayInfo.englishTitle}
                  </h4>
                  <p className="font-sans text-xs text-stone">
                    {getLiturgicalClassLabel(selectedDayInfo.liturgicalClass)}
                  </p>
                </div>

                {selectedDayInfo.commemorations.length > 0 && (
                  <div className="mb-4">
                    <h5 className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                      Commemorations
                    </h5>
                    <ul className="space-y-1.5">
                      {selectedDayInfo.commemorations.map((c, i) => (
                        <li key={i} className="rounded-lg bg-muted/50 p-2.5">
                          <p className="font-sans text-sm font-medium text-foreground">
                            {c.englishTitle}
                          </p>
                          <p className="font-sans text-xs text-stone">{c.type}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-lg bg-gold/10 p-3">
                  <p className="font-sans text-xs text-foreground/70">
                    <span className="font-medium text-burgundy">Liturgy of the Day:</span>{' '}
                    {selectedDayInfo.isSunday
                      ? 'Sunday Mass'
                      : selectedDayInfo.isFeast
                        ? 'Feast Day Mass'
                        : selectedDayInfo.isMemorial
                          ? 'Memorial Mass'
                          : 'Daily Mass'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
