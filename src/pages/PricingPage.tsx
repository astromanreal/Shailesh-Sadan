import { useState } from 'react';
import { MessageCircle, Phone, ArrowRight } from 'lucide-react';
import {
  PRICING_TIERS,
  PROPERTY,
  getWhatsAppUrl,
  type PageId,
} from '../data/property';

interface PricingPageProps {
  onNavigate: (page: PageId) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const [spaceType, setSpaceType] = useState<'standard' | 'family' | 'hall'>('standard');
  const [units, setUnits] = useState(1);
  const [nights, setNights] = useState(1);

  const unitRate = spaceType === 'standard' ? 1000 : spaceType === 'family' ? 1800 : 0;
  const estimateTotal = unitRate * units * nights;

  const estimateSummary =
    spaceType === 'hall'
      ? 'Custom quote requested for Pilgrim Group Hall'
      : `Approx. ₹${estimateTotal.toLocaleString('en-IN')} (${units} ${
          spaceType === 'standard' ? 'Standard' : 'Family'
        } ${units === 1 ? 'room' : 'rooms'} × ${nights} ${nights === 1 ? 'night' : 'nights'})`;

  const waEstimateUrl = getWhatsAppUrl(
    `Namaste Shailesh Sadan, I checked the indicative pricing guide on your website (${estimateSummary}). Could you please confirm exact availability and final tariff?`
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Header */}
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E0E5E2]">
        <p className="text-[13px] font-medium text-[#1C4A3A]">Indicative Pricing Guide</p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#141A18]">
          Honest, budget-friendly starting rates
        </h1>
        <p className="text-[16px] leading-relaxed text-[#48544F]">
          Private rooms start at approximately{' '}
          <strong className="font-semibold text-[#141A18] tabular-nums">~₹1,000 per room</strong>.
          All prices listed below are indicative estimates for planning and remain subject to direct confirmation based on dates, guest count, and pilgrimage season.
        </p>
      </div>

      {/* Pricing Table */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl text-[#141A18]">Indicative tariff overview</h2>
        <div className="overflow-x-auto bg-white border border-[#E0E5E2] rounded-lg">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#F2F4F3] border-b border-[#E0E5E2] text-[13px] font-medium text-[#48544F]">
                <th className="py-3.5 px-6">Accommodation</th>
                <th className="py-3.5 px-6">Typical Occupancy</th>
                <th className="py-3.5 px-6">Approximate Rate</th>
                <th className="py-3.5 px-6">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E5E2] text-[14px]">
              {PRICING_TIERS.map((tier) => (
                <tr key={tier.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-4 px-6 font-medium text-[#141A18]">{tier.title}</td>
                  <td className="py-4 px-6 text-[#48544F] tabular-nums">{tier.guests}</td>
                  <td className="py-4 px-6 tabular-nums">
                    <span className="font-semibold text-[#141A18]">{tier.rate}</span>
                    <span className="block text-[12px] text-[#64706B]">{tier.basis}</span>
                  </td>
                  <td className="py-4 px-6 text-[#48544F] max-w-sm">{tier.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Stay Estimator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E0E5E2] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl text-[#141A18]">
              Quick indicative stay estimator
            </h2>
            <p className="text-[14px] text-[#48544F]">
              Estimate an approximate room budget before confirming directly with the hotel desk.
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <span className="block text-[13px] font-medium text-[#48544F]">
                Select accommodation type
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'standard', label: 'Standard (~₹1,000)' },
                    { id: 'family', label: 'Family (~₹1,800)' },
                    { id: 'hall', label: 'Group Hall' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSpaceType(item.id)}
                    className={`px-3 py-2.5 text-[13px] font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap truncate ${
                      spaceType === item.id
                        ? 'bg-[#1C4A3A] text-white border-[#1C4A3A]'
                        : 'bg-[#FAFAFA] text-[#141A18] border-[#E0E5E2] hover:bg-[#F2F4F3]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {spaceType !== 'hall' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="est-rooms"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Number of rooms
                  </label>
                  <select
                    id="est-rooms"
                    value={units}
                    onChange={(e) => setUnits(Number(e.target.value))}
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'room' : 'rooms'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="est-nights"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Number of nights
                  </label>
                  <select
                    id="est-nights"
                    value={nights}
                    onChange={(e) => setNights(Number(e.target.value))}
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums"
                  >
                    {[1, 2, 3, 4, 5, 7].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'night' : 'nights'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="pt-5 border-t border-[#E0E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="tabular-nums">
                <p className="text-[12px] text-[#64706B]">Indicative estimate (not a final quote)</p>
                <p className="font-display text-3xl text-[#141A18] mt-0.5">
                  {spaceType === 'hall'
                    ? 'Custom Quote'
                    : `~₹${estimateTotal.toLocaleString('en-IN')}`}
                </p>
              </div>
              <a
                href={waEstimateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Tariff guidance */}
        <div className="lg:col-span-5 bg-[#F2F4F3] border border-[#E0E5E2] rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-2xl text-[#141A18]">
              Good to know about rates
            </h2>
            <ul className="space-y-3.5 text-[14px] leading-relaxed text-[#48544F]">
              <li>
                <strong className="font-medium text-[#141A18]">Subject to confirmation:</strong>{' '}
                Room tariffs are approximate and finalized directly over phone or WhatsApp before arrival.
              </li>
              <li>
                <strong className="font-medium text-[#141A18]">Included basics:</strong>{' '}
                24-hour water supply, hot water facility, clean bedding, basic power backup, and local yatra guidance.
              </li>
              <li>
                <strong className="font-medium text-[#141A18]">Peak yatra dates:</strong>{' '}
                Weekend rushes, winter holidays, and major Jain festival days may carry revised pricing—early booking is recommended.
              </li>
              <li>
                <strong className="font-medium text-[#141A18]">Group hall bookings:</strong>{' '}
                Special pricing is available for organized sanghas and extended families staying together.
              </li>
            </ul>
          </div>

          <div className="pt-5 border-t border-[#D6DDD9] flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${PROPERTY.phoneRaw}`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-medium text-[#141A18] bg-white border border-[#C8D0CC] hover:bg-[#FAFAFA] rounded-md transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#1C4A3A]" />
              <span>Call {PROPERTY.phoneRaw}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#1C4A3A] hover:text-[#153A2D] cursor-pointer whitespace-nowrap"
            >
              <span>Full inquiry form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
