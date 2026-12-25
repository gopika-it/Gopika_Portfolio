import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const [showIntro, setShowIntro] = useState(() => !prefersReduced);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    if (!showIntro) return;
    const timer = window.setTimeout(() => setShowIntro(false), 680);
    return () => window.clearTimeout(timer);
  }, [showIntro]);

  return (
    <div className="flex min-h-svh flex-col bg-cream text-ink">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Brief editorial cover transition on first load */}
      <AnimatePresence>
        {showIntro && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center bg-burgundy text-cream"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="text-center"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cream-muted">
                Editorial Portfolio
              </p>
              <p className="mt-2 font-serif text-4xl italic font-bold tracking-tight sm:text-5xl">
                Gopika S
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
