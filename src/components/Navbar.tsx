import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? 'border-burgundy/25 bg-cream/95 backdrop-blur-sm'
            : 'border-burgundy/15 bg-cream'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex items-baseline gap-2 text-burgundy transition-opacity hover:opacity-80"
            aria-label="Gopika S — Home"
          >
            <span className="font-display text-xl font-bold uppercase tracking-[0.06em]">
              Gopika
            </span>
            <span className="font-serif text-xl italic font-bold">S.</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted sm:inline">
              / Portfolio
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-burgundy font-medium' : 'text-ink-muted hover:text-burgundy'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-burgundy"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden border border-burgundy bg-burgundy px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream transition-colors hover:bg-burgundy-dark sm:inline-flex"
            >
              Let&apos;s Talk
            </Link>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-burgundy/40 text-burgundy transition-colors hover:bg-burgundy hover:text-cream lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="on-burgundy fixed inset-0 z-40 flex flex-col justify-between bg-burgundy px-6 pt-24 pb-10 text-cream lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col border-t border-cream/20">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname === item.to || pathname.startsWith(`${item.to}/`);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35, ease: EDITORIAL_EASE }}
                  >
                    <Link
                      to={item.to}
                      className={`flex items-baseline justify-between border-b border-cream/20 py-4 transition-colors ${
                        isActive ? 'text-cream' : 'text-cream/70 hover:text-cream'
                      }`}
                    >
                      <span className="font-display text-3xl uppercase tracking-wide">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs tracking-widest opacity-70">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-2 font-mono text-xs uppercase tracking-[0.16em] text-cream-muted">
              <p>Gopika S · B.Tech IT</p>
              <p>Tiruppur, Tamil Nadu, India</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
