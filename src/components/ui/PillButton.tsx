import Link from 'next/link';
import React from 'react';
import { ArrowRight } from 'lucide-react';

type PillButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'dark' | 'light' | 'grass';
  icon?: boolean;
  type?: 'button' | 'submit';
  className?: string;
};

const VARIANT_CLASSES: Record<NonNullable<PillButtonProps['variant']>, string> = {
  dark: 'bg-green-900 hover:bg-green-700 text-white',
  light: 'bg-white hover:bg-canvas-mint text-ink-900 border border-ink-900/10',
  grass: 'bg-grass-500 hover:bg-grass-600 text-white',
};

const BASE =
  'inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-sans font-bold text-sm transition-colors';

export default function PillButton({
  children,
  href,
  onClick,
  variant = 'dark',
  icon = true,
  type = 'button',
  className = '',
}: PillButtonProps) {
  const classes = `${BASE} ${VARIANT_CLASSES[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight className="w-4 h-4" />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
