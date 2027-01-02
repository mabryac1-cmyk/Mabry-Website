/**
 * NORTH SECTION (Conroe & The Woodlands) — content + settings.
 *
 * Install-first positioning (Tom, 2027-01-02): low-cost, great-value TRANE system
 * sales & installs from a 40-year company, with RunTru by Trane as the budget line.
 * These pages never say "we don't do service" and never headline service either.
 * No street address anywhere in this section (hidden-address service area).
 *
 * LAUNCH SWITCH: while NORTH_LIVE is false, every north page is noindex and none of
 * them are in the sitemap, so Google ignores them during private review. Flip to
 * true at launch (and the sitemap picks the pages up automatically).
 */
export const NORTH_LIVE = true;

/**
 * Whether site-wide north links (footer column, footer Service Areas link) show.
 * Live site: only after launch (NORTH_LIVE). On Tom's Mac and on private Vercel
 * preview links they always show, so he can review them before launch.
 */
export const SHOW_NORTH_LINKS = NORTH_LIVE || process.env.VERCEL_ENV !== "production";

/** North phone. Swap to the 936 number here when it exists (one-line change). */
export const NORTH_PHONE = { display: "281-482-8400", tel: "2814828400" };
export const NORTH_EMAIL = "office@mabryac.com";

export const NORTH_HUB = {
  path: "/conroe-woodlands",
  name: "Conroe & The Woodlands",
};

/** Beat-any-quote promise. Fine print in Tom's words (2027-01-02): easy on the customer, no paperwork rules. */
// Link preview (Facebook, texts, etc.) for north pages, so a shared link shows that page,
// not the homepage. Pages that set openGraph replace the site-wide one, so every field is set here.
export function northSocialPreview(title: string, description: string, path: string) {
  const image = {
    url: "/photos/mabrys-trane-ac-condenser-installation-alvin-tx.jpg",
    alt: "New Trane air conditioner condenser installed by Mabry's Air Conditioning & Heating",
  };
  return {
    openGraph: {
      type: "website" as const,
      siteName: "Mabry's AC & Heating",
      locale: "en_US",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [image.url] },
  };
}

export const BEAT_QUOTE = {
  headline: "We'll beat any comparable Trane quote.",
  sub: "Already have a quote for a new Trane system? Just give us a call.",
  finePrint:
    "At Mabry's, we're all about open, upfront pricing, and we're easy to do business with. We'll gladly beat any licensed Texas HVAC contractor's quote on a comparable Trane system. Can't be combined with other offers. 100% financing available with approved credit.",
};

export type NorthFaq = { question: string; answer: string };

export type NorthArea = {
  slug: string;
  name: string; // short name used in sentences
  label: string; // display name ("Lake Conroe Area", "Woodforest (Montgomery)")
  county: string;
  zips: string[];
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  localHeading: string;
  localParagraphs: string[];
  neighborhoods: string[];
  faqs: NorthFaq[];
  nearby: string[]; // slugs
};

