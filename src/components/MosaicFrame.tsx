import { motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface MosaicFrameProps {
  variant?: 'hero' | 'about';
  imageSrc?: string;
  imageAlt?: string;
  imagePositionClass?: string;
  caption?: string;
  subcaption?: string;
  className?: string;
}

/**
 * Architectural Square Grid Mosaic frame inspired directly by the reference image.
 * When imageSrc is provided, solid tiles frame the corners and open wall areas
 * without covering the subject's face.
 */
const HERO_FILLED_PHOTO = new Set([0, 4, 9, 14, 19, 24, 28, 29]);
const ABOUT_FILLED_PHOTO = new Set([0, 3, 4, 9, 14, 19, 23, 24, 28, 29]);

const HERO_FILLED_FALLBACK = new Set([0, 3, 5, 11, 14, 15, 18, 22, 24, 29]);
const ABOUT_FILLED_FALLBACK = new Set([0, 1, 5, 6, 12, 17, 19, 20, 23, 24, 27, 29]);

export function MosaicFrame({
  variant = 'hero',
  imageSrc,
  imageAlt,
  imagePositionClass,
  caption = 'PORTRAIT PLACEHOLDER',
  subcaption = 'Gopika S · B.Tech IT',
  className = '',
}: MosaicFrameProps) {
  const prefersReduced = useReducedMotion();
  const isHero = variant === 'hero';
  const hasPhoto = Boolean(imageSrc);
  const filledSet = hasPhoto
    ? isHero
      ? HERO_FILLED_PHOTO
      : ABOUT_FILLED_PHOTO
    : isHero
      ? HERO_FILLED_FALLBACK
      : ABOUT_FILLED_FALLBACK;
  const cells = Array.from({ length: 30 }, (_, i) => i);

  return (
    <div
      className={`relative overflow-hidden select-none border ${
        isHero
          ? 'border-burgundy bg-cream-deep'
          : 'border-cream/25 bg-burgundy-dark'
      } ${className}`}
      {...(hasPhoto
        ? {}
        : {
            role: 'img',
            'aria-label': `Portrait placeholder frame for ${subcaption} with editorial square mosaic grid`,
          })}
    >
      {hasPhoto ? (
        <>
          <img
            src={imageSrc}
            alt={imageAlt ?? subcaption}
            loading={isHero ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover contrast-[1.03] saturate-[0.92] sepia-[0.05] ${
              imagePositionClass ?? (isHero ? 'object-[28%_18%]' : 'object-[50%_28%]')
            }`}
          />
          {/* Subtle palette harmony vignette so photo blends seamlessly into cream & burgundy */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              isHero
                ? 'bg-[radial-gradient(circle_at_35%_35%,transparent_48%,rgba(74,13,14,0.16)_100%)]'
                : 'bg-[radial-gradient(circle_at_35%_35%,transparent_42%,rgba(47,6,7,0.34)_100%)]'
            }`}
          />
        </>
      ) : (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center ${
            isHero
              ? 'bg-[radial-gradient(circle_at_50%_40%,#f7f3e7_0%,#e3dac2_72%,#d6cab0_100%)]'
              : 'bg-[radial-gradient(circle_at_50%_45%,#681719_0%,#4a0d0e_60%,#2f0607_100%)]'
          }`}
        >
          <div
            className={`mb-3 font-mono text-[10px] uppercase tracking-[0.26em] ${
              isHero ? 'text-burgundy/70' : 'text-cream/70'
            }`}
          >
            {caption}
          </div>
          <div
            className={`font-serif italic font-extrabold leading-none tracking-tight ${
              isHero
                ? 'text-[clamp(4.5rem,9vw,7.5rem)] text-burgundy'
                : 'text-[clamp(4rem,8vw,6.8rem)] text-cream'
            }`}
          >
            GS
          </div>
          <div
            className={`mt-3 h-px w-14 ${isHero ? 'bg-burgundy/50' : 'bg-cream/40'}`}
          />
          <div
            className={`mt-3 font-mono text-[10px] uppercase tracking-[0.18em] ${
              isHero ? 'text-ink-muted' : 'text-cream-muted'
            }`}
          >
            {subcaption}
          </div>
        </div>
      )}

      {/* Signature 5x6 architectural square grid overlay from reference image */}
      <div
        aria-hidden="true"
        className="relative z-10 grid h-full w-full grid-cols-5 grid-rows-6"
      >
        {cells.map((idx) => {
          const isFilled = filledSet.has(idx);
          return (
            <motion.div
              key={idx}
              className={`border-[0.5px] transition-colors duration-300 ${
                isHero
                  ? isFilled
                    ? 'border-burgundy-dark/70 bg-burgundy'
                    : hasPhoto
                      ? 'border-burgundy/28 bg-transparent'
                      : 'border-burgundy/25 bg-transparent hover:bg-burgundy/10'
                  : isFilled
                    ? 'border-burgundy-dark/70 bg-burgundy'
                    : hasPhoto
                      ? 'border-burgundy-dark/35 bg-transparent'
                      : 'border-cream/18 bg-transparent hover:bg-cream/8'
              }`}
              initial={prefersReduced || !isFilled ? false : { scale: 0.92, opacity: 0 }}
              whileInView={prefersReduced || !isFilled ? undefined : { scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: (idx % 5) * 0.05 + Math.floor(idx / 5) * 0.03,
                ease: EDITORIAL_EASE,
              }}
            />
          );
        })}
      </div>

      {/* Show corner placeholder badge only when no real photo is provided */}
      {!hasPhoto && (
        <div
          className={`pointer-events-none absolute bottom-3 left-3 z-20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
            isHero
              ? 'border border-burgundy/30 bg-cream/92 text-burgundy'
              : 'border border-cream/30 bg-burgundy-dark/92 text-cream'
          }`}
        >
          Replace with Photo
        </div>
      )}
    </div>
  );
}
