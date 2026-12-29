import { MapPin, ExternalLink, Train, Car, Footprints, Phone } from 'lucide-react';
import {
  IMAGES,
  NEARBY_PLACES,
  PROPERTY,
  type PageId,
} from '../data/property';
import { MediaFrame } from '../components/MediaFrame';

interface LocationPageProps {
  onNavigate: (page: PageId) => void;
}

export function LocationPage({ onNavigate }: LocationPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Header */}
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E0E5E2]">
        <p className="text-[13px] font-medium text-[#1C4A3A]">Location &amp; Nearby</p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#141A18]">
          Near Thana, Madhuban — minutes from the foothills
        </h1>
        <p className="text-[16px] leading-relaxed text-[#48544F]">
          Positioned calmly in Birangara, Madhuban, approximately 600 metres from the Parasnath (Shikharji) foothills, offering straightforward access to the trailhead, local shops, and highway routes.
        </p>
      </div>

      {/* Scenic + Address Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 min-h-[260px] sm:min-h-[340px]">
          <MediaFrame
            src={IMAGES.parasnathFoothills}
            alt="Forested Parasnath hills and pilgrimage footpath at dawn"
            caption="Parasnath (Shikharji) Foothills · ~600 m walk"
            className="w-full h-full rounded-lg border border-[#E0E5E2]"
          />
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E0E5E2] rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#1C4A3A] text-[13px] font-medium">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Property Address</span>
            </div>
            <h2 className="font-display text-2xl text-[#141A18]">
              {PROPERTY.name}
            </h2>
            <address className="not-italic text-[15px] leading-relaxed text-[#48544F]">
              {PROPERTY.addressLine1}
              <br />
              {PROPERTY.addressLine2}
            </address>
            <p className="text-[14px] text-[#48544F]">
              Landmark: Close to Madhuban Thana, approx. 600 metres from the Parasnath (Shikharji) foothills base area.
            </p>
          </div>

          <div className="pt-5 border-t border-[#E0E5E2] flex flex-col gap-3">
            <a
              href={PROPERTY.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={`tel:${PROPERTY.phoneRaw}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#141A18] border border-[#C8D0CC] hover:bg-[#F2F4F3] rounded-md transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#1C4A3A]" />
              <span>Call for landmark guidance: {PROPERTY.phoneRaw}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-2xl text-[#141A18]">Map view</h2>
          <p className="text-[12px] text-[#64706B]">
            Verify exact entrance pin by phone when approaching Madhuban.
          </p>
        </div>
        <div className="w-full h-[360px] sm:h-[420px] rounded-lg overflow-hidden border border-[#E0E5E2] bg-[#F2F4F3]">
          <iframe
            title="Map showing Shailesh Sadan in Madhuban, Birangara, Giridih, Jharkhand"
            src={PROPERTY.mapsEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      {/* Nearby Distances Table */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl text-[#141A18]">
          Approximate nearby distances
        </h2>
        <div className="overflow-x-auto bg-white border border-[#E0E5E2] rounded-lg">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-[#F2F4F3] border-b border-[#E0E5E2] text-[13px] font-medium text-[#48544F]">
                <th className="py-3.5 px-6">Destination</th>
                <th className="py-3.5 px-6">Approx. Distance</th>
                <th className="py-3.5 px-6">Typical Travel</th>
                <th className="py-3.5 px-6">Helpful Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E5E2] text-[14px]">
              {NEARBY_PLACES.map((place) => (
                <tr key={place.name} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-4 px-6 font-medium text-[#141A18]">{place.name}</td>
                  <td className="py-4 px-6 text-[#1C4A3A] font-medium tabular-nums">
                    {place.distance}
                  </td>
                  <td className="py-4 px-6 text-[#48544F] tabular-nums">{place.travelNote}</td>
                  <td className="py-4 px-6 text-[#48544F] max-w-sm">{place.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How to Reach */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#E0E5E2]">
        <div className="space-y-2.5">
          <div className="w-9 h-9 rounded-md bg-[#F2F7F4] text-[#1C4A3A] flex items-center justify-center">
            <Train className="w-4 h-4" />
          </div>
          <h3 className="font-display text-xl text-[#141A18]">By Train</h3>
          <p className="text-[14px] leading-relaxed text-[#48544F]">
            Arrive at Parasnath Railway Station (PNME) on the Grand Chord route. Shared jeeps, autos, and private taxis run regularly to Madhuban Thana.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="w-9 h-9 rounded-md bg-[#F2F7F4] text-[#1C4A3A] flex items-center justify-center">
            <Car className="w-4 h-4" />
          </div>
          <h3 className="font-display text-xl text-[#141A18]">By Road</h3>
          <p className="text-[14px] leading-relaxed text-[#48544F]">
            Easily connected from NH-19 (GT Road via Dumri) as well as Giridih town. Message us ahead of time for local parking assistance.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="w-9 h-9 rounded-md bg-[#F2F7F4] text-[#1C4A3A] flex items-center justify-center">
            <Footprints className="w-4 h-4" />
          </div>
          <h3 className="font-display text-xl text-[#141A18]">To the Foothills</h3>
          <p className="text-[14px] leading-relaxed text-[#48544F]">
            Approximately 600 metres from the Parasnath (Shikharji) ascent start point—ideal for starting your climb comfortably before dawn.
          </p>
        </div>
      </section>

      <div className="pt-4">
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="text-[14px] font-medium text-[#1C4A3A] hover:text-[#153A2D] underline underline-offset-4 cursor-pointer"
        >
          Need station pickup or travel guidance? Send an inquiry
        </button>
      </div>
    </div>
  );
}
