'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

export function SiteFooter() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('site_images')
      .select('image_url')
      .eq('slot', 'logo')
      .maybeSingle()
      .then(({ data }) => {
        if (data && (data as { image_url: string | null }).image_url) {
          setLogoUrl((data as { image_url: string }).image_url);
        }
      });
  }, []);

  return (
    <footer className="mt-16 border-t-2 border-burgundy/20 bg-burgundy text-cream">
      <div className="container-parish py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Parish info */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              {logoUrl ? (
                <img src={logoUrl} alt="St. Anthony Catholic Church logo" className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-serif text-sm font-bold text-burgundy">SA</div>
              )}
              <div>
                <span className="block font-serif text-lg font-bold">St. Anthony</span>
                <span className="block font-sans text-xs uppercase tracking-wider text-cream/70">
                  Catholic Church, AIT Alagbado
                </span>
              </div>
            </div>
            <p className="font-sans text-sm text-cream/80">
              A welcoming community of faith, worship, and service.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-bold uppercase tracking-wider text-gold">
              Quick Links
            </h3>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <Link href="/sacraments" className="text-cream/80 transition-colors hover:text-gold">
                  Mass Times
                </Link>
              </li>
              <li>
                <Link href="/sacraments#confession" className="text-cream/80 transition-colors hover:text-gold">
                  Confession
                </Link>
              </li>
              <li>
                <Link href="/bulletins" className="text-cream/80 transition-colors hover:text-gold">
                  Weekly Bulletin
                </Link>
              </li>
              <li>
                <Link href="/giving" className="text-cream/80 transition-colors hover:text-gold">
                  Online Giving
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-cream/80 transition-colors hover:text-gold">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link href="/readings" className="text-cream/80 transition-colors hover:text-gold">
                  Daily Readings
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-bold uppercase tracking-wider text-gold">
              Contact
            </h3>
            <ul className="space-y-3 font-sans text-sm text-cream/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>AIT Road, Alagbado<br />Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>(+234) 800-000-0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>info@stanthonyait.org</span>
              </li>
            </ul>
          </div>

          {/* Office hours */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-bold uppercase tracking-wider text-gold">
              Office Hours
            </h3>
            <ul className="space-y-2 font-sans text-sm text-cream/80">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                <span>Mon-Fri: 9:00 AM - 4:00 PM</span>
              </li>
              <li>Sat: 9:00 AM - 12:00 PM</li>
              <li>Sun: Closed</li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                className="rounded-full bg-cream/10 p-2 transition-colors hover:bg-gold hover:text-burgundy"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-cream/10 p-2 transition-colors hover:bg-gold hover:text-burgundy"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-cream/20 pt-6 md:flex-row">
          <p className="font-sans text-xs text-cream/60">
            © {new Date().getFullYear()} St. Anthony Catholic Church, AIT Alagbado. All rights reserved.
          </p>
          <div className="flex gap-4 font-sans text-xs text-cream/60">
            <Link href="/privacy" className="transition-colors hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/admin" className="transition-colors hover:text-gold">
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
