'use client';

import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { supabase, ParishSettings } from '@/lib/supabase/client';

export default function ContactPage() {
  const [settings, setSettings] = useState<ParishSettings | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.from('parish_settings').select('*').maybeSingle().then(({ data }) => {
      if (data) setSettings(data as ParishSettings);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { error } = await supabase.from('contact_submissions').insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      subject: form.subject || null,
      message: form.message,
    });

    if (error) {
      setError('Something went wrong. Please try again or call us directly.');
    } else {
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }
    setSubmitting(false);
  };

  const mapUrl = settings
    ? `https://www.google.com/maps?q=${settings.map_lat},${settings.map_lng}&z=16&output=embed`
    : 'https://www.google.com/maps?q=39.7817,-89.6501&z=16&output=embed';

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Mail className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Contact Us</h1>
            <p className="font-serif text-lg text-cream/80">
              We&apos;d love to hear from you
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact info */}
          <div>
            <h2 className="mb-6 font-serif text-2xl font-bold text-burgundy">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <h3 className="font-sans text-sm font-bold text-foreground">Address</h3>
                  <p className="font-sans text-sm text-foreground/70">{settings?.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <h3 className="font-sans text-sm font-bold text-foreground">Phone</h3>
                  <a
                    href={`tel:${settings?.phone}`}
                    className="font-sans text-sm text-foreground/70 hover:text-burgundy"
                  >
                    {settings?.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <h3 className="font-sans text-sm font-bold text-foreground">Email</h3>
                  <a
                    href={`mailto:${settings?.email}`}
                    className="font-sans text-sm text-foreground/70 hover:text-burgundy"
                  >
                    {settings?.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <h3 className="font-sans text-sm font-bold text-foreground">Office Hours</h3>
                  <p className="font-sans text-sm text-foreground/70">
                    Monday - Friday: 9:00 AM - 4:00 PM<br />
                    Saturday: 9:00 AM - 12:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-gold/10 p-4">
              <p className="font-sans text-sm text-foreground/80">
                <span className="font-medium text-burgundy">Response time:</span>{' '}
                {settings?.response_time || 'We respond to messages within 2 business days.'}
              </p>
            </div>

            {/* Map */}
            <div className="mt-6 overflow-hidden rounded-xl border border-border shadow-sm">
              <iframe
                src={mapUrl}
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                title="Parish location map"
              />
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="mb-6 font-serif text-2xl font-bold text-burgundy">Send a Message</h2>
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-12 text-center shadow-sm">
                <CheckCircle className="mb-4 h-12 w-12 text-sage" />
                <h3 className="mb-2 font-serif text-xl font-bold text-foreground">
                  Thank You!
                </h3>
                <p className="mb-6 font-sans text-sm text-foreground/70">
                  Your message has been sent. {settings?.response_time}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="rounded-lg bg-burgundy px-6 py-2.5 font-sans text-sm font-medium text-cream transition-colors hover:bg-burgundy-deep"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <div>
                  <label className="mb-1 block font-sans text-sm font-medium text-foreground">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-sans text-sm font-medium text-foreground">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-sans text-sm font-medium text-foreground">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-sans text-sm font-medium text-foreground">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-sans text-sm font-medium text-foreground">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                  />
                </div>
                {error && (
                  <p className="rounded-lg bg-destructive/10 p-3 font-sans text-sm text-destructive">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-burgundy px-6 py-3 font-sans text-sm font-semibold text-cream transition-colors hover:bg-burgundy-deep disabled:opacity-50"
                >
                  {submitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
