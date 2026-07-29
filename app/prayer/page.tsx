'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon, Sunrise, Sunset, Clock, Heart, Send, CheckCircle } from 'lucide-react';
import { getLiturgicalDay } from '@/lib/liturgical-calendar';
import { supabase, PrayerRequest } from '@/lib/supabase/client';

const HOURS = [
  {
    name: 'Matins (Office of Readings)',
    latin: 'Matutinum',
    time: 'Night / early morning',
    icon: <Moon className="h-5 w-5" />,
    description: 'The first hour of prayer, traditionally prayed in the night or early morning. It includes psalms, a Scripture reading, and a patristic or magisterial reading.',
    psalms: 'Psalms 3, 95, 50 (or the weekly psalter)',
    prayer: 'Lord, open my lips, and my mouth shall declare your praise. O God, come to my assistance. Lord, make haste to help me.',
  },
  {
    name: 'Lauds (Morning Prayer)',
    latin: 'Laudes',
    time: 'At dawn / early morning',
    icon: <Sunrise className="h-5 w-5" />,
    description: 'Morning Prayer praises God at the beginning of the day. It includes a hymn, psalms, a canticle, Scripture reading, and intercessions.',
    psalms: 'Psalms from the morning psalter (e.g., Psalms 5, 42, 64)',
    prayer: 'Blessed be God, who has not rejected my prayer, nor withheld his mercy from me. May the Lord bless us and keep us from all evil, and bring us to everlasting life.',
  },
  {
    name: 'Prime',
    latin: 'Prima',
    time: '6:00 AM',
    icon: <Sun className="h-5 w-5" />,
    description: 'The first of the minor hours, traditionally prayed at the first hour of the day. In the modern Liturgy of the Hours, it has been merged with Lauds.',
    psalms: 'Psalm 118 (117)',
    prayer: 'Holy, holy, holy Lord, God of hosts. Heaven and earth are full of your glory. Hosanna in the highest.',
  },
  {
    name: 'Terce',
    latin: 'Tertia',
    time: '9:00 AM',
    icon: <Sun className="h-5 w-5" />,
    description: 'The third hour, recalling the descent of the Holy Spirit at Pentecost. A short prayer of three psalms.',
    psalms: 'Psalms 119 (portions) or the daily psalter',
    prayer: 'Come, Holy Spirit, fill the hearts of your faithful and kindle in them the fire of your love. Send forth your Spirit and they shall be created, and you shall renew the face of the earth.',
  },
  {
    name: 'Sext',
    latin: 'Sexta',
    time: '12:00 PM (Noon)',
    icon: <Sun className="h-5 w-5" />,
    description: 'The sixth hour, traditionally marking midday. A brief pause for prayer in the middle of the day\'s work.',
    psalms: 'Psalms 119 (portions) or the daily psalter',
    prayer: 'From the rising of the sun to its setting, may the name of the Lord be praised. My help comes from the Lord, who made heaven and earth.',
  },
  {
    name: 'None',
    latin: 'Nona',
    time: '3:00 PM',
    icon: <Sun className="h-5 w-5" />,
    description: 'The ninth hour, recalling the death of Christ on the Cross. A short mid-afternoon prayer.',
    psalms: 'Psalms 119 (portions) or the daily psalter',
    prayer: 'Lord, at the ninth hour you commended your spirit to the Father. Receive our prayers and offerings, and bring us to eternal life.',
  },
  {
    name: 'Vespers (Evening Prayer)',
    latin: 'Vesperae',
    time: 'At sunset / evening',
    icon: <Sunset className="h-5 w-5" />,
    description: 'Evening Prayer, one of the two principal hours. It gives thanks for the day and includes psalms, a canticle (Magnificat), reading, and intercessions.',
    psalms: 'Psalms from the evening psalter (e.g., Psalms 122, 124, 137)',
    prayer: 'My soul proclaims the greatness of the Lord, my spirit rejoices in God my Savior. Lord, at evening time let your light shine upon us.',
  },
  {
    name: 'Compline (Night Prayer)',
    latin: 'Completorium',
    time: 'Before sleep',
    icon: <Moon className="h-5 w-5" />,
    description: 'The final hour of the day, prayed before retiring. It includes an examination of conscience, psalms, and the Nunc Dimittis.',
    psalms: 'Psalms 4, 91 (90), 134 (133)',
    prayer: 'Lord, now you let your servant go in peace; your word has been fulfilled. My own eyes have seen the salvation which you have prepared in the sight of every people. Protect us, Lord, as we stay awake; watch over us as we sleep.',
  },
];

