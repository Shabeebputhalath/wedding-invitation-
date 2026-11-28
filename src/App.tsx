import { MotionConfig } from 'motion/react';
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { EventDetailsSection } from './components/EventDetailsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import {
  REMINDER_STORAGE_KEY,
  ReminderModal,
  SavedReminderPreference,
} from './components/ReminderModal';
import { RsvpSection } from './components/RsvpSection';
import { TopBar } from './components/TopBar';
import { VenueSection } from './components/VenueSection';
import { WeddingDetailsSection } from './components/WeddingDetailsSection';
import { weddingConfig } from './config/weddingConfig';
import { AmbientMusicPlayer } from './utils/ambientAudio';
import { calculateCountdown, CountdownTime } from './utils/invitationHelpers';

export default function App() {
  const [countdown, setCountdown] = useState<CountdownTime>(() =>
    calculateCountdown(weddingConfig.wedding.targetDateISO),
  );
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioPlayerRef = useRef<AmbientMusicPlayer | null>(null);
  const [savedReminder, setSavedReminder] =
    useState<SavedReminderPreference | null>(() => {
      try {
        const raw = localStorage.getItem(REMINDER_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as SavedReminderPreference) : null;
      } catch {
        return null;
      }
    });

  // Live countdown interval
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdown(calculateCountdown(weddingConfig.wedding.targetDateISO));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  // Sync document metadata with centralized weddingConfig for commercial reuse
  useEffect(() => {
    document.title = weddingConfig.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', weddingConfig.seo.description);
    }
  }, []);

  // Trigger an in-browser notification if the user is within their chosen reminder window
  useEffect(() => {
    if (!savedReminder || typeof window === 'undefined' || !('Notification' in window)) {
      return;
    }
    if (Notification.permission !== 'granted') return;

    const targetMs = new Date(weddingConfig.wedding.targetDateISO).getTime();
    const diffDays = (targetMs - Date.now()) / (1000 * 60 * 60 * 24);
    const sessionKey = `wedding_notified_${savedReminder.optionId}`;

    if (
      diffDays > 0 &&
      diffDays <= savedReminder.daysBefore &&
      !sessionStorage.getItem(sessionKey)
    ) {
      try {
        new Notification(
          `${weddingConfig.couple.groomName} & ${weddingConfig.couple.brideName}`,
          {
            body: `Upcoming wedding celebration on ${weddingConfig.wedding.displayDate} (${Math.ceil(diffDays)} days remaining).`,
          },
        );
        sessionStorage.setItem(sessionKey, '1');
      } catch {
        // Ignore browser-restricted Notification errors
      }
    }
  }, [savedReminder]);

  // Dispose ambient music player cleanly on unmount
  useEffect(() => {
    return () => {
      audioPlayerRef.current?.dispose();
      audioPlayerRef.current = null;
    };
  }, []);

  const handleToggleMusic = async () => {
    if (!audioPlayerRef.current) {
      audioPlayerRef.current = new AmbientMusicPlayer(
        weddingConfig.music.customAudioUrl,
      );
    }
    const player = audioPlayerRef.current;

    if (isMusicPlaying) {
      player.pause();
      setIsMusicPlaying(false);
    } else {
      try {
        await player.start();
        setIsMusicPlaying(true);
      } catch {
        setIsMusicPlaying(false);
      }
    }
  };

  const { theme } = weddingConfig;
  const themeStyle = {
    '--wedding-bg-start': theme.gradientStart,
    '--wedding-bg-mid': theme.gradientMid,
    '--wedding-bg-end': theme.gradientEnd,
    '--wedding-gold': theme.accentGold,
    '--wedding-cream': theme.textPrimary,
    '--wedding-muted': theme.textMuted,
    backgroundImage: `linear-gradient(180deg, ${theme.gradientStart} 0%, ${theme.gradientMid} 24%, ${theme.gradientEnd} 50%, ${theme.gradientMid} 76%, ${theme.gradientStart} 100%)`,
  } as CSSProperties;

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={themeStyle}
        className="min-h-screen w-full text-[var(--wedding-cream)]"
      >
        <TopBar
          onOpenReminder={() => setIsReminderOpen(true)}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={() => void handleToggleMusic()}
        />

        <main>
          <HeroSection countdown={countdown} />

          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--wedding-gold)]/30 to-transparent" />
          </div>

          <GallerySection />

          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--wedding-gold)]/30 to-transparent" />
          </div>

          <WeddingDetailsSection
            countdown={countdown}
            savedReminderLabel={savedReminder?.label ?? null}
            onOpenReminder={() => setIsReminderOpen(true)}
          />

          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--wedding-gold)]/30 to-transparent" />
          </div>

          <EventDetailsSection />

          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--wedding-gold)]/30 to-transparent" />
          </div>

          <VenueSection />

          <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--wedding-gold)]/30 to-transparent" />
          </div>

          <RsvpSection />
        </main>

        <Footer />

        <ReminderModal
          isOpen={isReminderOpen}
          onClose={() => setIsReminderOpen(false)}
          savedPreference={savedReminder}
          onSavePreference={(pref) => setSavedReminder(pref)}
        />
      </div>
    </MotionConfig>
  );
}
