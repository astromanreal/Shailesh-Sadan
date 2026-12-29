import { Phone, MessageCircle } from 'lucide-react';
import { PROPERTY, getWhatsAppUrl } from '../data/property';

export function MobileActionBar() {
  const whatsappUrl = getWhatsAppUrl(
    'Namaste Shailesh Sadan, I would like to inquire about room or group hall availability in Madhuban (Parasnath).'
  );

  return (
    <div
      role="region"
      aria-label="Quick call and WhatsApp contact"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden h-14 bg-[#FAFAFA] border-t border-[#E0E5E2] grid grid-cols-2 divide-x divide-[#E0E5E2]"
    >
      <a
        href={`tel:${PROPERTY.phoneRaw}`}
        className="flex items-center justify-center gap-2 text-[14px] font-medium text-[#141A18] active:bg-[#F2F4F3] transition-colors whitespace-nowrap"
      >
        <Phone className="w-4 h-4 text-[#1C4A3A]" />
        <span>Call Now</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-[14px] font-medium text-white bg-[#1C4A3A] active:bg-[#153A2D] transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
