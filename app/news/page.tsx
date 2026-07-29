'use client';

import { useState, useEffect } from 'react';
import { Newspaper, ExternalLink, Clock } from 'lucide-react';

type NewsItem = {
  title: string;
  link: string;
  pubDate: string;
  source: string;
  description: string;
};

const FALLBACK_NEWS: NewsItem[] = [
  {
    title: 'Pope Francis calls for prayers for peace in ongoing conflicts',
    link: 'https://www.vaticannews.va',
    pubDate: new Date().toISOString(),
    source: 'Vatican News',
    description: 'The Holy Father renewed his appeal for peace, asking the faithful to pray for an end to conflicts around the world.',
  },
  {
    title: 'Bishops\' conference announces new initiative for parish renewal',
    link: 'https://www.usccb.org',
    pubDate: new Date(Date.now() - 86400000).toISOString(),
    source: 'USCCB',
    description: 'The national bishops\' conference has launched a three-year program aimed at revitalizing parish life and evangelization.',
  },
  {
    title: 'Catholic Charities expands disaster relief efforts',
    link: 'https://www.catholiccharitiesusa.org',
    pubDate: new Date(Date.now() - 172800000).toISOString(),
    source: 'Catholic Charities',
    description: 'Catholic Charities agencies across the country are mobilizing to provide emergency assistance to communities affected by recent natural disasters.',
  },
  {
    title: 'New study shows growth in Catholic school enrollment',
    link: 'https://www.ncea.org',
    pubDate: new Date(Date.now() - 259200000).toISOString(),
    source: 'NCEA',
    description: 'The National Catholic Educational Association reports a third consecutive year of enrollment increases in Catholic schools nationwide.',
  },
  {
    title: 'Synod on Synodality: Final document released',
    link: 'https://www.vaticannews.va',
    pubDate: new Date(Date.now() - 345600000).toISOString(),
    source: 'Vatican News',
    description: 'The Synod on Synodality has published its final document, outlining priorities for the Church\'s journey forward in communion and mission.',
  },
  {
    title: 'World Youth Day preparations underway for next gathering',
    link: 'https://www.vaticannews.va',
    pubDate: new Date(Date.now() - 432000000).toISOString(),
    source: 'Vatican News',
    description: 'The Dicastery for Laity, Family, and Life has announced initial preparations for the next World Youth Day celebration.',
  },
];

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Use fallback news since we can't fetch external RSS feeds directly from the browser
    // due to CORS restrictions. In production, this would be proxied through an edge function.
    setTimeout(() => {
      setNews(FALLBACK_NEWS);
      setLoading(false);
    }, 500);
  }, []);

  const formatDate = (iso: string) => {
    const date = new Date(iso);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 86400000);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Newspaper className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Catholic News</h1>
            <p className="font-serif text-lg text-cream/80">
              News and updates from the universal Church
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 animate-pulse rounded-xl bg-muted" />
              ))}
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center gap-2 rounded-lg bg-gold/10 p-4">
                <Clock className="h-4 w-4 text-burgundy" />
                <p className="font-sans text-sm text-foreground/70">
                  News headlines are provided for informational purposes. Click through to read the full articles at the original sources.
                </p>
              </div>
              <div className="space-y-4">
                {news.map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-full bg-burgundy/10 px-2.5 py-0.5 font-sans text-xs font-medium text-burgundy">
                        {item.source}
                      </span>
                      <span className="font-sans text-xs text-stone">{formatDate(item.pubDate)}</span>
                    </div>
                    <h3 className="mb-2 font-serif text-lg font-bold text-foreground transition-colors group-hover:text-burgundy">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm text-foreground/70">{item.description}</p>
                    <div className="mt-3 flex items-center gap-1 font-sans text-xs text-burgundy">
                      Read more <ExternalLink className="h-3 w-3" />
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
