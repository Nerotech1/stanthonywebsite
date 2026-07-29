'use client';

import { useState } from 'react';
import { Heart, CheckCircle, Lock, Shield } from 'lucide-react';

const PRESET_AMOUNTS = [25, 50, 100, 250, 500];

const FUNDS = [
  { id: 'general', label: 'General Parish Fund', description: 'Supports the day-to-day operations of the parish' },
  { id: 'building', label: 'Building & Maintenance', description: 'Helps maintain and improve our church facilities' },
  { id: 'outreach', label: 'Social Justice & Outreach', description: 'Serves those in need in our community' },
  { id: 'education', label: 'Religious Education', description: 'Supports faith formation for children and adults' },
  { id: 'music', label: 'Music Ministry', description: 'Supports our parish music program' },
];

export default function GivingPage() {
  const [amount, setAmount] = useState<number | ''>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [fund, setFund] = useState('general');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [showCheckout, setShowCheckout] = useState(false);

  const finalAmount = customAmount ? parseFloat(customAmount) : amount;

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Heart className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Online Giving</h1>
            <p className="font-serif text-lg text-cream/80">
              &ldquo;Each of you must give as you have made up your mind, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
              <br /><span className="text-sm text-cream/60">— 2 Corinthians 9:7</span>
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="mx-auto max-w-2xl">
          {!showCheckout ? (
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h2 className="mb-6 font-serif text-2xl font-bold text-burgundy">Make a Gift</h2>

              {/* Frequency */}
              <div className="mb-6">
                <label className="mb-2 block font-sans text-sm font-medium text-foreground">
                  Gift Frequency
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['one-time', 'monthly'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFrequency(f)}
                      className={`rounded-lg border px-4 py-2.5 font-sans text-sm font-medium transition-colors ${
                        frequency === f
                          ? 'border-burgundy bg-burgundy text-cream'
                          : 'border-border bg-background text-foreground/70 hover:bg-muted'
                      }`}
                    >
                      {f === 'one-time' ? 'One-Time' : 'Monthly'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div className="mb-6">
                <label className="mb-2 block font-sans text-sm font-medium text-foreground">
                  Amount
                </label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {PRESET_AMOUNTS.map((a) => (
                    <button
                      key={a}
                      onClick={() => {
                        setAmount(a);
                        setCustomAmount('');
                      }}
                      className={`rounded-lg border px-3 py-2.5 font-sans text-sm font-medium transition-colors ${
                        amount === a && !customAmount
                          ? 'border-burgundy bg-burgundy text-cream'
                          : 'border-border bg-background text-foreground/70 hover:bg-muted'
                      }`}
                    >
                      ${a}
                    </button>
                  ))}
                </div>
                <div className="mt-2">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-sans text-sm text-stone">$</span>
                    <input
                      type="number"
                      placeholder="Other amount"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background py-2.5 pl-7 pr-3 font-sans text-sm focus:border-burgundy focus:outline-none focus:ring-1 focus:ring-burgundy"
                    />
                  </div>
                </div>
              </div>

              {/* Fund */}
              <div className="mb-6">
                <label className="mb-2 block font-sans text-sm font-medium text-foreground">
                  Designate Your Gift
                </label>
                <div className="space-y-2">
                  {FUNDS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFund(f.id)}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors ${
                        fund === f.id
                          ? 'border-burgundy bg-burgundy/5'
                          : 'border-border bg-background hover:bg-muted'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                          fund === f.id ? 'border-burgundy bg-burgundy' : 'border-stone'
                        }`}
                      >
                        {fund === f.id && <CheckCircle className="h-3 w-3 text-cream" />}
                      </div>
                      <div>
                        <p className="font-sans text-sm font-medium text-foreground">{f.label}</p>
                        <p className="font-sans text-xs text-foreground/60">{f.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setShowCheckout(true)}
                disabled={!finalAmount || finalAmount < 1}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-burgundy px-6 py-3.5 font-sans text-sm font-semibold text-cream shadow-md transition-all hover:bg-burgundy-deep disabled:opacity-50"
              >
                <Heart className="h-4 w-4" />
                {frequency === 'monthly' ? 'Set Up Monthly Gift' : 'Give'}
                {finalAmount && finalAmount >= 1 ? ` $${finalAmount}` : ''}
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <Lock className="h-8 w-8" />
                </div>
                <h2 className="mb-2 font-serif text-2xl font-bold text-burgundy">Secure Checkout</h2>
                <p className="font-sans text-sm text-foreground/70">
                  Your gift of <span className="font-bold text-foreground">${finalAmount}</span>
                  {frequency === 'monthly' ? ' per month' : ''} to{' '}
                  <span className="font-medium text-foreground">
                    {FUNDS.find((f) => f.id === fund)?.label}
                  </span>
                </p>
              </div>

              {/* Stripe placeholder */}
              <div className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 text-center">
                <Shield className="mx-auto mb-3 h-8 w-8 text-stone/50" />
                <p className="mb-2 font-sans text-sm font-medium text-foreground">
                  Secure Payment Processing
                </p>
                <p className="mb-4 font-sans text-xs text-foreground/60">
                  Your payment will be processed securely through Stripe. We do not store your
                  credit card information.
                </p>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Card number"
                    disabled
                    className="w-full rounded-lg border border-input bg-muted px-3 py-2.5 font-sans text-sm text-stone"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="MM / YY"
                      disabled
                      className="rounded-lg border border-input bg-muted px-3 py-2.5 font-sans text-sm text-stone"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      disabled
                      className="rounded-lg border border-input bg-muted px-3 py-2.5 font-sans text-sm text-stone"
                    />
                  </div>
                  <button
                    disabled
                    className="w-full rounded-lg bg-stone/30 px-6 py-3 font-sans text-sm font-semibold text-cream/60"
                  >
                    Complete Gift — ${finalAmount}
                  </button>
                </div>
                <p className="mt-4 font-sans text-xs text-stone">
                  Online giving is being set up. To give now, please call the parish office at
                  (217) 555-0142 or use the envelopes available at Sunday Mass.
                </p>
              </div>

              <button
                onClick={() => setShowCheckout(false)}
                className="mt-4 w-full rounded-lg border border-border bg-background px-4 py-2.5 font-sans text-sm text-foreground/70 transition-colors hover:bg-muted"
              >
                Back
              </button>
            </div>
          )}

          {/* Other ways to give */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <h3 className="mb-2 font-serif text-base font-bold text-burgundy">By Mail</h3>
              <p className="font-sans text-sm text-foreground/70">
                Send checks to:<br />
                St. Anthony Catholic Church<br />
                AIT Road, Alagbado<br />
                Lagos, Nigeria
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <h3 className="mb-2 font-serif text-base font-bold text-burgundy">At Mass</h3>
              <p className="font-sans text-sm text-foreground/70">
                Use the weekly envelopes available in the pews or at the parish office.
                Your gift is a visible sign of your gratitude to God.
              </p>
            </div>
          </div>

          {/* Tax note */}
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="font-sans text-xs text-foreground/60">
              St. Anthony Catholic Church is a registered organization. All donations
              are tax-deductible to the extent allowed by law. You will receive a statement of your
              contributions at the end of each calendar year.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
