'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Church,
  Heart,
  Calendar,
  BookOpen,
  Users,
  ArrowRight,
  Sparkles,
  Newspaper,
  Cross,
} from 'lucide-react';
import { QuickMassTimes } from '@/components/quick-mass-times';
import {
  supabase,
  ParishEvent,
  ParishSettings,
  PrayerRequest,
  SiteImage,
} from '@/lib/supabase/client';
import { getLiturgicalDay, getCurrentSeason, type LiturgicalSeason } from '@/lib/liturgical-calendar';

export default function HomePage() {
  const [events, setEvents] = useState<ParishEvent[]>([]);
  const [settings, setSettings] = useState<ParishSettings | null>(null);
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [litDay, setLitDay] = useState<ReturnType<typeof getLiturgicalDay> | null>(null);
  const [season, setSeason] = useState<LiturgicalSeason>('Ordinary Time');
  const [siteImages, setSiteImages] = useState<Record<string, string>>({});

  useEffect(() => {
    Promise.all([
      supabase
        .from('events')
        .select('*')
        .gte('event_date', new Date().toISOString().split('T')[0])
        .order('event_date')
        .limit(3),
      supabase.from('parish_settings').select('*').maybeSingle(),
      supabase
        .from('prayer_requests')
        .select('*')
        .eq('is_approved', true)
        .eq('is_public', true)
        .order('created_at', { ascending: false })
        .limit(4),
      supabase.from('site_images').select('*'),
    ]).then(([eventsRes, settingsRes, prayersRes, imagesRes]) => {
      if (eventsRes.data) setEvents(eventsRes.data);
      if (settingsRes.data) setSettings(settingsRes.data as ParishSettings);
      if (prayersRes.data) setPrayers(prayersRes.data);
      if (imagesRes.data) {
        const map: Record<string, string> = {};
        (imagesRes.data as SiteImage[]).forEach((img) => {
          if (img.image_url) map[img.slot] = img.image_url;
        });
        setSiteImages(map);
      }
    });

    const today = new Date();
    setLitDay(getLiturgicalDay(today));
    setSeason(getCurrentSeason(today));
  }, []);

  const seasonColors: Record<LiturgicalSeason, string> = {
    Advent: 'from-amber-800 to-amber-950',
    Christmas: 'from-yellow-700 to-amber-900',
    Lent: 'from-purple-800 to-purple-950',
    Easter: 'from-amber-600 to-yellow-800',
    'Ordinary Time': 'from-emerald-700 to-emerald-950',
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage: `url('${siteImages.hero || 'https://images.pexels.com/photos/27141993/pexels-photo-27141993.jpeg?auto=compress&cs=tinysrgb&w=1600'}')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-burgundy/70 via-burgundy/60 to-burgundy/80" />
        </div>

        <div className="container-parish relative py-20 md:py-28 lg:py-36">
          <div className="mx-auto max-w-3xl text-center text-cream">
            <div
              className={`mb-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${seasonColors[season]} px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-cream shadow-md`}
            >
              <Cross className="h-3 w-3" />
              {season} — {litDay?.englishTitle || 'Today'}
            </div>
            <h1 className="mb-4 font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              St. Anthony Catholic Church
            </h1>
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-wider text-gold">
              AIT Alagbado, Lagos
            </p>
            <p className="mb-8 font-serif text-lg text-cream/90 md:text-xl">
              {settings?.tagline ||
                'A welcoming community of faith, worship, and service'}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/sacraments"
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 font-sans text-sm font-semibold text-foreground shadow-lg transition-all hover:scale-105 hover:bg-gold-light"
              >
                <Church className="h-4 w-4" />
                Mass Times
              </Link>
              <Link
                href="/giving"
                className="inline-flex items-center gap-2 rounded-lg border border-cream/30 bg-cream/10 px-6 py-3 font-sans text-sm font-semibold text-cream backdrop-blur-sm transition-all hover:bg-cream/20"
              >
                <Heart className="h-4 w-4" />
                Online Giving
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick info bar */}
      <section className="border-b border-border bg-card py-6">
        <div className="container-parish">
          <QuickMassTimes />
        </div>
      </section>

      {/* Welcome / About preview */}
      <section className="py-16 md:py-24">
        <div className="container-parish">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-gold" />
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                  Welcome
                </span>
              </div>
              <h2 className="mb-4 font-serif text-3xl font-bold text-burgundy md:text-4xl">
                Come and See
              </h2>
              <p className="mb-4 font-serif text-base leading-relaxed text-foreground/80">
                {settings?.about_text?.slice(0, 350) ||
                  'St. Anthony Catholic Church, AIT Alagbado, is a vibrant and welcoming parish in Lagos, Nigeria. We are a community drawn together by our love of Christ and our commitment to one another, serving the people of Alagbado and beyond.'}
                ...
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 font-sans text-sm font-medium text-burgundy hover:underline"
              >
                Learn about our parish <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
              <img
                src={siteImages.about || 'https://images.pexels.com/photos/35544201/pexels-photo-35544201.jpeg?auto=compress&cs=tinysrgb&w=800'}
                alt="Church interior"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Liturgical Season + Saint of the Day */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container-parish">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Liturgical day */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-burgundy" />
                <h3 className="font-serif text-lg font-bold text-burgundy">
                  Today in the Liturgy
                </h3>
              </div>
              {litDay && (
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: litDay.seasonColor }}
                    />
                    <span className="font-sans text-sm font-medium text-foreground">
                      {litDay.season}
                    </span>
                    <span className="font-sans text-sm text-stone">|</span>
                    <span className="font-sans text-sm text-foreground/80">
                      {litDay.date.toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h4 className="mb-2 font-serif text-xl font-bold text-foreground">
                    {litDay.englishTitle}
                  </h4>
                  {litDay.commemorations.length > 0 && (
                    <p className="mb-3 font-sans text-sm text-foreground/70">
                      Commemoration: {litDay.commemorations.map((c) => c.englishTitle).join(', ')}
                    </p>
                  )}
                  <Link
                    href="/liturgical-calendar"
                    className="inline-flex items-center gap-1 font-sans text-sm font-medium text-burgundy hover:underline"
                  >
                    View full liturgical calendar <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </div>

            {/* Saint of the Day */}
            <div className="rounded-xl border border-border bg-gradient-to-br from-gold/10 to-burgundy/5 p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-lg font-bold text-burgundy">Saint of the Day</h3>
              </div>
              {litDay?.commemorations[0] ? (
                <div>
                  <p className="mb-2 font-serif text-lg font-bold text-foreground">
                    {litDay.commemorations[0].englishTitle}
                  </p>
                  <p className="font-sans text-sm text-foreground/70">
                    {litDay.commemorations[0].type === 'festum'
                      ? 'Feast Day'
                      : litDay.commemorations[0].type === 'feria'
                        ? 'Feria'
                        : litDay.commemorations[0].type}
                  </p>
                </div>
              ) : (
                <p className="font-sans text-sm text-foreground/70">
                  No particular saint is commemorated today.
                </p>
              )}
              <Link
                href="/saint-of-the-day"
                className="mt-3 inline-flex items-center gap-1 font-sans text-sm font-medium text-burgundy hover:underline"
              >
                Learn more <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 md:py-24">
        <div className="container-parish">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-burgundy" />
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                  What&apos;s Happening
                </span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-burgundy md:text-4xl">
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className="hidden items-center gap-1 font-sans text-sm font-medium text-burgundy hover:underline sm:inline-flex"
            >
              All events <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {events.length > 0 ? (
              events.map((event) => (
                <Link
                  key={event.id}
                  href="/events"
                  className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md"
                >
                  {event.image_url ? (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-video items-center justify-center bg-burgundy/10">
                      <Calendar className="h-10 w-10 text-burgundy/40" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="mb-1 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                      {new Date(event.event_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      {event.start_time ? ` • ${event.start_time}` : ''}
                    </p>
                    <h3 className="mb-2 font-serif text-lg font-bold text-foreground transition-colors group-hover:text-burgundy">
                      {event.title}
                    </h3>
                    <p className="line-clamp-2 font-sans text-sm text-foreground/70">
                      {event.description}
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="col-span-3 py-8 text-center font-sans text-sm text-stone">
                No upcoming events at this time. Check back soon.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Prayer intentions + Quick links */}
      <section className="bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Prayer intentions */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-gold" />
                <h2 className="font-serif text-2xl font-bold text-cream">Prayer Intentions</h2>
              </div>
              <p className="mb-6 font-sans text-sm text-cream/80">
                Our community prays for these intentions shared by parishioners.
              </p>
              <ul className="space-y-3">
                {prayers.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-lg border border-cream/20 bg-cream/5 p-4"
                  >
                    <p className="font-serif text-sm italic text-cream/90">
                      &ldquo;{p.intention}&rdquo;
                    </p>
                    {p.name && (
                      <p className="mt-2 font-sans text-xs text-cream/60">— {p.name}</p>
                    )}
                  </li>
                ))}
              </ul>
              <Link
                href="/prayer"
                className="mt-4 inline-flex items-center gap-1 font-sans text-sm font-medium text-gold hover:underline"
              >
                Submit a prayer request <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* Quick links */}
            <div>
              <h2 className="mb-4 font-serif text-2xl font-bold text-cream">Explore Our Parish</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <QuickLink href="/sacramental-info" icon={<Cross className="h-5 w-5" />} label="Sacraments" />
                <QuickLink href="/ministries" icon={<Users className="h-5 w-5" />} label="Ministries" />
                <QuickLink href="/readings" icon={<BookOpen className="h-5 w-5" />} label="Daily Readings" />
                <QuickLink href="/homilies" icon={<BookOpen className="h-5 w-5" />} label="Homily Archive" />
                <QuickLink href="/news" icon={<Newspaper className="h-5 w-5" />} label="Catholic News" />
                <QuickLink href="/staff" icon={<Users className="h-5 w-5" />} label="Staff Directory" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function QuickLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-lg border border-cream/20 bg-cream/5 p-4 transition-all hover:border-gold hover:bg-cream/10"
    >
      <span className="text-gold transition-transform group-hover:scale-110">{icon}</span>
      <span className="font-sans text-sm font-medium text-cream">{label}</span>
      <ArrowRight className="ml-auto h-3 w-3 text-cream/40 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