export const northAreas: NorthArea[] = [
  {
    slug: "conroe",
    name: "Conroe",
    label: "Conroe",
    county: "Montgomery County",
    zips: ["77301", "77302", "77303", "77304", "77306"],
    metaTitle: "New Trane AC & Heating Systems in Conroe, TX | Mabry's AC",
    metaDescription:
      "Low-cost, great-value Trane AC and heating system installations in Conroe, TX. Free, fast quotes by phone, text or email. We'll beat any comparable Trane quote. Since 1986.",
    headline: "New Trane AC & Heating Systems in Conroe",
    intro:
      "Replacing your air conditioner or heater in Conroe? Get a new Trane system installed by an established, 40-year Texas company at a price that makes sense. Give us a call and we'll quote you right over the phone.",
    localHeading: "Buying a New System in Conroe",
    localParagraphs: [
      "Conroe is one of the fastest-growing cities in the Houston area, and that growth shows up in its homes. Older neighborhoods near downtown sit alongside subdivisions built in the last few years, which means we see everything from 25-year-old systems running on borrowed time to builder-grade units that were never sized quite right.",
      "If your system was installed when the house was built in the 1990s or early 2000s, it may still use R-22 refrigerant, which is no longer produced. Repairs on those units get expensive fast, and a new Trane system usually uses far less electricity through a Montgomery County summer.",
      "We make replacement simple: tell us about your home and your current system, and we'll give you honest, upfront pricing on Trane and RunTru by Trane options, with no pressure and no runaround.",
    ],
    neighborhoods: ["Downtown Conroe", "Grand Central Park", "River Plantation", "Wedgewood Falls", "Lake Conroe area", "77304 west side"],
    faqs: [
      {
        question: "How fast can I get a quote for a new system in Conroe?",
        answer:
          "Usually the same day. Call, text or email us with your home's square footage and what you have now, and we'll quote you right over the phone. If we need a closer look, we'll set that up.",
      },
      {
        question: "Do you offer financing on new systems in Conroe?",
        answer:
          "Yes. Financing is available with approved credit, so you can get a new Trane system now and pay over time.",
      },
    ],
    nearby: ["lake-conroe", "willis", "montgomery", "the-woodlands"],
  },
  {
    slug: "lake-conroe",
    name: "the Lake Conroe area",
    label: "Lake Conroe Area",
    county: "Montgomery & San Jacinto Counties",
    zips: ["77304", "77356", "77318", "77316"],
    metaTitle: "New Trane AC & Heating Systems — Lake Conroe Area | Mabry's AC",
    metaDescription:
      "Trane AC and heating system installations for homes around Lake Conroe: Walden, April Sound, Bentwater, Del Lago and more. Low cost, great value, free phone quotes.",
    headline: "New Trane AC & Heating Systems for Lake Conroe Area Homes",
    intro:
      "Lake homes work their air conditioning hard. If your system around Lake Conroe is aging, noisy or struggling with humidity, get a new Trane system installed at a low-cost, great-value price by a company that's been doing this since 1986.",
    localHeading: "What Makes Lake Conroe Homes Different",
    localParagraphs: [
      "Homes along the shoreline deal with more moisture than homes a few miles inland. High humidity makes a house feel warmer than the thermostat says, and an oversized or worn-out system can cool the air without pulling enough moisture out of it. The right-size Trane system, especially a variable-speed model, runs longer and gentler, which does a much better job of keeping humidity down.",
      "Many lake properties are larger homes with two or more systems, and some are weekend or second homes that sit closed up for days at a time. We'll help you choose equipment that protects the house while you're away and doesn't waste electricity while you're there.",
      "Whether you're on the water in Walden or back in the trees off FM 1097, we'll quote a new system right over the phone with honest, upfront pricing.",
    ],
    neighborhoods: ["Walden on Lake Conroe", "April Sound", "Bentwater", "Del Lago", "Point Aquarius", "Seven Coves"],
    faqs: [
      {
        question: "Is Lake Conroe a city?",
        answer:
          "No. Lake Conroe is a large reservoir, and the homes around it fall in Conroe, Montgomery, Willis and nearby communities. We install new systems all around the lake.",
      },
      {
        question: "What's the best system for humidity in a lake house?",
        answer:
          "A correctly sized Trane system with a variable-speed or two-stage compressor usually controls humidity best, because it runs longer at lower speed and removes more moisture. Call us and we'll talk through the options and the cost.",
      },
    ],
    nearby: ["montgomery", "conroe", "willis", "woodforest"],
  },
  {
    slug: "the-woodlands",
    name: "The Woodlands",
    label: "The Woodlands",
    county: "Montgomery & Harris Counties",
    zips: ["77380", "77381", "77382", "77384", "77385", "77389"],
    metaTitle: "New Trane AC & Heating Systems in The Woodlands, TX | Mabry's AC",
    metaDescription:
      "Low-cost, great-value Trane AC and heating installations in The Woodlands, TX, in every village from Grogan's Mill to Creekside Park. Free phone quotes. We'll beat any comparable Trane quote.",
    headline: "New Trane AC & Heating Systems in The Woodlands",
    intro:
      "Ready to replace the AC or heater in your Woodlands home? Get a new Trane system from an established, 40-year company at a low-cost, great-value price. Just give us a call and we'll quote you right over the phone.",
    localHeading: "Replacing a System in The Woodlands",
    localParagraphs: [
      "The Woodlands grew village by village, starting with Grogan's Mill in the 1970s and reaching Creekside Park in the 2000s and 2010s. That means a lot of homes here are on their second or third air conditioner, and a great many are due for one now. Systems installed in the late 1990s and 2000s are reaching the end of their useful life, and many still run on R-22 refrigerant that's no longer made.",
      "Homes here are often two stories with attic equipment and long duct runs under a heavy tree canopy. Getting the size and airflow right matters as much as the brand. We'll recommend the right Trane or RunTru by Trane system for your home, not just the biggest one.",
      "You get honest, upfront pricing and a straight answer on the phone. If you already have a quote from someone else for a comparable Trane system, call us. We'll beat it.",
    ],
    neighborhoods: ["Grogan's Mill", "Panther Creek", "Cochran's Crossing", "Indian Springs", "Alden Bridge", "College Park", "Sterling Ridge", "Creekside Park"],
    faqs: [
      {
        question: "Do you install new systems in every village of The Woodlands?",
        answer:
          "Yes, from Grogan's Mill and Panther Creek to Sterling Ridge and Creekside Park, including homes with Spring mailing addresses in 77389.",
      },
      {
        question: "My Woodlands home has two systems. Can I replace just one?",
        answer:
          "Yes. We can quote one system or both, and we'll tell you honestly whether it makes sense to do them together or one at a time.",
      },
    ],
    nearby: ["shenandoah", "spring", "magnolia", "conroe"],
  },
  {
    slug: "montgomery",
    name: "Montgomery",
    label: "Montgomery",
    county: "Montgomery County",
    zips: ["77316", "77356"],
    metaTitle: "New Trane AC & Heating Systems in Montgomery, TX | Mabry's AC",
    metaDescription:
      "Trane AC and heating system installations in Montgomery, TX, including Woodforest, Bentwater, April Sound and west Lake Conroe. Low cost, great value, free phone quotes.",
    headline: "New Trane AC & Heating Systems in Montgomery",
    intro:
      "Need a new air conditioner or heater in Montgomery? Get a Trane system installed by a company with 40 years behind it, at a low-cost, great-value price. Call us for a free, fast quote right over the phone.",
    localHeading: "New Systems for Montgomery Homes",
    localParagraphs: [
      "Montgomery is a historic small town that has grown into a busy corner of Montgomery County, with master-planned neighborhoods, lakefront communities on the west side of Lake Conroe, and homes on acreage out toward the county line.",
      "That variety means there's no one-size-fits-all system. A new home in a planned community, a lake house that fights humidity, and a country home with a long duct run each need something different. We'll match you with the right Trane or RunTru by Trane equipment and give you honest, upfront pricing.",
      "New systems are a big purchase, and you deserve a straight answer. Call us for a quote, and if you already have one for a comparable Trane system, let us beat it.",
    ],
    neighborhoods: ["Historic downtown Montgomery", "Woodforest", "Bentwater", "April Sound", "Walden", "Lake Creek area"],
    faqs: [
      {
        question: "Do you install systems in Woodforest and the Lake Conroe side of Montgomery?",
        answer:
          "Yes. We install new systems throughout Montgomery, including Woodforest, Bentwater, April Sound, Walden and homes on acreage outside town.",
      },
      {
        question: "What's the difference between Trane and RunTru by Trane?",
        answer:
          "Both are built by Trane. Trane is the premium line with more efficiency and comfort options. RunTru by Trane is the budget-friendly line for homeowners who want dependable equipment at a lower price. We'll quote both so you can choose.",
      },
    ],
    nearby: ["woodforest", "lake-conroe", "conroe", "magnolia"],
  },
  {
    slug: "willis",
    name: "Willis",
    label: "Willis",
    county: "Montgomery County",
    zips: ["77318", "77378"],
    metaTitle: "New Trane AC & Heating Systems in Willis, TX | Mabry's AC",
    metaDescription:
      "Low-cost, great-value Trane AC and heating system installations in Willis, TX and the east side of Lake Conroe. Free, fast quotes by phone, text or email. Financing available.",
    headline: "New Trane AC & Heating Systems in Willis",
    intro:
      "Replacing your AC or heater in Willis? Get a new Trane system installed at a price that fits, from an established company that's been installing systems since 1986. Call us and we'll quote you right over the phone.",
    localHeading: "Buying a New System in Willis",
    localParagraphs: [
      "Willis sits just north of Conroe along I-45, with a mix of established homes in town, newer subdivisions, and lake-area homes on the east side of Lake Conroe. Many homes here have original systems that are 15 to 20 years old, right when replacement starts to make more sense than repair.",
      "A new system doesn't have to break the budget. RunTru by Trane gives you dependable, Trane-built equipment at a lower price, and full Trane systems add more efficiency and comfort options. We'll give you honest, upfront pricing on both.",
      "Financing is available with approved credit, and quotes are free and fast. Call, text or email us.",
    ],
    neighborhoods: ["Downtown Willis", "Seven Coves", "Lake Conroe east side", "I-45 corridor", "FM 1097 area"],
    faqs: [
      {
        question: "Is it worth repairing my old system or should I replace it?",
        answer:
          "If your system is 15 years or older, uses R-22 refrigerant, or needs a major part like a compressor, replacement is often the better value. Call us and we'll give you a straight answer and a price for a new system.",
      },
      {
        question: "Do you serve homes on the Willis side of Lake Conroe?",
        answer:
          "Yes. We install new systems in Willis and around the east side of the lake, including Seven Coves and nearby communities.",
      },
    ],
    nearby: ["conroe", "lake-conroe", "the-woodlands", "shenandoah"],
  },
  {
    slug: "shenandoah",
    name: "Shenandoah",
    label: "Shenandoah",
    county: "Montgomery County",
    zips: ["77381", "77384", "77385"],
    metaTitle: "New Trane AC & Heating Systems in Shenandoah, TX | Mabry's AC",
    metaDescription:
      "Trane AC and heating system installations in Shenandoah and Oak Ridge North, TX, along I-45 next to The Woodlands. Low cost, great value, free phone quotes.",
    headline: "New Trane AC & Heating Systems in Shenandoah",
    intro:
      "Need a new AC or heating system in Shenandoah? Get a Trane system installed at a low-cost, great-value price by an established, 40-year company. Just give us a call for a free, fast quote.",
    localHeading: "New Systems for Shenandoah & Oak Ridge North",
    localParagraphs: [
      "Shenandoah is a small city tucked along I-45 between Conroe and The Woodlands, with neighboring Oak Ridge North just to the south. Many homes in this area were built in the 1970s through the 1990s, which means plenty of systems that are well past their prime, and some that are still on their original ductwork.",
      "When you replace an older system, it's the right time to make sure the new one is sized correctly for your home. We'll recommend a Trane or RunTru by Trane system that fits the house and the budget, with honest, upfront pricing.",
      "Already have a quote for a comparable Trane system? Call us. We'll beat it.",
    ],
    neighborhoods: ["Shenandoah", "Oak Ridge North", "Portofino area", "I-45 corridor"],
    faqs: [
      {
        question: "Do you also install systems in Oak Ridge North?",
        answer:
          "Yes. We install new systems in Shenandoah, Oak Ridge North and the surrounding I-45 corridor between Conroe and Spring.",
      },
      {
        question: "My house is older. Will a new system work with my existing ducts?",
        answer:
          "Often, yes. We'll ask about your ductwork when we quote, and we'll tell you honestly if anything needs attention so your new system performs the way it should.",
      },
    ],
    nearby: ["the-woodlands", "spring", "conroe", "willis"],
  },
  {
    slug: "magnolia",
    name: "Magnolia",
    label: "Magnolia",
    county: "Montgomery County",
    zips: ["77354", "77355"],
    metaTitle: "New Trane AC & Heating Systems in Magnolia, TX | Mabry's AC",
    metaDescription:
      "Low-cost, great-value Trane AC and heating system installations in Magnolia, TX, from homes on acreage to new subdivisions along FM 1488. Free phone quotes. Financing available.",
    headline: "New Trane AC & Heating Systems in Magnolia",
    intro:
      "Replacing the AC or heater in your Magnolia home? Get a new Trane system installed by a company with 40 years of experience, at a low-cost, great-value price. Call us and we'll quote you right over the phone.",
    localHeading: "Buying a New System in Magnolia",
    localParagraphs: [
      "Magnolia has kept its country feel even as new subdivisions have filled in along FM 1488 and FM 1774. You'll find everything from homes on several acres to brand-new neighborhoods, and each comes with its own heating and cooling needs.",
      "Larger homes and homes on acreage often have long duct runs, and some rely on propane or electric heat instead of natural gas. We'll help you choose the right Trane heat pump, gas furnace or air handler setup, and give you honest, upfront pricing on Trane and RunTru by Trane options.",
      "Quotes are free and fast by phone, text or email, and financing is available with approved credit.",
    ],
    neighborhoods: ["Magnolia", "FM 1488 corridor", "FM 1774 corridor", "Homes on acreage", "Lake Creek area"],
    faqs: [
      {
        question: "I don't have natural gas. What are my heating options?",
        answer:
          "Many Magnolia homes use a heat pump, an electric furnace, or propane. A Trane heat pump is often the most efficient choice. Call us and we'll walk you through the options and the price.",
      },
      {
        question: "How do I get a price for a new system?",
        answer:
          "Call, text or email us with your home's square footage and what you have now. We'll quote you right over the phone, usually the same day.",
      },
    ],
    nearby: ["the-woodlands", "montgomery", "spring", "woodforest"],
  },
  {
    slug: "woodforest",
    name: "Woodforest",
    label: "Woodforest (Montgomery)",
    county: "Montgomery County",
    zips: ["77316"],
    metaTitle: "New Trane AC & Heating Systems in Woodforest, Montgomery TX | Mabry's AC",
    metaDescription:
      "Trane AC and heating system installations in Woodforest, the master-planned community in Montgomery, TX. Low cost, great value, free phone quotes. We'll beat any comparable Trane quote.",
    headline: "New Trane AC & Heating Systems in Woodforest",
    intro:
      "Live in Woodforest? If your original builder system is getting tired, get a new Trane system installed at a low-cost, great-value price by an established, 40-year company. Call us for a free, fast quote right over the phone.",
    localHeading: "Replacing Builder-Grade Systems in Woodforest",
    localParagraphs: [
      "Woodforest is a master-planned community in Montgomery, off FM 2978 and Woodforest Parkway. Its first homes went up in the mid-2000s, so the earliest sections are now reaching the age when original builder-installed systems start to wear out.",
      "Builder-grade equipment is often the least expensive option available when the house was built, and it isn't always sized perfectly for the home. Replacement is your chance to upgrade to a Trane system that runs quieter, controls humidity better and costs less to operate.",
      "We'll quote Trane and RunTru by Trane options with honest, upfront pricing. If you already have a quote for a comparable Trane system, call us. We'll beat it.",
    ],
    neighborhoods: ["Woodforest", "FM 2978 corridor", "Woodforest Parkway area", "Nearby Montgomery neighborhoods"],
    faqs: [
      {
        question: "Is Woodforest part of Montgomery?",
        answer:
          "Woodforest is a master-planned community with Montgomery, TX addresses in the 77316 ZIP code. We install new systems throughout Woodforest and the rest of Montgomery.",
      },
      {
        question: "My Woodforest home still has its original system. Should I replace it?",
        answer:
          "If it's 15 years or older, or it's starting to need expensive repairs, a new system is usually the better value. Call us and we'll give you an honest price for a new Trane system.",
      },
    ],
    nearby: ["montgomery", "magnolia", "lake-conroe", "conroe"],
  },
  {
    slug: "spring",
    name: "Spring",
    label: "Spring",
    county: "Harris & Montgomery Counties",
    zips: ["77373", "77379", "77386", "77388", "77389"],
    metaTitle: "New Trane AC & Heating Systems in Spring, TX | Mabry's AC",
    metaDescription:
      "Low-cost, great-value Trane AC and heating system installations in Spring, TX, from Old Town Spring to the Woodlands border. Free, fast phone quotes. Financing available.",
    headline: "New Trane AC & Heating Systems in Spring",
    intro:
      "Ready for a new air conditioner or heater in Spring? Get a Trane system installed by an established, 40-year company at a low-cost, great-value price. Give us a call and we'll quote you right over the phone.",
    localHeading: "Buying a New System in Spring",
    localParagraphs: [
      "Spring covers a lot of ground, from Old Town Spring and the neighborhoods along I-45 and the Grand Parkway to the communities that border The Woodlands. Much of it was built from the 1980s through the 2000s, so a large share of homes are ready for a new system, and many still run on R-22 refrigerant.",
      "A new Trane system can make a big difference in comfort and your electric bill, especially in a two-story home where the upstairs never quite cools down. We'll recommend the right size and setup, and give you honest, upfront pricing on Trane and RunTru by Trane options.",
      "Quotes are free and fast. If you already have one for a comparable Trane system, call us. We'll beat it.",
    ],
    neighborhoods: ["Old Town Spring", "Gleannloch Farms", "Spring Creek area", "Grand Parkway corridor", "Creekside Park border", "Rayford Road area"],
    faqs: [
      {
        question: "Which parts of Spring do you serve?",
        answer:
          "We install new systems throughout Spring, including 77373, 77379, 77386, 77388 and 77389, from Old Town Spring to the neighborhoods bordering The Woodlands.",
      },
      {
        question: "My upstairs is always hot. Will a new system fix that?",
        answer:
          "Often a correctly sized system with the right airflow, or a second system or zoning for the upstairs, fixes it. We'll ask about your home when we quote and recommend what will actually work.",
      },
    ],
    nearby: ["the-woodlands", "shenandoah", "magnolia", "conroe"],
  },
];

export function getNorthArea(slug: string) {
  return northAreas.find((a) => a.slug === slug);
}

/** FAQs shared by every north page (hub + areas). */
export const northSharedFaqs: NorthFaq[] = [
  {
    question: "Why buy a new Trane system from Mabry's?",
    answer:
      "We've been installing heating and air conditioning systems since 1986. You get Trane equipment at a low-cost, great-value price, honest upfront pricing with no surprises, and a licensed Texas contractor (TACLB12058E) with an A+ BBB rating.",
  },
  {
    question: "Will you really beat another company's Trane quote?",
    answer:
      "Yes. If you have a quote for a comparable new Trane system from a licensed Texas HVAC contractor, just give us a call. We'll gladly beat it.",
  },
  {
    question: "Do you offer financing?",
    answer:
      "Yes. Financing is available with approved credit, so you can get a new system now and pay over time.",
  },
];
