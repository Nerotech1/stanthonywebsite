'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase/client';

const navItems = [
  { href: '/', label: 'Home' },
  {
    href: '/about',
    label: 'About Us',
    children: [
      { href: '/about', label: 'Our Parish' },
      { href: '/about#patron-saint', label: 'Patron Saint' },
      { href: '/about#history', label: 'Parish History' },
      { href: '/about#mission', label: 'Mission Statement' },
    ],
  },
  {
    href: '/sacraments',
    label: 'Sacraments',
    children: [
      { href: '/sacraments', label: 'Mass & Confession Times' },
      { href: '/sacramental-info', label: 'Sacramental Preparation' },
      { href: '/sacraments#holy-days', label: 'Holy Days' },
      { href: '/sacraments#adoration', label: 'Adoration' },
    ],
  },
  {
    href: '/faith-formation',
    label: 'Faith Formation',
    children: [
      { href: '/faith-formation', label: 'Religious Education' },
      { href: '/liturgical-calendar', label: 'Liturgical Calendar' },
      { href: '/readings', label: 'Daily Readings' },
      { href: '/homilies', label: 'Homily Archive' },
      { href: '/prayer', label: 'Liturgy of the Hours' },
      { href: '/saint-of-the-day', label: 'Saint of the Day' },
    ],
  },
  {
    href: '/ministries',
    label: 'Ministries',
    children: [
      { href: '/ministries', label: 'All Ministries' },
      { href: '/ministries#liturgy', label: 'Liturgy & Worship' },
      { href: '/ministries#formation', label: 'Faith Formation' },
      { href: '/ministries#outreach', label: 'Social Justice' },
      { href: '/ministries#community', label: 'Community' },
    ],
  },
  { href: '/events', label: 'Events' },
  { href: '/news', label: 'News' },
  { href: '/giving', label: 'Giving' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'bg-cream/95 shadow-md backdrop-blur-sm'
          : 'bg-cream/80 backdrop-blur'
      )}
    >
      {/* Top bar */}
      <div className="hidden border-b border-border/60 bg-burgundy text-cream md:block">
        <div className="container-parish flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="font-sans">AIT Road, Alagbado, Lagos, Nigeria</span>
            <span className="opacity-50">|</span>
            <span className="font-sans">(+234) 800-000-0000</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/bulletins" className="font-sans transition-colors hover:text-gold">
              Bulletins
            </Link>
            <Link href="/giving" className="font-sans transition-colors hover:text-gold">
              Online Giving
            </Link>
            <Link href="/admin" className="font-sans transition-colors hover:text-gold">
              Staff Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-parish">
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt="St. Anthony Catholic Church logo" className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-burgundy font-serif text-sm font-bold text-cream md:h-12 md:w-12">SA</div>
            )}
            <div>
              <span className="block font-serif text-base font-bold leading-tight text-burgundy md:text-lg">
                St. Anthony Catholic Church
              </span>
              <span className="block font-sans text-[10px] uppercase tracking-wider text-stone md:text-xs">
                AIT Alagbado
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setDropdownOpen(item.href)}
                onMouseLeave={() => setDropdownOpen(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-0.5 rounded-md px-3 py-2 font-sans text-sm font-medium transition-colors',
                    isActive(item.href)
                      ? 'text-burgundy'
                      : 'text-foreground/70 hover:text-burgundy'
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="ml-0.5 h-3 w-3" />}
                </Link>
                {item.children && dropdownOpen === item.href && (
                  <div className="absolute left-0 top-full z-50 min-w-[200px] rounded-lg border border-border bg-card p-2 shadow-lg animate-fade-in">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-md px-3 py-2 font-sans text-sm text-foreground/70 transition-colors hover:bg-muted hover:text-burgundy"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-burgundy lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-border bg-cream lg:hidden">
          <nav className="container-parish max-h-[calc(100vh-5rem)] overflow-y-auto py-4">
            {navItems.map((item) => (
              <div key={item.href} className="mb-1">
                <Link
                  href={item.href}
                  className={cn(
                    'block rounded-md px-3 py-2.5 font-sans text-base font-medium transition-colors',
                    isActive(item.href)
                      ? 'bg-burgundy/10 text-burgundy'
                      : 'text-foreground/80 hover:bg-muted'
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-3 border-l border-border pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-md px-3 py-2 font-sans text-sm text-foreground/60 hover:text-burgundy"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 flex gap-2 border-t border-border pt-4">
              <Link
                href="/bulletins"
                className="flex-1 rounded-md bg-burgundy px-3 py-2 text-center font-sans text-sm text-cream"
              >
                Bulletins
              </Link>
              <Link
                href="/giving"
                className="flex-1 rounded-md bg-gold px-3 py-2 text-center font-sans text-sm text-foreground"
              >
                Give
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
