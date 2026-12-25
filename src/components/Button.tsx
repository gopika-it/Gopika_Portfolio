import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

type ButtonVariant = 'primary' | 'outline' | 'inverse' | 'outline-inverse';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-burgundy text-cream border border-burgundy hover:bg-burgundy-dark hover:border-burgundy-dark',
  outline:
    'bg-transparent text-burgundy border border-burgundy hover:bg-burgundy hover:text-cream',
  inverse:
    'bg-cream text-burgundy border border-cream hover:bg-cream-deep hover:border-cream-deep',
  'outline-inverse':
    'bg-transparent text-cream border border-cream/65 hover:bg-cream hover:text-burgundy hover:border-cream',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-mono font-medium uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer min-h-[48px] select-none';

interface EditorialLinkButtonProps {
  to: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

export function EditorialLinkButton({
  to,
  variant = 'primary',
  className = '',
  children,
}: EditorialLinkButtonProps) {
  return (
    <motion.span className="inline-flex" whileTap={{ scale: 0.985 }}>
      <Link to={to} className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}>
        {children}
      </Link>
    </motion.span>
  );
}

interface EditorialExternalButtonProps {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

export function EditorialExternalButton({
  href,
  variant = 'outline',
  className = '',
  children,
}: EditorialExternalButtonProps) {
  return (
    <motion.span className="inline-flex" whileTap={{ scale: 0.985 }}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}
      >
        {children}
      </a>
    </motion.span>
  );
}

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function EditorialButton({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...rest
}: EditorialButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
