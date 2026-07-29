'use client';

import { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { supabase, ParishEvent } from '@/lib/supabase/client';

export default function EventsPage() {
  const [events, setEvents] = useState<ParishEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    supabase
      .from('events')
      .select('*')
      .gte('event_date', new Date().toISOString().split('T')[0])
      .order('event_date')
      .then(({ data }) => {
        if (data) setEvents(data);
        setLoading(false);
      });
  }, []);

  const categories = ['All', ...Array.from(new Set(events.map((e) => e.category)))];
  const filtered = activeCategory === 'All' ? events : events.filter((e) => e.category === activeCategory);

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Calendar className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Parish Events</h1>
            <p className="font-serif text-lg text-cream/80">
              Join us for fellowship, formation, and celebration
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 font-sans text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-burgundy text-cream'
                  : 'border border-border bg-card text-foreground/70 hover:bg-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <div
                key={event.id}
                className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md"
              >
                {event.image_url ? (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-video items-center justify-center bg-burgundy/10">
                    <Calendar className="h-10 w-10 text-burgundy/40" />
                  </div>
                )}
                <div className="p-5">
                  <span className="mb-2 inline-block rounded-full bg-gold/10 px-2 py-0.5 font-sans text-xs font-medium text-burgundy">
                    {event.category}
                  </span>
                  <h3 className="mb-2 font-serif text-lg font-bold text-foreground">{event.title}</h3>
                  <div className="mb-3 space-y-1">
                    <p className="flex items-center gap-1.5 font-sans text-xs text-stone">
                      <Calendar className="h-3 w-3" />
                      {new Date(event.event_date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    {event.start_time && (
                      <p className="flex items-center gap-1.5 font-sans text-xs text-stone">
                        <Clock className="h-3 w-3" />
                        {event.start_time}
                        {event.end_time ? ` - ${event.end_time}` : ''}
                      </p>
                    )}
                    {event.location && (
                      <p className="flex items-center gap-1.5 font-sans text-xs text-stone">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </p>
                    )}
                  </div>
                  {event.description && (
                    <p className="font-sans text-sm text-foreground/70">{event.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center font-sans text-sm text-stone">
            No upcoming events at this time. Check back soon.
          </p>
        )}
      </div>
    </div>
  );
}
