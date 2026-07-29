'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, Church } from 'lucide-react';
import { supabase, StaffMember } from '@/lib/supabase/client';

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('staff')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        if (data) setStaff(data);
        setLoading(false);
      });
  }, []);

  const clergy = staff.filter((s) => s.is_clergy);
  const layStaff = staff.filter((s) => !s.is_clergy);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Church className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Staff Directory</h1>
            <p className="font-serif text-lg text-cream/80">
              The dedicated people who serve our parish community
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-72 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : (
          <>
            {/* Clergy */}
            {clergy.length > 0 && (
              <section className="mb-12">
                <h2 className="mb-6 font-serif text-2xl font-bold text-burgundy">Clergy</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {clergy.map((member) => (
                    <StaffCard key={member.id} member={member} />
                  ))}
                </div>
              </section>
            )}

            {/* Lay Staff */}
            {layStaff.length > 0 && (
              <section>
                <h2 className="mb-6 font-serif text-2xl font-bold text-burgundy">Parish Staff</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {layStaff.map((member) => (
                    <StaffCard key={member.id} member={member} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function StaffCard({ member }: { member: StaffMember }) {
  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {member.photo_url ? (
          <img
            src={member.photo_url}
            alt={member.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Church className="h-12 w-12 text-stone/40" />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-foreground">{member.name}</h3>
        <p className="mb-3 font-sans text-sm font-medium text-burgundy">
          {member.title || member.role}
        </p>
        {member.bio && (
          <p className="mb-4 line-clamp-3 font-sans text-sm text-foreground/70">{member.bio}</p>
        )}
        <div className="space-y-1.5">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="flex items-center gap-2 font-sans text-xs text-foreground/70 transition-colors hover:text-burgundy"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{member.email}</span>
            </a>
          )}
          {member.phone && (
            <a
              href={`tel:${member.phone}`}
              className="flex items-center gap-2 font-sans text-xs text-foreground/70 transition-colors hover:text-burgundy"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              {member.phone}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
