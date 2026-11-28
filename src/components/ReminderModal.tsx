import { Bell, CalendarPlus, Check, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { buildGoogleCalendarUrl } from '../utils/invitationHelpers';

export interface ReminderOption {
  id: '1d' | '3d' | '7d';
  label: string;
  daysBefore: number;
}

export const REMINDER_OPTIONS: ReminderOption[] = [
  { id: '1d', label: '1 day before', daysBefore: 1 },
  { id: '3d', label: '3 days before', daysBefore: 3 },
  { id: '7d', label: '1 week before', daysBefore: 7 },
];

export const REMINDER_STORAGE_KEY = 'wedding_invitation_reminder_v1';

export interface SavedReminderPreference {
  optionId: '1d' | '3d' | '7d';
  label: string;
  daysBefore: number;
  savedAt: string;
}

interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedPreference: SavedReminderPreference | null;
  onSavePreference: (pref: SavedReminderPreference) => void;
}

type PermissionStateLabel = 'default' | 'granted' | 'denied' | 'unsupported';

function getNotificationSupport(): PermissionStateLabel {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export function ReminderModal({
  isOpen,
  onClose,
  savedPreference,
  onSavePreference,
}: ReminderModalProps) {
  const [selectedId, setSelectedId] = useState<'1d' | '3d' | '7d'>(
    savedPreference?.optionId ?? '1d',
  );
  const [permission, setPermission] = useState<PermissionStateLabel>(() =>
    getNotificationSupport(),
  );
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedId(savedPreference?.optionId ?? '1d');
      setPermission(getNotificationSupport());
      setFeedbackMessage(null);
    }
  }, [isOpen, savedPreference]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const { couple, events, wedding, venue } = weddingConfig;
  const primaryEvent = events[1] ?? events[0];
  const calendarUrl = buildGoogleCalendarUrl({
    title: `${couple.groomName} & ${couple.brideName} — Wedding Celebration`,
    startISO: primaryEvent?.startISO ?? wedding.targetDateISO,
    endISO: primaryEvent?.endISO ?? wedding.targetDateISO,
    location: venue.fullAddress,
    details: `${couple.groomName} & ${couple.brideName} wedding celebration on ${wedding.displayDate}.`,
  });

  const handleSaveReminder = async () => {
    const chosen =
      REMINDER_OPTIONS.find((item) => item.id === selectedId) ??
      REMINDER_OPTIONS[0];

    const preference: SavedReminderPreference = {
      optionId: chosen.id,
      label: chosen.label,
      daysBefore: chosen.daysBefore,
      savedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(preference));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
    onSavePreference(preference);

    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPermission('unsupported');
      setFeedbackMessage(
        'Preference saved on this device. Your browser does not support web notifications—please add the event to Google Calendar for an automatic alert.',
      );
      return;
    }

    let currentPerm: PermissionStateLabel = Notification.permission;
    if (currentPerm === 'default') {
      try {
        currentPerm = await Notification.requestPermission();
      } catch {
        currentPerm = Notification.permission;
      }
    }
    setPermission(currentPerm);

    if (currentPerm === 'granted') {
      setFeedbackMessage(
        `Reminder preference (${chosen.label}) saved locally with browser notification permission enabled.`,
      );
      try {
        new Notification(`${couple.groomName} & ${couple.brideName}`, {
          body: `Reminder preference saved for ${chosen.label} (${wedding.displayDate}). Keep a calendar event for cross-device alerts.`,
        });
      } catch {
        // Notification constructor may be restricted in some environments
      }
    } else if (currentPerm === 'denied') {
      setFeedbackMessage(
        `Preference (${chosen.label}) saved locally. Browser notifications are currently blocked—use Google Calendar below for a guaranteed reminder.`,
      );
    } else {
      setFeedbackMessage(
        `Preference (${chosen.label}) saved locally. Grant notification permission or use Google Calendar below.`,
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reminder-modal-title"
        >
          {/* Solid dark burgundy scrim — no glassmorphism */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B050E]/85"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md border border-[var(--wedding-gold)]/55 bg-gradient-to-b from-[#380D20] to-[#571630] p-7 text-left shadow-2xl sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--wedding-gold)]">
                  SAVE THE DATE
                </p>
                <h3
                  id="reminder-modal-title"
                  className="mt-2 font-serif text-3xl font-normal text-[var(--wedding-cream)]"
                >
                  Set a Reminder
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close reminder popup"
                className="flex h-10 w-10 items-center justify-center border border-transparent text-[var(--wedding-muted)] transition-colors duration-200 hover:border-[var(--wedding-gold)]/40 hover:text-[var(--wedding-cream)] cursor-pointer shrink-0"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--wedding-muted)]">
              Choose when you would like to be reminded for {couple.groomName} &amp;{' '}
              {couple.brideName}&rsquo;s celebration on {wedding.displayDate}.
            </p>

            {/* Reminder Options */}
            <fieldset className="mt-6 space-y-2.5">
              <legend className="sr-only">Reminder timing options</legend>
              {REMINDER_OPTIONS.map((option) => {
                const isSelected = selectedId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedId(option.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[46px] w-full items-center justify-between border px-4 py-3 text-sm tracking-wide transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[var(--wedding-gold)] bg-[#761F3D]/60 text-[var(--wedding-cream)]'
                        : 'border-[var(--wedding-gold)]/25 text-[var(--wedding-muted)] hover:border-[var(--wedding-gold)]/60 hover:text-[var(--wedding-cream)]'
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <Check
                        size={15}
                        aria-hidden="true"
                        className="text-[var(--wedding-gold)]"
                      />
                    )}
                  </button>
                );
              })}
            </fieldset>

            {/* Honest Browser Notification Explanation */}
            <div className="mt-5 flex items-start gap-2.5 border-t border-[var(--wedding-gold)]/20 pt-4 text-xs leading-relaxed text-[var(--wedding-muted)]">
              <Info
                size={15}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[var(--wedding-gold)]"
              />
              <div>
                <p>
                  Browser reminders require notification permission, store your preference locally on this device, and only trigger while your browser is open.
                </p>
                <p className="mt-1.5 text-[var(--wedding-gold)]">
                  Browser notification permission:{' '}
                  <span className="capitalize">
                    {permission === 'default'
                      ? 'Not yet requested'
                      : permission === 'unsupported'
                        ? 'Not supported in this browser'
                        : permission}
                  </span>
                </p>
              </div>
            </div>

            {feedbackMessage && (
              <p
                role="status"
                className="mt-4 border border-[var(--wedding-gold)]/35 bg-[#380D20] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--wedding-cream)]"
              >
                {feedbackMessage}
              </p>
            )}

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleSaveReminder}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[var(--wedding-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#380D20] transition-opacity duration-200 hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                <Bell size={14} aria-hidden="true" />
                <span>Save Browser Reminder</span>
              </button>

              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[var(--wedding-gold)]/55 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--wedding-cream)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:text-[var(--wedding-gold)] whitespace-nowrap"
              >
                <CalendarPlus size={14} aria-hidden="true" />
                <span>Add to Google Calendar</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
