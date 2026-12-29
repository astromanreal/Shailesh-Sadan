import { Phone, MessageCircle, MapPin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROPERTY, getWhatsAppUrl, type PageId } from '../data/property';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = getWhatsAppUrl(
    'Namaste Shailesh Sadan, I am reaching out from the website regarding a stay near Parasnath foothills.'
  );

  return (
    <footer className="bg-[#141A18] text-[#E6ECE9] border-t border-[#232D29] pb-14 md:pb-0">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-medium text-white tracking-tight cursor-pointer"
            >
              {PROPERTY.name}
            </button>
            <p className="text-[14px] leading-relaxed text-[#B2C0BA] max-w-sm">
              A peaceful, budget-friendly hotel and pilgrim stay near Thana in Madhuban, approximately 600 metres from the Parasnath (Shikharji) foothills.
            </p>
            <p className="text-[13px] text-[#9EB0A8] tabular-nums">
              Rated {PROPERTY.rating} / 5 · {PROPERTY.reviewCount} guest reviews
            </p>
          </div>

          {/* Site links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-[13px] font-semibold text-white tracking-wide">
              Explore
            </h3>
            <ul className="space-y-2 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#B2C0BA] hover:text-white transition-colors cursor-pointer"
                  >
                    {item.fullLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-[13px] font-semibold text-white tracking-wide">
              Direct Contact
            </h3>
            <div className="space-y-3 text-[14px] text-[#B2C0BA]">
              <a
                href={`tel:${PROPERTY.phoneRaw}`}
                className="flex items-start gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#8AB7A3]" />
                <span>{PROPERTY.phoneDisplay} ({PROPERTY.phoneRaw})</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#8AB7A3]" />
                <span>WhatsApp {PROPERTY.phoneIntl}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#8AB7A3]" />
                <span>
                  {PROPERTY.addressLine1},<br />
                  {PROPERTY.addressLine2}
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-[#9EB0A8]">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#8AB7A3]" />
                <span className="text-[13px]">Email: {PROPERTY.emailPlaceholder}</span>
              </div>
            </div>
          </div>

          {/* Social placeholders */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-[13px] font-semibold text-white tracking-wide">
              Social Profiles
            </h3>
            <ul className="space-y-2 text-[13px] text-[#9EB0A8]">
              {PROPERTY.socials.map((s) => (
                <li key={s.name}>
                  <span className="text-[#D4DFDA]">{s.name}</span>
                  <span className="block text-[12px] text-[#8E9F97]">
                    Link pending owner confirmation
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#232D29] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#9EB0A8]">
          <p>© {new Date().getFullYear()} {PROPERTY.name}, Madhuban. All rights reserved.</p>
          <p>
            Client demo preview · Rates, timings &amp; illustrative photos to be confirmed before launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
