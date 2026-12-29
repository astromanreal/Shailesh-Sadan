import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROPERTY, type PageId } from '../data/property';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const handleLink = (id: PageId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E0E5E2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="font-display text-xl md:text-[22px] font-medium tracking-tight text-[#141A18] hover:text-[#1C4A3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {PROPERTY.name}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[14px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1C4A3A]'
                    : 'text-[#48544F] hover:text-[#141A18]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="block absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#1C4A3A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#141A18] hover:bg-[#F2F4F3] rounded-md transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E0E5E2] bg-[#FAFAFA]">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col divide-y divide-[#E0E5E2]/70"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className={`py-3.5 text-left text-[15px] font-medium flex items-center justify-between cursor-pointer ${
                    active ? 'text-[#1C4A3A]' : 'text-[#141A18]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span>{item.fullLabel}</span>
                  {active && (
                    <span className="text-xs text-[#1C4A3A] font-medium">Current</span>
                  )}
                </button>
              );
            })}
            <div className="pt-4 pb-2">
              <button
                type="button"
                onClick={() => handleLink('contact')}
                className="w-full py-3 px-4 text-center text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors cursor-pointer"
              >
                Send Booking Inquiry
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
