import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { businessInfo, businessHours, services, locations } from "@/lib/data";
import { SHOW_NORTH_LINKS, NORTH_HUB, NORTH_PHONE } from "@/lib/northData";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4">{businessInfo.name}</h3>
            <p className="text-white/80 mb-4">
              Residential HVAC experts serving the greater Houston area since {businessInfo.established}. 
              Honest, flat-rate pricing with no hidden charges.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <span className="font-semibold">License:</span> {businessInfo.license}
              </p>
              <a 
                href="https://www.bbb.org/us/tx/friendswood/profile/air-conditioning-contractor/mabrys-air-conditioning-heating-inc-0915-50000805/addressId/92394"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <span className="font-semibold">BBB Rating:</span> {businessInfo.bbbRating}
              </a>
            </div>
            <p className="mt-4 text-xs text-white/50 leading-relaxed">
              Regulated by the Texas Department of Licensing and Regulation, P.O. Box 12157, Austin, Texas 78711, 1-800-803-9202, 512-463-6599,{" "}
              <a href="https://www.tdlr.texas.gov" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/70 transition-colors">www.tdlr.texas.gov</a>
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61553264866519"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mabry's Air Conditioning & Heating on Facebook"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
                Facebook
              </a>
              <a
                href="https://www.instagram.com/mabryac/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mabry's Air Conditioning & Heating on Instagram"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
                Instagram
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link 
                    href={`/services/${service.slug}`}
                    className="text-white/80 hover:text-accent transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link 
                    href={`/areas/${location.slug}`}
                    className="text-white/80 hover:text-accent transition-colors"
                  >
                    {location.name}, {location.state}
                  </Link>
                </li>
              ))}
              {SHOW_NORTH_LINKS && (
                <li>
                  <Link href={NORTH_HUB.path} className="text-white/80 hover:text-accent transition-colors">
                    {NORTH_HUB.name}, TX
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-bold text-sm uppercase tracking-wider mb-3 text-white/90">Alvin Office & Shop</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-white/80 text-sm">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      {businessInfo.address.street}<br />
                      {businessInfo.address.city}, {businessInfo.address.state} {businessInfo.address.zip}
                    </span>
                  </li>
                  <li>
                    <a href="tel:281-331-5248" className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors text-sm">
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>281-331-5248</span>
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-sm uppercase tracking-wider mb-3 text-white/90">Friendswood Service Area</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-white/80 text-sm">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Serving Friendswood, TX 77546</span>
                  </li>
                  <li>
                    <a href="tel:281-482-8400" className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors text-sm">
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>281-482-8400</span>
                    </a>
                  </li>
                </ul>
              </div>
              {SHOW_NORTH_LINKS && (
                <div className="sm:col-span-2">
                  <p className="font-bold text-sm uppercase tracking-wider mb-3 text-white/90">Conroe &amp; The Woodlands Service Area</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                      <Link href={NORTH_HUB.path} className="hover:text-accent transition-colors">
                        Serving Conroe, The Woodlands &amp; the Lake Conroe area
                      </Link>
                    </li>
                    <li>
                      <a href={`tel:${NORTH_PHONE.tel}`} className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors text-sm">
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>{NORTH_PHONE.display}</span>
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <p className="mt-5 flex items-start gap-2 text-white/80 text-sm">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <span className="font-semibold text-white/90">Hours (all locations):</span>{" "}
                {businessHours.weekdays.days} {businessHours.weekdays.open.replace(":00 ", "").toLowerCase()}–{businessHours.weekdays.close.replace(":00 ", "").toLowerCase()} · {businessHours.saturday.days} {businessHours.saturday.open.replace(":00 ", "").toLowerCase()}–{businessHours.saturday.close.replace(":00 ", "").toLowerCase()} · {businessHours.sunday.days} closed
              </span>
            </p>
            <div className="mt-3">
              <a href={`mailto:${businessInfo.email}`} className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors text-sm">
                <Mail className="w-4 h-4 shrink-0" />
                <span>{businessInfo.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>&copy; {new Date().getFullYear()} {businessInfo.name} All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <Link href="/promotions" className="hover:text-white transition-colors">Promotions</Link>
              <Link href="/financing" className="hover:text-white transition-colors">Financing</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
              <Link href="/reviews" className="hover:text-white transition-colors">Reviews</Link>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
