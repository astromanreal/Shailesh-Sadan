import { ArrowRight, Phone } from 'lucide-react';
import { HOUSE_RULES, PROPERTY, type PageId } from '../data/property';
import {
  CheckInSelector,
  type TimingSelection,
} from '../components/CheckInSelector';

interface PoliciesPageProps {
  timing: TimingSelection;
  onTimingChange: (next: TimingSelection) => void;
  onNavigate: (page: PageId) => void;
}

export function PoliciesPage({
  timing,
  onTimingChange,
  onNavigate,
}: PoliciesPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Header */}
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E0E5E2]">
        <p className="text-[13px] font-medium text-[#1C4A3A]">Policies &amp; House Rules</p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#141A18]">
          Clear guidelines for a calm, respectful stay
        </h1>
        <p className="text-[16px] leading-relaxed text-[#48544F]">
          Use the interactive selector below to preview flexible check-in and check-out windows—your choice carries directly to the booking inquiry form and can be customized by the property owner later.
        </p>
      </div>

      {/* Dynamic Check-in / Check-out Selector */}
      <section className="space-y-4">
        <CheckInSelector value={timing} onChange={onTimingChange} />
        <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#48544F]">
          <span>
            Early morning train arrival? Select &ldquo;Early Yatra Arrival&rdquo; to note it in your inquiry.
          </span>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 font-medium text-[#1C4A3A] hover:text-[#153A2D] cursor-pointer whitespace-nowrap"
          >
            <span>Proceed to inquiry with this timing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* House Rules */}
      <section className="space-y-8 pt-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl text-[#141A18]">
            Essential house rules
          </h2>
          <p className="text-[14px] text-[#48544F]">
            Standard pilgrim-friendly policies applicable to guests staying at {PROPERTY.name}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {HOUSE_RULES.map((rule) => (
            <div key={rule.title} className="pt-5 border-t border-[#E0E5E2] space-y-2">
              <h3 className="font-sans text-[16px] font-semibold text-[#141A18]">
                {rule.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#48544F]">
                {rule.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Clarification strip */}
      <section className="bg-[#F2F4F3] border border-[#E0E5E2] rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="font-display text-xl text-[#141A18]">
            Need a special check-in arrangement?
          </h2>
          <p className="text-[14px] text-[#48544F]">
            Speak directly with the desk regarding late-night train arrivals, luggage storage before check-in, or senior citizen room allocation.
          </p>
        </div>
        <a
          href={`tel:${PROPERTY.phoneRaw}`}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors tabular-nums whitespace-nowrap shrink-0"
        >
          <Phone className="w-4 h-4" />
          <span>Call {PROPERTY.phoneRaw}</span>
        </a>
      </section>
    </div>
  );
}
