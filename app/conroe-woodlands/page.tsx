import { Metadata } from "next";
import Script from "next/script";
import { NorthHero, NorthOfferBand, NorthWhyUs, NorthQuoteCard, NorthReviews, NorthAreaLinks, NorthFaqs } from "@/components/NorthPage";
import { northAreas, northSharedFaqs, NORTH_LIVE, NORTH_HUB, NORTH_PHONE, northSocialPreview } from "@/lib/northData";
import { businessInfo } from "@/lib/data";

const HUB_TITLE = "New Trane AC & Heating Systems — Conroe & The Woodlands | Mabry's AC";
const HUB_DESCRIPTION =
  "Low-cost, great-value Trane and RunTru by Trane AC and heating installations in Conroe, The Woodlands, Spring, Montgomery, Magnolia, Willis and the Lake Conroe area. Free phone quotes. We'll beat any comparable Trane quote.";

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  alternates: { canonical: NORTH_HUB.path },
  robots: NORTH_LIVE ? undefined : { index: false, follow: false },
  ...northSocialPreview(HUB_TITLE, HUB_DESCRIPTION, NORTH_HUB.path),
};

const hubFaqs = [
  {
    question: "What areas north of Houston do you serve?",
    answer: `We install new Trane systems in ${northAreas.map((a) => a.label).join(", ")}.`,
  },
  {
    question: "How do I get a price on a new system?",
    answer: `Call or text ${NORTH_PHONE.display}, or email us. Tell us your home's square footage and what you have now, and we'll quote you right over the phone, usually the same day.`,
  },
  ...northSharedFaqs,
];

export default function NorthHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "New Trane AC & Heating Systems in Conroe & The Woodlands",
    url: `https://mabryac.com${NORTH_HUB.path}`,
    about: { "@type": "HVACBusiness", "@id": "https://mabryac.com/#business" },
    mainEntity: {
      "@type": "Service",
      name: "Trane AC & Heating System Installation — Conroe & The Woodlands",
      serviceType: "HVAC system replacement and installation",
      brand: [{ "@type": "Brand", name: "Trane" }, { "@type": "Brand", name: "RunTru by Trane" }],
      provider: { "@type": "HVACBusiness", "@id": "https://mabryac.com/#business", name: businessInfo.name, telephone: NORTH_PHONE.display },
      areaServed: northAreas.map((a) => ({ "@type": "Place", name: `${a.label}, TX` })),
    },
  };

  return (
    <>
      <Script id="north-hub-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <NorthHero
        eyebrow="Conroe · The Woodlands · Lake Conroe Area"
        headline="New Trane AC & Heating Systems in Conroe & The Woodlands"
        intro="Get a new Trane system from an established, 40-year Texas company at a low-cost, great-value price. Locally owned, serving Conroe & The Woodlands. Just give us a call and we'll quote you right over the phone."
      />
      <NorthOfferBand />
      <NorthWhyUs place="Conroe & Woodlands" />
      <NorthReviews />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-primary mb-4">A Smarter Way to Buy a New Trane System</h2>
              <div className="prose prose-lg max-w-none">
                <p>
                  Buying a new air conditioner or heater shouldn&apos;t mean a high-pressure sales pitch or a price you have to
                  guess at. At Mabry&apos;s, we keep it simple: tell us about your home, and we&apos;ll give you honest, upfront pricing on
                  a new Trane system right over the phone.
                </p>
                <p>
                  We&apos;ve been installing heating and air conditioning systems since 1986. That experience lets us offer Trane
                  equipment, one of the most trusted names in home comfort, at a low-cost, great-value price. For homeowners who
                  want to spend less, we also install RunTru by Trane, Trane&apos;s own budget-friendly line.
                </p>
                <p>
                  Montgomery County and north Harris County are among the fastest-growing parts of the Houston area, and many
                  homes here are reaching the age when the original system needs replacing. Whether you&apos;re in a lake house on
                  Lake Conroe, a two-story home in The Woodlands, or a country home in Magnolia, we&apos;ll help you choose the right
                  system at the right price.
                </p>
              </div>
              <NorthAreaLinks title="Choose Your Area" />
              <NorthFaqs faqs={hubFaqs} schemaId="north-hub-faq" />
            </div>
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <NorthQuoteCard place="Conroe & The Woodlands" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
