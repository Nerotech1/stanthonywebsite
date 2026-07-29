import { Shield } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-burgundy py-16 text-cream md:py-24">
        <div className="container-parish relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Shield className="mx-auto mb-4 h-12 w-12 text-gold" strokeWidth={1.5} />
            <h1 className="mb-3 font-serif text-4xl font-bold md:text-5xl">Privacy Policy</h1>
            <p className="font-serif text-lg text-cream/80">
              How we collect, use, and protect your information
            </p>
          </div>
        </div>
      </section>

      <div className="container-parish py-12 md:py-16">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
            <div className="prose-parish space-y-6">
              <section>
                <h2 className="mb-3 font-serif text-xl font-bold text-burgundy">
                  Information We Collect
                </h2>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  St. Anthony Catholic Church collects information you voluntarily provide through
                  our website, including:
                </p>
                <ul className="ml-4 mt-2 list-disc space-y-1 font-sans text-sm text-foreground/80">
                  <li>Contact form submissions (name, email, phone, message)</li>
                  <li>Prayer request submissions</li>
                  <li>Online giving transactions (processed securely via Stripe)</li>
                  <li>Parish registration information</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 font-serif text-xl font-bold text-burgundy">
                  How We Use Your Information
                </h2>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  We use the information you provide to respond to your inquiries, pray for your
                  intentions, process donations, and communicate parish news. We do not sell, rent,
                  or share your personal information with third parties for marketing purposes.
                </p>
              </section>

              <section>
                <h2 className="mb-3 font-serif text-xl font-bold text-burgundy">
                  Photos and Media
                </h2>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  In accordance with Catholic communications guidelines, we obtain explicit written
                  consent before posting photographs of identifiable minors or adults on our
                  website or social media. For parish events, clear disclosure signs are posted
                  indicating that photos may be taken. If you appear in a photo on our site and
                  would like it removed, please contact the parish office.
                </p>
              </section>

              <section>
                <h2 className="mb-3 font-serif text-xl font-bold text-burgundy">
                  Copyright
                </h2>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  All content on this website — including photographs, music, liturgical texts, and
                  written content — is the private property of St. Anthony Catholic Church or is
                  used with express permission or under fair use for educational and liturgical
                  purposes. Liturgical texts are used in accordance with applicable copyright
                  licenses. No content may be reproduced without permission.
                </p>
              </section>

              <section>
                <h2 className="mb-3 font-serif text-xl font-bold text-burgundy">
                  Online Giving
                </h2>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  Online donations are processed securely through Stripe, a PCI-compliant payment
                  processor. St. Anthony does not store your credit card information. All
                  transactions are encrypted and processed in accordance with applicable fundraising
                  regulations.
                </p>
              </section>

              <section>
                <h2 className="mb-3 font-serif text-xl font-bold text-burgundy">
                  Content Control
                </h2>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  All content published on this website is reviewed and approved by the authorized
                  parish administrator. Only designated staff members have access to the content
                  management system.
                </p>
              </section>

              <section>
                <h2 className="mb-3 font-serif text-xl font-bold text-burgundy">
                  Contact
                </h2>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  If you have questions about this privacy policy or wish to request removal of
                  personal information, please contact the parish office at (+234) 800-000-0000 or
                  info@stanthonyait.org.
                </p>
              </section>

              <p className="pt-4 font-sans text-xs text-stone">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
