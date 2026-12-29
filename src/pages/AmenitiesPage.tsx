import { useState } from 'react';
import {
  Droplets,
  Flame,
  Zap,
  BedDouble,
  Briefcase,
  Car,
  Users,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { AMENITIES, IMAGES, type PageId } from '../data/property';
import { MediaFrame } from '../components/MediaFrame';

interface AmenitiesPageProps {
  onNavigate: (page: PageId) => void;
}

const AMENITY_ICONS: Record<string, typeof Droplets> = {
  'water-24h': Droplets,
  'hot-water': Flame,
  'power-backup': Zap,
  'clean-bedding': BedDouble,
  'luggage-storage': Briefcase,
  'parking-assist': Car,
  'group-hall-amenity': Users,
  'yatra-guidance': Compass,
};

type AmenityFilter = 'all' | 'comfort' | 'yatra' | 'group';

export function AmenitiesPage({ onNavigate }: AmenitiesPageProps) {
  const [filter, setFilter] = useState<AmenityFilter>('all');

  const filtered = AMENITIES.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E0E5E2]">
        <div className="space-y-3 max-w-2xl">
          <p className="text-[13px] font-medium text-[#1C4A3A]">Amenities &amp; Essentials</p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#141A18]">
            Practical comforts built around the pilgrimage
          </h1>
          <p className="text-[16px] leading-relaxed text-[#48544F]">
            We focus on the everyday details that matter most to travellers visiting Madhuban: dependable water, clean bedding, luggage support, and genuine local guidance.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter amenities"
          className="inline-flex flex-wrap items-center p-1 bg-[#F2F4F3] border border-[#E0E5E2] rounded-lg self-start md:self-auto shrink-0"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'comfort', label: 'Room Comfort' },
              { id: 'yatra', label: 'Yatra Support' },
              { id: 'group', label: 'Groups' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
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

      {/* Clean rule-separated editorial amenities grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {filtered.map((item) => {
          const Icon = AMENITY_ICONS[item.id] ?? Compass;
          return (
            <div
              key={item.id}
              className="pt-6 border-t border-[#E0E5E2] flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-md bg-[#F2F7F4] text-[#1C4A3A] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display text-[22px] leading-snug text-[#141A18]">
                  {item.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-[#48544F]">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Feature Editorial Band */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-8 border-t border-[#E0E5E2]">
        <div className="lg:col-span-6 min-h-[260px] sm:min-h-[340px]">
          <MediaFrame
            src={IMAGES.groupHall}
            alt="Clean communal hall prepared for visiting pilgrim groups in Madhuban"
            caption="Group Hall & Sangha Coordination"
            className="w-full h-full rounded-lg border border-[#E0E5E2]"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-[13px] font-medium text-[#1C4A3A]">For Families &amp; Groups</p>
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] leading-tight text-[#141A18]">
            Coordinated support for your Sammed Shikharji yatra
          </h2>
          <p className="text-[15px] leading-relaxed text-[#48544F]">
            Whether you are arriving on a dawn train at Parasnath Station, travelling with elderly parents, or organizing a group visit, let us know your meal, luggage, or local transport needs in advance so we can help plan smoothly.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors cursor-pointer"
            >
              <span>Share Travel Requirements</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('policies')}
              className="text-[14px] font-medium text-[#141A18] hover:text-[#1C4A3A] underline underline-offset-4 cursor-pointer"
            >
              View check-in options
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
