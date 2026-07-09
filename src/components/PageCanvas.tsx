'use client';

import { usePathname } from 'next/navigation';
import React from 'react';
import { canvasClass } from '../lib/pageCanvas';

export default function PageCanvas({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div className={`min-h-screen flex flex-col transition-colors ${canvasClass(pathname)}`}>{children}</div>;
}
