import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { Phone, MessageSquare, Mail, BadgeCheck, Award, Shield, DollarSign, CreditCard, Flame, MapPin, CheckCircle } from "lucide-react";
import { FAQSection } from "@/components/FAQSection";
import { SEASONAL_PROMO } from "@/components/PricingBand";
import { NORTH_PHONE, NORTH_EMAIL, NORTH_HUB, BEAT_QUOTE, northAreas, type NorthFaq } from "@/lib/northData";
import { businessInfo } from "@/lib/data";

/**
 * Shared building blocks for the north (Conroe & The Woodlands) pages.
 * Install-first: every block sells new Trane systems. No service-call language,
 * no "$79 service call" band, no street address.
 */

const HERO_PHOTO = {
  src: "/photos/mabrys-trane-ac-condenser-installation-alvin-tx.jpg",
  // Truthful alt: this photo is from an Alvin job, so it doesn't claim a north city.
  alt: "New Trane air conditioner condenser installed by Mabry's Air Conditioning & Heating",
};

export function NorthHero({ headline, intro, eyebrow }: { headline: string; intro: string; eyebrow: string }) {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-accent font-semibold uppercase tracking-wide text-sm mb-3">
              <MapPin className="w-4 h-4" /> {eyebrow}
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">{headline}</h1>
            <p className="text-2xl font-bold text-accent mb-4">Low Cost. Great Value. 40 Years Strong.</p>
            <p className="text-xl text-white/90 max-w-2xl">{intro}</p>
            <div className="mt-6 flex flex-wrap gap-3 items-center">
              <a
                href={`tel:${NORTH_PHONE.tel}`}
                className="bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5" /> Call {NORTH_PHONE.display}
              </a>
              <span className="text-white/85 font-medium">Free, fast quotes right over the phone</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://www.bbb.org/us/tx/alvin/profile/air-conditioning-contractor/mabrys-air-conditioning-heating-inc-0915-50000805#sealclick"
                target="_blank"
                rel="nofollow"
                aria-label="Mabry's Air Conditioning & Heating BBB Business Review"
              >
                <img
                  src="https://seal-houston.bbb.org/seals/blue-seal-200-42-bbb-50000805.png"
                  alt="BBB Accredited Business, A+ Rated"
                  width={200}
                  height={42}
                  style={{ border: 0 }}
                  className="rounded"
                />
              </a>
              <span className="inline-flex items-center gap-1.5 bg-accent/25 border border-accent/50 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                <Award className="w-3.5 h-3.5 shrink-0" /> Trane &amp; RunTru by Trane Systems
              </span>
              <span className="inline-flex items-center gap-1.5 bg-accent/25 border border-accent/50 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                <BadgeCheck className="w-3.5 h-3.5 shrink-0" /> Locally Owned · Since 1986
              </span>
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-white/10">
            <Image src={HERO_PHOTO.src} alt={HERO_PHOTO.alt} fill className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 50vw" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

/** The beat-any-quote promise + Winter Special ribbon. */
export function NorthOfferBand() {
  return (
    <section className="bg-white pt-10 pb-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div id="quote-promise" className="rounded-2xl bg-primary/5 border-2 border-accent px-6 py-6 text-center">
          <p className="text-2xl sm:text-3xl font-black text-primary">{BEAT_QUOTE.headline}</p>
          <p className="mt-2 text-lg text-muted-foreground">
            {BEAT_QUOTE.sub}{" "}
            <a href={`tel:${NORTH_PHONE.tel}`} className="font-bold text-accent whitespace-nowrap hover:underline">
              {NORTH_PHONE.display}
            </a>
          </p>
          <p className="mt-3 text-xs text-muted-foreground max-w-3xl mx-auto">{BEAT_QUOTE.finePrint}</p>
        </div>
        {SEASONAL_PROMO.active && (
          <Link
            href={SEASONAL_PROMO.href}
            className="block rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-center transition-all hover:border-accent hover:shadow-md group"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white shrink-0">
                <Flame className="w-3.5 h-3.5 shrink-0" /> {SEASONAL_PROMO.label}
              </span>
              <span className="text-lg sm:text-xl font-black text-primary">{SEASONAL_PROMO.offer} —</span>
              <span className="text-2xl sm:text-3xl font-black text-accent leading-none">{SEASONAL_PROMO.price}</span>
            </div>
            <div className="mt-1.5 text-sm text-muted-foreground">
              {SEASONAL_PROMO.brand} · {SEASONAL_PROMO.tagline} · {SEASONAL_PROMO.validThrough} ·{" "}
              <span className="text-accent font-semibold group-hover:underline">See details →</span>
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}

const WHY = [
  { icon: DollarSign, title: "Low Cost, Great Value", desc: "New Trane systems priced to save you money, with honest upfront pricing and no surprises." },
  { icon: Award, title: "Trane & RunTru by Trane", desc: "Premium Trane systems, plus RunTru by Trane, the Trane-built budget line." },
  { icon: Shield, title: "40 Years in Business", desc: `Installing systems since 1986. Licensed Texas contractor ${businessInfo.license}, BBB A+.` },
  { icon: CreditCard, title: "Financing Available", desc: "Get a new system now and pay over time, with approved credit." },
];

export function NorthWhyUs({ place }: { place: string }) {
  return (
    <section className="bg-white py-10 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-6 text-center">Why {place} Homeowners Buy Trane from Mabry&apos;s</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-primary">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** How buying works + the call/text/email quote card. */
export function NorthQuoteCard({ place }: { place: string }) {
  const subject = encodeURIComponent(`New system quote — ${place}`);
  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
      <h3 className="text-2xl font-bold text-primary mb-1">Get Your Free Quote</h3>
      <p className="text-muted-foreground mb-5">Free, fast quotes right over the phone, by text or by email.</p>
      <div className="space-y-3">
        <a href={`tel:${NORTH_PHONE.tel}`} className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <Phone className="w-5 h-5" /> Call {NORTH_PHONE.display}
        </a>
        <a href={`sms:${NORTH_PHONE.tel}`} className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <MessageSquare className="w-5 h-5" /> Text Us
        </a>
        <a href={`mailto:${NORTH_EMAIL}?subject=${subject}`} className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <Mail className="w-5 h-5" /> Email {NORTH_EMAIL}
        </a>
      </div>
      <div className="mt-6 border-t pt-5">
        <p className="font-semibold text-primary mb-2">To quote you fast, tell us:</p>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {["Your home's square footage", "What you have now (AC, furnace, heat pump) and about how old it is", "Where the equipment sits (attic, closet, garage)", "Any quote you already have, so we can beat it"].map((t) => (
            <li key={t} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />{t}</li>
          ))}
        </ul>
        <Link href="/financing" className="mt-4 inline-block text-accent font-semibold hover:underline">See financing options →</Link>
      </div>
    </div>
  );
}

export function NorthReviews() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
        <div className="elfsight-app-35a13954-516a-4f3e-aead-43fd4158b663" data-elfsight-app-lazy></div>
      </div>
    </section>
  );
}

export function NorthAreaLinks({ currentSlug, title = "Areas We Serve North of Houston" }: { currentSlug?: string; title?: string }) {
  return (
    <div className="mt-12 bg-gray-50 rounded-2xl p-8">
      <h3 className="text-2xl font-bold text-primary mb-4">{title}</h3>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {northAreas.filter((a) => a.slug !== currentSlug).map((a) => (
          <Link key={a.slug} href={`${NORTH_HUB.path}/${a.slug}`} className="flex items-center gap-2 bg-white p-3 rounded-xl border hover:border-accent hover:shadow-md transition-all font-semibold text-primary hover:text-accent">
            <MapPin className="w-4 h-4 text-accent shrink-0" /> New Trane Systems in {a.label}
          </Link>
        ))}
      </div>
      {currentSlug && (
        <Link href={NORTH_HUB.path} className="mt-4 inline-block text-accent font-semibold hover:underline">← All of Conroe &amp; The Woodlands</Link>
      )}
    </div>
  );
}

export function NorthFaqs({ faqs, schemaId }: { faqs: NorthFaq[]; schemaId: string }) {
  return <FAQSection faqs={faqs} schemaId={schemaId} />;
}
