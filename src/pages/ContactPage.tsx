import { useState, useEffect, type FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  ExternalLink,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  ACCOMMODATIONS,
  PROPERTY,
  getWhatsAppUrl,
} from '../data/property';
import type { TimingSelection } from '../components/CheckInSelector';

interface ContactPageProps {
  selectedRoomId: string;
  onSelectRoomId: (id: string) => void;
  timing: TimingSelection;
}

interface InquiryState {
  fullName: string;
  phone: string;
  checkInDate: string;
  checkOutDate: string;
  guests: string;
  roomPreference: string;
  mealOrTravel: string;
  notes: string;
}

function getDefaultDates() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return { inDate: fmt(tomorrow), outDate: fmt(dayAfter) };
}

export function ContactPage({
  selectedRoomId,
  onSelectRoomId,
  timing,
}: ContactPageProps) {
  const defaults = getDefaultDates();

  const [form, setForm] = useState<InquiryState>({
    fullName: '',
    phone: '',
    checkInDate: defaults.inDate,
    checkOutDate: defaults.outDate,
    guests: '2',
    roomPreference: selectedRoomId || 'standard-double',
    mealOrTravel: 'no-special',
    notes: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedRoomId) {
      setForm((prev) => ({ ...prev, roomPreference: selectedRoomId }));
    }
  }, [selectedRoomId]);

  const roomLabel =
    ACCOMMODATIONS.find((r) => r.id === form.roomPreference)?.name ??
    'Standard Double Room';

  const mealLabelMap: Record<string, string> = {
    'no-special': 'No special request',
    'veg-meals': 'Vegetarian meal guidance',
    'station-pickup': 'Parasnath Station pickup guidance',
    'both-meal-travel': 'Meal & local yatra/travel guidance',
    'early-luggage': 'Early arrival / luggage drop',
  };

  const buildWhatsAppMessage = () => {
    return [
      'Namaste Shailesh Sadan, I would like to inquire about a booking:',
      `• Name: ${form.fullName || 'Guest'}`,
      `• Phone: ${form.phone || 'Not provided'}`,
      `• Dates: ${form.checkInDate} to ${form.checkOutDate}`,
      `• Preferred Timing: Check-in ${timing.checkIn} / Check-out ${timing.checkOut}`,
      `• Guests: ${form.guests}`,
      `• Preference: ${roomLabel}`,
      `• Meal / Travel: ${mealLabelMap[form.mealOrTravel] ?? form.mealOrTravel}`,
      form.notes.trim() ? `• Notes: ${form.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Please enter your full name so the hotel team can address your inquiry.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    if (!form.checkInDate || !form.checkOutDate) {
      setError('Please select both check-in and check-out dates.');
      return;
    }
    if (form.checkOutDate < form.checkInDate) {
      setError('Check-out date cannot be earlier than the check-in date.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const directWaUrl = getWhatsAppUrl(
    'Namaste Shailesh Sadan, I would like to check availability and room rates near Parasnath foothills.'
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Header */}
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E0E5E2]">
        <p className="text-[13px] font-medium text-[#1C4A3A]">Contact &amp; Inquiry</p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#141A18]">
          Reach Shailesh Sadan directly
        </h1>
        <p className="text-[16px] leading-relaxed text-[#48544F]">
          Submit your stay details below to prepare a ready-to-send booking inquiry, or call and WhatsApp us directly on{' '}
          <a
            href={`tel:${PROPERTY.phoneRaw}`}
            className="font-medium text-[#141A18] underline underline-offset-4 tabular-nums"
          >
            {PROPERTY.phoneRaw}
          </a>
          .
        </p>
      </div>

      {/* Main split: Form + Direct Contact Details */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Booking Inquiry Form */}
        <div className="lg:col-span-7 bg-white border border-[#E0E5E2] rounded-lg p-6 sm:p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-2xl text-[#141A18]">
                  Booking inquiry form
                </h2>
                <p className="text-[13.5px] text-[#48544F]">
                  No online payment is charged. Availability and final rates are confirmed directly by phone or WhatsApp.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-red-50 border border-red-200 text-[13.5px] text-red-800"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inq-name"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] focus:bg-white focus:border-[#1C4A3A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inq-phone"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Phone / WhatsApp Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums focus:bg-white focus:border-[#1C4A3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inq-checkin"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Check-In Date <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="inq-checkin"
                    type="date"
                    required
                    value={form.checkInDate}
                    onChange={(e) => setForm({ ...form, checkInDate: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums focus:bg-white focus:border-[#1C4A3A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inq-checkout"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Check-Out Date <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="inq-checkout"
                    type="date"
                    required
                    value={form.checkOutDate}
                    onChange={(e) => setForm({ ...form, checkOutDate: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums focus:bg-white focus:border-[#1C4A3A]"
                  />
                </div>
              </div>

              <div className="px-4 py-3 bg-[#F2F7F4] border border-[#DCE6E0] rounded-md flex items-center gap-2.5 text-[13px] text-[#141A18] tabular-nums">
                <Clock className="w-4 h-4 text-[#1C4A3A] shrink-0" />
                <span>
                  Timing preference: <strong>{timing.checkIn}</strong> check-in ·{' '}
                  <strong>{timing.checkOut}</strong> check-out (editable under Policies)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inq-guests"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="inq-guests"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums focus:bg-white focus:border-[#1C4A3A]"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5-8">5–8 Guests</option>
                    <option value="9-15">9–15 Guests (Group)</option>
                    <option value="16-30+">16–30+ Guests (Sangha / Hall)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inq-room"
                    className="block text-[13px] font-medium text-[#48544F]"
                  >
                    Room / Hall Preference
                  </label>
                  <select
                    id="inq-room"
                    value={form.roomPreference}
                    onChange={(e) => {
                      setForm({ ...form, roomPreference: e.target.value });
                      onSelectRoomId(e.target.value);
                    }}
                    className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] focus:bg-white focus:border-[#1C4A3A]"
                  >
                    {ACCOMMODATIONS.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name} ({acc.indicativeRate})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inq-meal-travel"
                  className="block text-[13px] font-medium text-[#48544F]"
                >
                  Meal or Travel Requests
                </label>
                <select
                  id="inq-meal-travel"
                  value={form.mealOrTravel}
                  onChange={(e) => setForm({ ...form, mealOrTravel: e.target.value })}
                  className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] focus:bg-white focus:border-[#1C4A3A]"
                >
                  <option value="no-special">No special request</option>
                  <option value="veg-meals">Vegetarian meal guidance</option>
                  <option value="station-pickup">Parasnath Station pickup guidance</option>
                  <option value="both-meal-travel">Meal &amp; local yatra/travel guidance</option>
                  <option value="early-luggage">Early arrival / luggage drop</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inq-notes"
                  className="block text-[13px] font-medium text-[#48544F]"
                >
                  Additional Notes (optional)
                </label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Train arrival time, senior citizen requirements, bedding preferences, etc."
                  className="w-full p-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] focus:bg-white focus:border-[#1C4A3A] resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors cursor-pointer"
              >
                Prepare Booking Inquiry
              </button>
            </form>
          ) : (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1C4A3A] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h2 className="font-display text-2xl text-[#141A18]">
                    Your inquiry is ready to send
                  </h2>
                  <p className="text-[14px] text-[#48544F]">
                    Because this is a client demo without backend booking storage, please tap below to send your prefilled inquiry directly to Shailesh Sadan on WhatsApp or call {PROPERTY.phoneRaw}.
                  </p>
                </div>
              </div>

              <dl className="bg-[#F2F4F3] border border-[#E0E5E2] rounded-md p-5 space-y-2.5 text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64706B]">Guest</dt>
                  <dd className="font-medium text-[#141A18] text-right">{form.fullName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64706B]">Contact</dt>
                  <dd className="font-medium text-[#141A18] tabular-nums">{form.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64706B]">Stay Dates</dt>
                  <dd className="font-medium text-[#141A18] tabular-nums text-right">
                    {form.checkInDate} → {form.checkOutDate}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64706B]">Timing Window</dt>
                  <dd className="font-medium text-[#141A18] tabular-nums text-right">
                    {timing.checkIn} / {timing.checkOut}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64706B]">Preference</dt>
                  <dd className="font-medium text-[#141A18] text-right">
                    {roomLabel} · {form.guests}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl(buildWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={`tel:${PROPERTY.phoneRaw}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#141A18] border border-[#C8D0CC] hover:bg-[#F2F4F3] rounded-md transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#1C4A3A]" />
                  <span>Call {PROPERTY.phoneRaw}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-[13px] font-medium text-[#48544F] hover:text-[#141A18] underline underline-offset-4 cursor-pointer"
              >
                Edit inquiry details
              </button>
            </div>
          )}
        </div>

        {/* Direct Contact + Email/Social Placeholders */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#F2F4F3] border border-[#E0E5E2] rounded-lg p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl text-[#141A18]">
              Call or message directly
            </h2>

            <div className="space-y-4">
              <a
                href={`tel:${PROPERTY.phoneRaw}`}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-[14px] font-medium text-[#141A18] bg-white border border-[#C8D0CC] hover:bg-[#FAFAFA] rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#1C4A3A]" />
                <span>Call {PROPERTY.phoneDisplay} ({PROPERTY.phoneRaw})</span>
              </a>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-[14px] font-medium text-white bg-[#1C4A3A] hover:bg-[#153A2D] rounded-md transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {PROPERTY.phoneIntl}</span>
              </a>
            </div>

            <div className="pt-5 border-t border-[#D6DDD9] space-y-4 text-[14px] text-[#48544F]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-[#1C4A3A] shrink-0" />
                <div>
                  <p className="font-medium text-[#141A18]">Address</p>
                  <p>
                    {PROPERTY.addressLine1}
                    <br />
                    {PROPERTY.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-[#1C4A3A] shrink-0" />
                <div>
                  <p className="font-medium text-[#141A18]">
                    Official Email (Placeholder)
                  </p>
                  <p className="text-[13px] text-[#64706B]">
                    {PROPERTY.emailPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social media placeholders */}
          <div className="bg-white border border-[#E0E5E2] rounded-lg p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="font-display text-xl text-[#141A18]">
                Social media channels
              </h3>
              <p className="text-[13px] text-[#64706B]">
                Placeholders ready to link once official handles are confirmed by the owner.
              </p>
            </div>
            <ul className="divide-y divide-[#E0E5E2] text-[14px]">
              {PROPERTY.socials.map((social) => (
                <li
                  key={social.name}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <span className="font-medium text-[#141A18]">{social.name}</span>
                  <span className="text-[12.5px] text-[#64706B] text-right">
                    {social.handle}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Embedded Google Map */}
      <section className="space-y-4 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display text-2xl text-[#141A18]">
              Find Shailesh Sadan on Google Maps
            </h2>
            <p className="text-[14px] text-[#48544F]">
              {PROPERTY.fullAddress}
            </p>
          </div>
          <a
            href={PROPERTY.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1C4A3A] hover:text-[#153A2D] underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Open larger map</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="w-full h-[360px] sm:h-[420px] rounded-lg overflow-hidden border border-[#E0E5E2] bg-[#F2F4F3]">
          <iframe
            title="Google Map for Shailesh Sadan, Madhuban, Giridih, Jharkhand"
            src={PROPERTY.mapsEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </div>
  );
}
