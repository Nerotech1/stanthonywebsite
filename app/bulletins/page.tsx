'use client';

import { useEffect, useState } from 'react';
import { FileText, Download, Calendar } from 'lucide-react';
import { supabase, Bulletin } from '@/lib/supabase/client';

export default function BulletinsPage() {
  const [bulletins, setBulletins] = useState<Bulletin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('bulletins')
      .select('*')
      .order('bulletin_date', { ascending: false })
      .then(({ data }) => {
        if (data) setBulletins(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <FileText className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Weekly Bulletin</h1>
            <p className="font-serif text-lg text-cream/80">
              Stay up to date with parish news and announcements
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-4">
            {bulletins.map((b) => (
              <div
                key={b.id}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-burgundy/10 text-burgundy">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-base font-bold text-foreground">{b.title}</h3>
                  <p className="flex items-center gap-1.5 font-sans text-xs text-stone">
                    <Calendar className="h-3 w-3" />
                    {new Date(b.bulletin_date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                  {b.content && (
                    <p className="mt-1 line-clamp-2 font-sans text-sm text-foreground/70">
                      {b.content}
                    </p>
                  )}
                </div>
                {b.file_url ? (
                  <a
                    href={b.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center gap-1.5 rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream transition-colors hover:bg-burgundy-deep"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>
                ) : (
                  <span className="shrink-0 rounded-lg bg-muted px-4 py-2 font-sans text-xs text-stone">
                    Read below
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
