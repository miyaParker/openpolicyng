'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import Breadcrumb from '../../components/Breadcrumb';
import NigeriaMap from '../../components/NigeriaMap';

export default function MapPage() {
  const router = useRouter();

  return (
    <div className="space-y-6 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <Breadcrumb
          items={[
            { label: 'Archive Home', onClick: () => router.push('/') },
            { label: 'Subnational Map Adaptation' },
          ]}
        />
      </div>
      <NigeriaMap onSelectPolicyState={(query) => router.push(`/database?q=${encodeURIComponent(query)}`)} />
    </div>
  );
}
