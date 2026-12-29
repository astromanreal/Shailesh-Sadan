import { ArrowRight, Phone, MessageCircle, Star, MapPin } from 'lucide-react';
import {
  ACCOMMODATIONS,
  AMENITIES,
  IMAGES,
  PROPERTY,
  REVIEW_THEMES,
  getWhatsAppUrl,
  type PageId,
} from '../data/property';
import { MediaFrame } from '../components/MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectAccommodation: (roomId: string) => void;
}

export function HomePage({ onNavigate, onSelectAccommodation }: HomePageProps) {
  const whatsappUrl = getWhatsAppUrl(
    'Namaste Shailesh Sadan, I would like to check room availability and rates for my upcoming Parasnath yatra.'
  );

  return (
    <div className="w-full">
      {/* Architectural 2-column Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#48544F] tabular-nums">
              <span className="inline-flex items-center gap-1 font-medium text-[#141A18]">
                <Star className="w-3.5 h-3.5 fill-[#876326] text-[#876326]" />
                {PROPERTY.rating} / 5 ({PROPERTY.reviewCount} reviews)
              </span>
              <span aria-hidden="true">·</span>
              <span>Madhuban, Giridih</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] font-medium text-[#141A18]">
              Quiet pilgrim stay steps from Parasnath foothills
            </h1>

            <p className="text-[16px] leading-[1.65] text-[#48544F] max-w-[46ch]">
              Located near Thana in Madhuban, Birangara, Shailesh Sadan offers clean, budget-friendly rooms and a dedicated group hall approximately 600 metres from the Sammed Shikharji base.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Check Availability</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('rooms')}
                className="inline-flex items-center justify-center gap-1.5 px-2 py-3 text-[14px] font-medium text-[#141A18] hover:text-[#1C4A3A] underline underline-offset-4 decoration-[#C8D0CC] hover:decoration-[#1C4A3A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Rooms &amp; Hall</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
            <MediaFrame
              src={IMAGES.heroStay}
              alt="Shailesh Sadan guesthouse with misty Parasnath hills in the background at sunrise"
              caption="Shailesh Sadan · Madhuban"
              priority
              className="w-full h-full rounded-lg border border-[#E0E5E2]"
            />
          </div>
        </div>

        {/* Full-width 4-column key highlights strip below hero */}
        <div className="mt-10 lg:mt-12 pt-8 border-t border-[#E0E5E2] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          <div>
            <p className="font-display text-[26px] sm:text-[30px] leading-tight text-[#141A18] tabular-nums">
              {PROPERTY.rating} / 5
            </p>
            <p className="mt-1 text-[13px] text-[#48544F] tabular-nums">
              Rated across {PROPERTY.reviewCount} guest reviews
            </p>
          </div>
          <div>
            <p className="font-display text-[26px] sm:text-[30px] leading-tight text-[#141A18] tabular-nums">
              ~600 m
            </p>
            <p className="mt-1 text-[13px] text-[#48544F]">
              To Parasnath (Shikharji) foothills
            </p>
          </div>
          <div>
            <p className="font-display text-[26px] sm:text-[30px] leading-tight text-[#141A18] tabular-nums">
              ~₹1,000
            </p>
            <p className="mt-1 text-[13px] text-[#48544F]">
              Indicative starting rate per room
            </p>
          </div>
          <div>
            <p className="font-display text-[26px] sm:text-[30px] leading-tight text-[#141A18]">
              24-Hour
            </p>
            <p className="mt-1 text-[13px] text-[#48544F]">
              Water supply, hot water &amp; backup
            </p>
          </div>
        </div>
      </section>

      {/* Accommodation Showcase */}
      <section className="bg-[#F2F4F3] border-y border-[#E0E5E2] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-[13px] font-medium text-[#1C4A3A]">Accommodations</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#141A18]">
                Simple, restful rooms &amp; group hall
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1C4A3A] hover:text-[#153A2D] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View full showcase</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ACCOMMODATIONS.map((room) => (
              <article
                key={room.id}
                className="flex flex-col bg-white border border-[#E0E5E2] rounded-lg overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onSelectAccommodation(room.id)}
                  className="block aspect-[4/3] w-full overflow-hidden cursor-pointer group text-left"
                  aria-label={`Inquire about ${room.name}`}
                >
                  <MediaFrame
                    src={room.image}
                    alt={room.imageAlt}
                    caption={room.name}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-[12px] text-[#64706B] tabular-nums">
                      <span>{room.capacityLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.indicativeRate}</span>
                    </div>
                    <h3 className="font-display text-[22px] leading-snug text-[#141A18]">
                      {room.name}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#48544F]">
                      {room.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E0E5E2] flex items-center justify-between gap-4">
                    <span className="text-[12px] text-[#64706B]">
                      Subject to confirmation
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectAccommodation(room.id)}
                      className="text-[13px] font-medium text-[#1C4A3A] hover:text-[#153A2D] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pilgrim Essentials */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[13px] font-medium text-[#1C4A3A]">Pilgrim Essentials</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.15] text-[#141A18]">
              Thoughtful basics for an early-morning yatra
            </h2>
            <p className="text-[15px] leading-relaxed text-[#48544F]">
              Everything needed for families, senior citizens, and travelling sanghas to rest comfortably before and after climbing Parasnath Hill.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('amenities')}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1C4A3A] hover:text-[#153A2D] underline underline-offset-4 cursor-pointer"
              >
                <span>See all amenities</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {AMENITIES.slice(0, 6).map((item, idx) => (
              <div
                key={item.id}
                className="pt-5 border-t border-[#E0E5E2] space-y-1.5"
              >
                <p className="text-[12px] text-[#64706B] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-sans text-[16px] font-semibold text-[#141A18]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#48544F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenic Foothills Location Band */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <div className="relative rounded-lg overflow-hidden min-h-[340px] sm:min-h-[400px] border border-[#E0E5E2]">
          <MediaFrame
            src={IMAGES.parasnathFoothills}
            alt="Misty sunrise view of the forested Parasnath hills and stone pilgrimage trail"
            caption="Parasnath Foothills · ~600 m from Shailesh Sadan"
            className="w-full h-full absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/10"
          />
          <div className="relative z-10 h-full min-h-[340px] sm:min-h-[400px] p-6 sm:p-10 lg:p-14 flex flex-col justify-end max-w-2xl space-y-4">
            <div className="flex items-center gap-2 text-[13px] text-[#DCE6E0]">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Near Thana, Madhuban, Birangara, Giridih 825329</span>
            </div>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.6rem)] leading-[1.12] text-white">
              Reach the foothills in minutes before sunrise
            </h2>
            <p className="text-[15px] leading-relaxed text-[#E6ECE9]">
              Starting your Shikharji ascent is effortless from Shailesh Sadan—situated near Madhuban Thana with quick access to local markets, transport, and the temple base.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#141A18] hover:bg-[#F2F4F3] rounded-md text-[14px] font-medium transition-colors cursor-pointer"
              >
                <span>Explore Location &amp; Nearby</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Review Summary (Adjacent to Trust Claims) */}
      <section className="bg-[#F2F4F3] border-t border-[#E0E5E2] py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#DCE1DE]">
            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#1C4A3A]">Guest Feedback Summary</p>
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] text-[#141A18]">
                Appreciated for cleanliness, location &amp; calm stays
              </h2>
            </div>
            <div className="text-left md:text-right tabular-nums shrink-0">
              <p className="font-display text-3xl text-[#141A18]">
                {PROPERTY.rating} <span className="text-lg text-[#64706B]">/ 5</span>
              </p>
              <p className="text-[13px] text-[#48544F]">
                Based on {PROPERTY.reviewCount} guest reviews
              </p>
            </div>
          </div>

          <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEW_THEMES.map((theme) => (
              <div key={theme.title} className="space-y-2">
                <h3 className="font-display text-[20px] text-[#141A18]">{theme.title}</h3>
                <p className="text-[14px] leading-relaxed text-[#48544F]">{theme.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Booking Strip */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.25rem)] leading-tight text-[#141A18]">
              Planning a family visit or group yatra?
            </h2>
            <p className="text-[15px] text-[#48544F] leading-relaxed">
              Call or WhatsApp directly to confirm exact room availability, approximate rates, and early check-in timing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${PROPERTY.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#141A18] border border-[#C8D0CC] hover:bg-[#F2F4F3] rounded-md transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#1C4A3A]" />
              <span>{PROPERTY.phoneRaw}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
