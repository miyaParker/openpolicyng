import type { Metadata } from 'next';
import React from 'react';
import { PoliciesProvider } from '../context/PoliciesContext';
import SiteHeader from '../components/SiteHeader';
import FullScreenFooter from '../components/FullScreenFooter';
import PageCanvas from '../components/PageCanvas';
import { neueMontreal } from '../fonts/neue-montreal';
import { anton } from '../fonts/display';
import './globals.css';

export const metadata: Metadata = {
  title: 'OpenPolicy NG',
  description:
    "A searchable, verified public gazette database of official Nigerian government policies, structured with plain-language summaries.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${neueMontreal.variable} ${anton.variable}`}>
      <body className="text-ink-900 selection:bg-grass-100 selection:text-green-900">
        <PoliciesProvider>
          <PageCanvas>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <FullScreenFooter />
          </PageCanvas>
        </PoliciesProvider>
      </body>
    </html>
  );
}
