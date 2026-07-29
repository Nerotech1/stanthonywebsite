'use client';

import { useEffect, useState } from 'react';
import { Users, Mail, Clock, Church } from 'lucide-react';
import { supabase, Ministry } from '@/lib/supabase/client';

const categoryAnchors: Record<string, string> = {
  'Liturgy & Worship': 'liturgy',
  'Faith Formation': 'formation',
  'Social Justice & Outreach': 'outreach',
  'Community & Fellowship': 'community',
};

export default function MinistriesPage() {
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    supabase
      .from('ministries')
      .select('*')
      .order('category')
      .order('sort_order')
      .then(({ data }) => {
        if (data) setMinistries(data);
        setLoading(false);
      });
  }, []);

  const categories = ['All', ...Array.from(new Set(ministries.map((m) => m.category)))];
  const filtered =
    activeCategory === 'All'
      ? ministries
      : ministries.filter((m) => m.category === activeCategory);

  const groupedByCategory = filtered.reduce<Record<string, Ministry[]>>((acc, m) => {
    if (!acc[m.category]) acc[m.category] = [];
    acc[m.category].push(m);
    return acc;
  }, {});

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Users className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Ministries &amp; Groups</h1>
            <p className="font-serif text-lg text-cream/80">
              Share your gifts and grow in faith through service
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        {/* Category filter */}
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
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-48 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedByCategory).map(([category, items]) => (
              <section key={category} id={categoryAnchors[category] || category.toLowerCase()}>
                <h2 className="mb-6 font-serif text-2xl font-bold text-burgundy">{category}</h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {items.map((m) => (
                    <div
                      key={m.id}
                      className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
                    >
                      <h3 className="mb-2 font-serif text-lg font-bold text-foreground transition-colors group-hover:text-burgundy">
                        {m.name}
                      </h3>
                      {m.description && (
                        <p className="mb-4 font-sans text-sm text-foreground/70">{m.description}</p>
                      )}
                      <div className="space-y-2">
                        {m.audience && (
                          <div className="flex items-start gap-2">
                            <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone" />
                            <span className="font-sans text-xs text-foreground/70">
                              <span className="font-medium">Who:</span> {m.audience}
                            </span>
                          </div>
                        )}
                        {m.meeting_time && (
                          <div className="flex items-start gap-2">
                            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone" />
                            <span className="font-sans text-xs text-foreground/70">
                              <span className="font-medium">When:</span> {m.meeting_time}
                            </span>
                          </div>
                        )}
                        {m.how_to_join && (
                          <div className="mt-3 rounded-lg bg-muted/50 p-3">
                            <p className="font-sans text-xs text-foreground/80">
                              <span className="font-medium text-burgundy">How to join:</span>{' '}
                              {m.how_to_join}
                            </p>
                          </div>
                        )}
                        {m.contact_email && (
                          <a
                            href={`mailto:${m.contact_email}`}
                            className="flex items-center gap-2 pt-1 font-sans text-xs text-burgundy hover:underline"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {m.contact_name || 'Contact'}: {m.contact_email}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
