import Link from "next/link";
import { Wrench, CheckCircle, Flame } from "lucide-react";
import { getStartingPrices, fmtUSD } from "@/lib/crm-catalog";

/**
 * Visible, transparent pricing band (Caleb visible-pricing playbook).
 * Two price-forward cards: $79 service call + "new system from $X" (links to /pricing).
 * Used on the homepage and every city page so it stays consistent.
 *
 * SOURCE OF TRUTH: the "new system from" price is fed from the CRM's published
 * catalog (same feed as /pricing), so it can never drift. The $79 service call is a
 * fixed flat rate. This is a server component, so every page that renders it gets the
 * live price automatically with no per-page changes.
 */
const SERVICE_CALL_PRICE = "$79";

/**
 * SEASONAL PROMO RIBBON, sits above the two permanent price cards and mirrors the
 * current featured offer on /promotions. ⚠️ SWAP THIS EACH SEASON so it never goes stale.
 * Shows on the homepage AND every area page (incl. the Alvin/Friendswood/Pearland GBP
 * landing pages), so ONE edit updates the featured offer site-wide. Set active:false to
 * hide it between promos. Keep it in sync with the /promotions page.
 */
export const SEASONAL_PROMO = {
  active: true,
  label: "Winter Special",
  offer: "New Heater Installed, Any Size",
  price: "$4,495",
  brand: "RunTru by Trane",
  tagline: "Includes all installation, labor, city permits & inspections",
  validThrough: "Now through February 15, 2027",
  href: "/promotions",
};

export async function PricingBand({ className = "bg-white pt-10 pb-2" }: { className?: string }) {
  const starting = await getStartingPrices();
  const NEW_SYSTEM_FROM_PRICE = fmtUSD(starting.value);
  return (
    <section className={className}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {SEASONAL_PROMO.active && (
          <Link
            href={SEASONAL_PROMO.href}
            className="mb-4 block rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-center transition-all hover:border-accent hover:shadow-md group"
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
        <div className="grid md:grid-cols-2 gap-4">
          {/* Service call price */}
          <div className="flex items-start gap-4 bg-accent/5 border border-accent/20 rounded-2xl p-6">
            <div className="w-12 h-12 shrink-0 bg-accent/15 rounded-xl flex items-center justify-center text-accent">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-primary leading-tight">{SERVICE_CALL_PRICE} Flat-Rate Service Call</div>
              <p className="text-muted-foreground text-sm mt-1">
                We come out, diagnose the problem, and walk you through the fix, no overtime charges, no surprises.
              </p>
            </div>
          </div>
          {/* New system starting price */}
          <Link
            href="/pricing"
            className="flex items-start gap-4 bg-primary/5 border border-primary/15 rounded-2xl p-6 hover:border-accent hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-colors">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-primary leading-tight">New AC &amp; Heating Systems from {NEW_SYSTEM_FROM_PRICE}</div>
              <p className="text-muted-foreground text-sm mt-1">
                Complete installations, flat-rate and transparent.{" "}
                <span className="text-accent font-semibold group-hover:underline">See full pricing →</span>
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
