import { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { CheckCircle, MapPin } from "lucide-react";
import { NorthHero, NorthOfferBand, NorthWhyUs, NorthQuoteCard, NorthReviews, NorthAreaLinks, NorthFaqs } from "@/components/NorthPage";
import { northAreas, getNorthArea, northSharedFaqs, NORTH_LIVE, NORTH_HUB, NORTH_PHONE, northSocialPreview } from "@/lib/northData";
import { businessInfo } from "@/lib/data";

export async function generateStaticParams() {
  return northAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const area = getNorthArea(slug);
  if (!area) return { title: "Area Not Found" };
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: `${NORTH_HUB.path}/${slug}` },
    robots: NORTH_LIVE ? undefined : { index: false, follow: false },
    ...northSocialPreview(area.metaTitle, area.metaDescription, `${NORTH_HUB.path}/${slug}`),
  };
}

export default async function NorthAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getNorthArea(slug);
  if (!area) notFound();

  const url = `https://mabryac.com${NORTH_HUB.path}/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: area.headline,
    description: area.metaDescription,
    url,
    about: { "@type": "HVACBusiness", "@id": "https://mabryac.com/#business" },
    mainEntity: {
      "@type": "Service",
      name: `Trane AC & Heating System Installation in ${area.label}, TX`,
      serviceType: "HVAC system replacement and installation",
      brand: [{ "@type": "Brand", name: "Trane" }, { "@type": "Brand", name: "RunTru by Trane" }],
      provider: { "@type": "HVACBusiness", "@id": "https://mabryac.com/#business", name: businessInfo.name, telephone: NORTH_PHONE.display },
      areaServed: { "@type": "Place", name: `${area.label}, TX`, address: { "@type": "PostalAddress", addressRegion: "TX", postalCode: area.zips.join(", ") } },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://mabryac.com/" },
        { "@type": "ListItem", position: 2, name: NORTH_HUB.name, item: `https://mabryac.com${NORTH_HUB.path}` },
        { "@type": "ListItem", position: 3, name: area.label, item: url },
      ],
    },
  };

  return (
    <>
      <Script id={`north-schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <NorthHero eyebrow={`${area.label}, TX · ${area.county}`} headline={area.headline} intro={area.intro} />
      <NorthOfferBand />
      <NorthWhyUs place={area.label} />
      <NorthReviews />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-primary mb-4">{area.localHeading}</h2>
              <div className="prose prose-lg max-w-none">
                {area.localParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-primary mb-3">How Buying a New System Works</h3>
                  <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                    <li>Call, text or email us about your home.</li>
                    <li>We quote Trane and RunTru by Trane options right over the phone.</li>
                    <li>Pick the system and schedule your install.</li>
                    <li>Our licensed crew installs it and walks you through it.</li>
                  </ol>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-primary mb-3">Communities We Cover</h3>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {area.neighborhoods.map((n) => (
                      <li key={n} className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent shrink-0" />{n}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-muted-foreground">ZIP codes: {area.zips.join(", ")}</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
                <h3 className="font-bold text-primary text-xl mb-2">Ready for a New System in {area.label}?</h3>
                <p className="text-muted-foreground mb-4 flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  Just give us a call and we&apos;ll quote you right over the phone. Locally owned, serving Conroe &amp; The Woodlands.
                </p>
                <a href={`tel:${NORTH_PHONE.tel}`} className="inline-flex items-center gap-2 bg-accent text-white font-bold py-3 px-6 rounded-lg hover:bg-accent/90 transition-colors">
                  Call {NORTH_PHONE.display}
                </a>
              </div>

              <NorthFaqs faqs={[...area.faqs, ...northSharedFaqs]} schemaId={`north-faq-${slug}`} />
              <NorthAreaLinks currentSlug={slug} />
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <NorthQuoteCard place={area.label} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
