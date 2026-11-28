import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { AnimatePresence, motion, type PanInfo, type Variants } from 'motion/react';
import { KeyboardEvent, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { padTwoDigits } from '../utils/invitationHelpers';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: LUXURY_EASE,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.985,
    transition: {
      duration: 0.45,
      ease: LUXURY_EASE,
    },
  }),
};

export function GallerySection() {
  const { gallery } = weddingConfig;
  const photos = gallery.photos;

  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([
    0, 1,
  ]);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  if (photos.length === 0) return null;

  const currentPhoto = photos[activeIndex];

  const paginate = (step: number) => {
    setSlideState(([prev]) => {
      const nextIndex = (prev + step + photos.length) % photos.length;
      return [nextIndex, step];
    });
  };

  const goToIndex = (targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    setSlideState(([prev]) => [targetIndex, targetIndex > prev ? 1 : -1]);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      paginate(-1);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      paginate(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      paginate(-1);
    }
  };

  const markImageFailed = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="gallery"
      aria-label="Couple photography carousel"
      className="relative px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="mb-12 text-center sm:mb-14"
        >
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[var(--wedding-gold)]">
            {gallery.sectionTitle}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal tracking-wide text-[var(--wedding-cream)] sm:text-5xl text-balance">
            {gallery.heading}
          </h2>
        </motion.div>

        {/* Carousel Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Couple portraits"
          className="focus-visible:outline-2 focus-visible:outline-[var(--wedding-gold)]"
        >
          <div className="relative overflow-hidden border border-[var(--wedding-gold)]/35 bg-[#2A0918] p-2 sm:p-3">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#240714]">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentPhoto.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
                >
                  {failedIds[currentPhoto.id] ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#380D20] to-[#571630] px-6 text-center">
                      <ImageIcon
                        size={24}
                        aria-hidden="true"
                        className="text-[var(--wedding-gold)]/70"
                      />
                      <p className="font-serif text-lg italic text-[var(--wedding-cream)]/85">
                        {currentPhoto.caption}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.alt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() => markImageFailed(currentPhoto.id)}
                      className="h-full w-full select-none object-cover"
                    />
                  )}
                  {/* Subtle edge vignette to anchor photo into the burgundy canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240714]/45 via-transparent to-[#240714]/15"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Carousel Caption, Progress & Controls */}
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[var(--wedding-gold)] tabular-nums">
                <span>
                  {padTwoDigits(activeIndex + 1)} / {padTwoDigits(photos.length)}
                </span>
                <span aria-hidden="true" className="text-[var(--wedding-gold)]/45">
                  ·
                </span>
                <span className="truncate font-serif text-base italic normal-case tracking-wide text-[var(--wedding-cream)]/90">
                  {currentPhoto.caption}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-6 sm:justify-end">
              {/* Minimal Hairline Progress Indicators */}
              <div
                role="tablist"
                aria-label="Select gallery photo"
                className="flex items-center gap-2"
              >
                {photos.map((photo, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                      onClick={() => goToIndex(idx)}
                      className="flex h-10 items-center px-1 cursor-pointer"
                    >
                      <span
                        className={`block h-px transition-all duration-300 ${
                          isActive
                            ? 'w-8 bg-[var(--wedding-gold)]'
                            : 'w-4 bg-[var(--wedding-gold)]/30 hover:bg-[var(--wedding-gold)]/60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Previous / Next Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Previous photo"
                  className="flex h-11 w-11 items-center justify-center border border-[var(--wedding-gold)]/45 text-[var(--wedding-cream)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:bg-[var(--wedding-gold)] hover:text-[#380D20] cursor-pointer"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Next photo"
                  className="flex h-11 w-11 items-center justify-center border border-[var(--wedding-gold)]/45 text-[var(--wedding-cream)] transition-colors duration-200 hover:border-[var(--wedding-gold)] hover:bg-[var(--wedding-gold)] hover:text-[#380D20] cursor-pointer"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