export default function PrayerPage() {
  const [selectedHour, setSelectedHour] = useState(1); // Lauds by default
  const [litDay, setLitDay] = useState<ReturnType<typeof getLiturgicalDay> | null>(null);
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [form, setForm] = useState({ name: '', intention: '', isPublic: false });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLitDay(getLiturgicalDay(new Date()));
    supabase
      .from('prayer_requests')
      .select('*')
      .eq('is_approved', true)
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .limit(10)
      .then(({ data }) => {
        if (data) setPrayers(data);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from('prayer_requests').insert({
      name: form.name || null,
      intention: form.intention,
      is_public: form.isPublic,
      is_approved: false,
    });
    if (!error) {
      setSubmitted(true);
      setForm({ name: '', intention: '', isPublic: false });
    }
    setSubmitting(false);
  };

  const hour = HOURS[selectedHour];

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Heart className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Liturgy of the Hours</h1>
            <p className="font-serif text-lg text-cream/80">
              The prayer of the Church, sanctifying the whole day
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        {/* Liturgical context */}
        {litDay && (
          <div className="mb-8 rounded-xl border border-border bg-gradient-to-br from-gold/10 to-burgundy/5 p-6 shadow-sm">
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-stone">
              Today&apos;s Liturgy
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold text-burgundy">
              {litDay.englishTitle}
            </h2>
            <p className="font-sans text-sm text-foreground/70">
              {litDay.season} — {litDay.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Hour selector */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <h2 className="mb-3 px-2 font-serif text-sm font-bold uppercase tracking-wider text-stone">
                Canonical Hours
              </h2>
              <nav className="space-y-1">
                {HOURS.map((h, i) => (
                  <button
                    key={h.name}
                    onClick={() => setSelectedHour(i)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      selectedHour === i
                        ? 'bg-burgundy text-cream'
                        : 'text-foreground/70 hover:bg-muted'
                    }`}
                  >
                    <span className={selectedHour === i ? 'text-gold' : 'text-burgundy'}>
                      {h.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-sans text-sm font-medium">{h.name.split(' ')[0]}</p>
                      <p className="truncate font-sans text-xs opacity-70">{h.time}</p>
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Hour detail */}
          <div className="min-w-0">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
                  {hour.icon}
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-burgundy">{hour.name}</h2>
                  <p className="flex items-center gap-1.5 font-sans text-sm text-stone">
                    <Clock className="h-3 w-3" />
                    {hour.time}
                  </p>
                </div>
              </div>

              <p className="mb-6 font-serif text-base leading-relaxed text-foreground/80">
                {hour.description}
              </p>

              <div className="mb-6 rounded-lg bg-muted/50 p-4">
                <h3 className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                  Psalms
                </h3>
                <p className="font-sans text-sm text-foreground/80">{hour.psalms}</p>
              </div>

              <div className="rounded-lg border-l-4 border-gold bg-gold/5 p-4">
                <h3 className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                  Opening Prayer
                </h3>
                <p className="font-serif text-base italic leading-relaxed text-foreground/80">
                  {hour.prayer}
                </p>
              </div>
            </div>

            {/* Prayer requests */}
            <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="mb-4 font-serif text-xl font-bold text-burgundy">Prayer Intentions</h2>
              {submitted ? (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <CheckCircle className="mb-3 h-10 w-10 text-sage" />
                  <p className="font-sans text-sm text-foreground/80">
                    Thank you. Your intention has been submitted and will be reviewed by our staff before being shared with the community.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-lg bg-burgundy px-4 py-2 font-sans text-xs font-medium text-cream"
                  >
                    Submit another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mb-6 space-y-3">
                  <input
                    type="text"
                    placeholder="Your name (optional)"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Your prayer intention..."
                    value={form.intention}
                    onChange={(e) => setForm({ ...form, intention: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                  />
                  <label className="flex items-center gap-2 font-sans text-sm text-foreground/70">
                    <input
                      type="checkbox"
                      checked={form.isPublic}
                      onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
                      className="rounded border-input"
                    />
                    Share publicly on our website
                  </label>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-burgundy px-4 py-2 font-sans text-sm font-medium text-cream transition-colors hover:bg-burgundy-deep disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Prayer Request
                  </button>
                </form>
              )}

              {prayers.length > 0 && !submitted && (
                <div>
                  <h3 className="mb-3 font-sans text-xs font-semibold uppercase tracking-wider text-stone">
                    Community Intentions
                  </h3>
                  <ul className="space-y-2">
                    {prayers.map((p) => (
                      <li key={p.id} className="rounded-lg bg-muted/50 p-3">
                        <p className="font-serif text-sm italic text-foreground/80">
                          &ldquo;{p.intention}&rdquo;
                        </p>
                        {p.name && (
                          <p className="mt-1 font-sans text-xs text-stone">— {p.name}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
