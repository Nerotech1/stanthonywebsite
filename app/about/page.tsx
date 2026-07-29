'use client';

import { useEffect, useState } from 'react';
import { Church, BookOpen, Heart, Scroll } from 'lucide-react';
import { supabase, ParishSettings } from '@/lib/supabase/client';

export default function AboutPage() {
  const [settings, setSettings] = useState<ParishSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('parish_settings').select('*').maybeSingle().then(({ data }) => {
      if (data) setSettings(data as ParishSettings);
      setLoading(false);
    });
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Church className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">About Our Parish</h1>
            <p className="font-serif text-lg text-cream/80">
              {settings?.tagline || 'A welcoming community of faith, worship, and service'}
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="container-parish py-20">
          <div className="mx-auto h-64 max-w-2xl animate-pulse rounded-xl bg-muted" />
        </div>
      ) : (
        <>
          {/* Mission */}
          <section id="mission" className="py-16 md:py-24">
            <div className="container-parish">
              <div className="mx-auto max-w-3xl">
                <div className="mb-4 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-burgundy" />
                  <span className="font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                    Our Mission
                  </span>
                </div>
                <h2 className="mb-6 font-serif text-3xl font-bold text-burgundy">Mission Statement</h2>
                <blockquote className="border-l-4 border-gold pl-6 font-serif text-xl italic leading-relaxed text-foreground/80">
                  {settings?.mission_statement}
                </blockquote>
              </div>
            </div>
          </section>

          {/* About */}
          <section className="bg-muted/50 py-16 md:py-24">
            <div className="container-parish">
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/2086361/pexels-photo-2086361.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="St. Anthony Catholic Church interior"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <Church className="h-5 w-5 text-burgundy" />
                    <span className="font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                      Our Community
                    </span>
                  </div>
                  <h2 className="mb-4 font-serif text-3xl font-bold text-burgundy">Who We Are</h2>
                  <p className="font-serif text-base leading-relaxed text-foreground/80">
                    {settings?.about_text}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Patron Saint */}
          <section id="patron-saint" className="py-16 md:py-24">
            <div className="container-parish">
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div className="order-2 lg:order-1">
                  <div className="mb-4 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-burgundy" />
                    <span className="font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                      Our Patron
                    </span>
                  </div>
                  <h2 className="mb-4 font-serif text-3xl font-bold text-burgundy">
                    {settings?.patron_saint_name}
                  </h2>
                  <p className="font-serif text-base leading-relaxed text-foreground/80">
                    {settings?.patron_saint_story}
                  </p>
                </div>
                <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-xl shadow-lg lg:order-2">
                  <img
                    src="https://images.pexels.com/photos/2382904/pexels-photo-2382904.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Stained glass window"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* History */}
          <section id="history" className="bg-muted/50 py-16 md:py-24">
            <div className="container-parish">
              <div className="mx-auto max-w-3xl">
                <div className="mb-4 flex items-center gap-2">
                  <Scroll className="h-5 w-5 text-burgundy" />
                  <span className="font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                    Our Story
                  </span>
                </div>
                <h2 className="mb-6 font-serif text-3xl font-bold text-burgundy">Parish History</h2>
                <p className="font-serif text-base leading-relaxed text-foreground/80">
                  {settings?.history_text}
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
