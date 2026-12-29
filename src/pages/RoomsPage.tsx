import { useState } from 'react';
import { ArrowRight, MessageCircle, Check } from 'lucide-react';
import {
  ACCOMMODATIONS,
  getWhatsAppUrl,
  type PageId,
} from '../data/property';
import { MediaFrame } from '../components/MediaFrame';

interface RoomsPageProps {
  onSelectAccommodation: (roomId: string) => void;
  onNavigate: (page: PageId) => void;
}

type FilterOption = 'all' | 'room' | 'hall';

export function RoomsPage({ onSelectAccommodation, onNavigate }: RoomsPageProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const visibleAccommodations = ACCOMMODATIONS.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E0E5E2]">
        <div className="space-y-3 max-w-2xl">
          <p className="text-[13px] font-medium text-[#1C4A3A]">Rooms &amp; Group Hall</p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#141A18]">
            Spaces designed for peaceful rest
          </h1>
          <p className="text-[16px] leading-relaxed text-[#48544F]">
            Choose from quiet private rooms for couples and families or an open communal hall tailored for pilgrim sanghas. Indicative rates start around ~₹1,000 per room and are confirmed directly.
          </p>
        </div>

        {/* Interactive segmented filter */}
        <div
          role="group"
          aria-label="Filter accommodation type"
          className="inline-flex items-center p-1 bg-[#F2F4F3] border border-[#E0E5E2] rounded-lg self-start md:self-auto shrink-0"
        >
          {(
            [
              { id: 'all', label: 'All Spaces' },
              { id: 'room', label: 'Private Rooms' },
              { id: 'hall', label: 'Group Hall' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === opt.id
                  ? 'bg-white text-[#141A18] shadow-xs'
                  : 'text-[#48544F] hover:text-[#141A18]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alternating Showcases */}
      <div className="space-y-16">
        {visibleAccommodations.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          const waUrl = getWhatsAppUrl(
            `Namaste Shailesh Sadan, I would like to inquire about the ${item.name} (${item.capacityLabel}). Please share availability and confirmed rate.`
          );

          return (
            <article
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-16 border-b border-[#E0E5E2] last:border-b-0 last:pb-0"
            >
              <div
                className={`lg:col-span-6 min-h-[260px] sm:min-h-[340px] ${
                  isReversed ? 'lg:order-2' : ''
                }`}
              >
                <MediaFrame
                  src={item.image}
                  alt={item.imageAlt}
                  caption={item.name}
                  className="w-full h-full rounded-lg border border-[#E0E5E2]"
                />
              </div>

              <div
                className={`lg:col-span-6 flex flex-col justify-between space-y-6 ${
                  isReversed ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#64706B] tabular-nums">
                    <span>{item.capacityLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.bedding}</span>
                  </div>

                  <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] leading-tight text-[#141A18]">
                    {item.name}
                  </h2>

                  <p className="text-[15px] leading-relaxed text-[#48544F]">
                    {item.summary}
                  </p>

                  <p className="text-[13px] text-[#48544F]">
                    <strong className="font-medium text-[#141A18]">Best suited for:</strong>{' '}
                    {item.bestFor}
                  </p>

                  <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {item.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-[13.5px] text-[#48544F]"
                      >
                        <Check className="w-4 h-4 text-[#1C4A3A] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#E0E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="tabular-nums">
                    <p className="font-display text-[24px] leading-tight text-[#141A18]">
                      {item.indicativeRate}
                    </p>
                    <p className="text-[12px] text-[#64706B]">{item.rateUnit}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#141A18] border border-[#C8D0CC] hover:bg-[#F2F4F3] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#1C4A3A]" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectAccommodation(item.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[13px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Select for Inquiry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick Comparison Table */}
      <section className="pt-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <h2 className="font-display text-2xl text-[#141A18]">At-a-glance comparison</h2>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="text-[13px] font-medium text-[#1C4A3A] hover:text-[#153A2D] underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            Open interactive pricing estimator
          </button>
        </div>

        <div className="overflow-x-auto border border-[#E0E5E2] rounded-lg bg-white">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-[#F2F4F3] border-b border-[#E0E5E2] text-[13px] font-medium text-[#48544F]">
                <th className="py-3.5 px-5">Space Type</th>
                <th className="py-3.5 px-5">Capacity</th>
                <th className="py-3.5 px-5">Bedding Setup</th>
                <th className="py-3.5 px-5 text-right">Indicative Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E5E2] text-[14px]">
              {ACCOMMODATIONS.map((room) => (
                <tr key={room.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-4 px-5 font-medium text-[#141A18]">{room.name}</td>
                  <td className="py-4 px-5 text-[#48544F] tabular-nums">{room.capacityLabel}</td>
                  <td className="py-4 px-5 text-[#48544F]">{room.bedding}</td>
                  <td className="py-4 px-5 text-right font-medium text-[#141A18] tabular-nums">
                    {room.indicativeRate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-[#64706B]">
          Note: Photography shown represents illustrative demo imagery for client presentation. Exact tariffs, room inventory, and amenities are confirmed directly with Shailesh Sadan before booking.
        </p>
      </section>
    </div>
  );
}
