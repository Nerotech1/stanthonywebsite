'use client';

import Link from 'next/link';
import { BookOpen, Calendar, Sparkles, Heart, Cross } from 'lucide-react';

export default function FaithFormationPage() {
  const items = [
    {
      href: '/liturgical-calendar',
      icon: <Calendar className="h-8 w-8" />,
      title: 'Liturgical Calendar',
      description: 'Explore the Church year — seasons, feasts, and daily celebrations.',
    },
    {
      href: '/readings',
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Daily Mass Readings',
      description: 'The Scripture readings for today\'s Mass, updated each day.',
    },
    {
      href: '/homilies',
      icon: <Cross className="h-8 w-8" />,
      title: 'Homily Archive',
      description: 'Listen to or watch past homilies from our pastors.',
    },
    {
      href: '/prayer',
      icon: <Heart className="h-8 w-8" />,
      title: 'Liturgy of the Hours',
      description: 'Pray the daily Office — the prayer of the whole Church.',
    },
    {
      href: '/saint-of-the-day',
      icon: <Sparkles className="h-8 w-8" />,
      title: 'Saint of the Day',
      description: 'Learn about the saint(s) the Church honors today.',
    },
    {
      href: '/sacramental-info',
      icon: <Cross className="h-8 w-8" />,
      title: 'RCIA',
      description: 'Are you or someone you know interested in becoming Catholic?',
    },
  ];

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <BookOpen className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Faith Formation</h1>
            <p className="font-serif text-lg text-cream/80">
              Resources to nourish your spiritual life throughout the week
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-burgundy/10 text-burgundy transition-transform group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="mb-2 font-serif text-lg font-bold text-foreground transition-colors group-hover:text-burgundy">
                {item.title}
              </h3>
              <p className="font-sans text-sm text-foreground/70">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
