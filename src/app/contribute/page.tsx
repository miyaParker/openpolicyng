'use client';

import React from 'react';
import ContributeWorkspace from '../../components/ContributeWorkspace';

export default function ContributePage() {
  return (
    <ContributeWorkspace
      onSubmitSuccess={(ticket) => {
        console.log('Contribution ticket submitted:', ticket);
      }}
    />
  );
}
