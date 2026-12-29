import { Clock, Info } from 'lucide-react';
import { TIMING_PRESETS } from '../data/property';

export interface TimingSelection {
  presetId: string;
  checkIn: string;
  checkOut: string;
}

interface CheckInSelectorProps {
  value: TimingSelection;
  onChange: (next: TimingSelection) => void;
  compact?: boolean;
}

const TIME_OPTIONS = [
  '05:00 AM',
  '06:00 AM',
  '07:00 AM',
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '04:00 PM',
  '06:00 PM',
  '08:00 PM',
  '10:00 PM',
];

export function CheckInSelector({
  value,
  onChange,
  compact = false,
}: CheckInSelectorProps) {
  const activePreset =
    TIMING_PRESETS.find((p) => p.id === value.presetId) ?? TIMING_PRESETS[0];

  const handlePresetClick = (presetId: string) => {
    const preset = TIMING_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    if (preset.id === 'custom') {
      onChange({
        presetId: preset.id,
        checkIn: value.checkIn,
        checkOut: value.checkOut,
      });
    } else {
      onChange({
        presetId: preset.id,
        checkIn: preset.checkIn,
        checkOut: preset.checkOut,
      });
    }
  };

  return (
    <div
      className={`bg-white border border-[#E0E5E2] rounded-lg ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E0E5E2]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#1C4A3A]">
            <Clock className="w-4 h-4 shrink-0" />
            <span className="text-[13px] font-medium">
              Flexible Check-In &amp; Check-Out Preview
            </span>
          </div>
          <h3 className={`font-display text-[#141A18] ${compact ? 'text-xl' : 'text-2xl'}`}>
            Select your preferred arrival window
          </h3>
        </div>
        <p className="text-[12px] text-[#64706B] max-w-xs leading-relaxed">
          Configurable for the owner to finalize official hotel timings later.
        </p>
      </div>

      {/* Interactive segmented timing presets */}
      <div className="pt-6 grid grid-cols-2 lg:grid-cols-4 gap-2">
        {TIMING_PRESETS.map((preset) => {
          const isActive = preset.id === value.presetId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetClick(preset.id)}
              className={`px-3.5 py-2.5 text-left rounded-md border text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                isActive
                  ? 'bg-[#1C4A3A] text-white border-[#1C4A3A]'
                  : 'bg-[#FAFAFA] text-[#141A18] border-[#E0E5E2] hover:bg-[#F2F4F3]'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Time controls */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="checkin-time-select"
            className="block text-[13px] font-medium text-[#48544F]"
          >
            Preferred Check-In Time
          </label>
          <select
            id="checkin-time-select"
            value={value.checkIn}
            onChange={(e) =>
              onChange({
                presetId: 'custom',
                checkIn: e.target.value,
                checkOut: value.checkOut,
              })
            }
            className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums focus:border-[#1C4A3A] focus:bg-white transition-colors"
          >
            {TIME_OPTIONS.map((t) => (
              <option key={`in-${t}`} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="checkout-time-select"
            className="block text-[13px] font-medium text-[#48544F]"
          >
            Preferred Check-Out Time
          </label>
          <select
            id="checkout-time-select"
            value={value.checkOut}
            onChange={(e) =>
              onChange({
                presetId: 'custom',
                checkIn: value.checkIn,
                checkOut: e.target.value,
              })
            }
            className="w-full h-11 px-3.5 bg-[#FAFAFA] border border-[#E0E5E2] rounded-md text-[14px] text-[#141A18] tabular-nums focus:border-[#1C4A3A] focus:bg-white transition-colors"
          >
            {TIME_OPTIONS.map((t) => (
              <option key={`out-${t}`} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live readout */}
      <div className="mt-6 pt-5 border-t border-[#E0E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-[14px] text-[#141A18] tabular-nums">
          Selected window:{' '}
          <strong className="font-semibold text-[#1C4A3A]">{value.checkIn}</strong>{' '}
          arrival to{' '}
          <strong className="font-semibold text-[#1C4A3A]">{value.checkOut}</strong>{' '}
          check-out
        </div>
        <p className="text-[13px] text-[#48544F] flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#64706B] shrink-0" />
          <span>{activePreset.note}</span>
        </p>
      </div>
    </div>
  );
}
