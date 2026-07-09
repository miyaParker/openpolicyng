'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import React, { useMemo } from 'react';
import { usePolicies } from '../../../context/PoliciesContext';
import Breadcrumb from '../../../components/Breadcrumb';
import StatusBadge from '../../../components/StatusBadge';
import PdfViewer from '../../../components/PdfViewer';
import { Download } from 'lucide-react';
import { tintForIndex } from '../../../lib/cardTints';

export default function PolicyDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { policies, downloadGazette } = usePolicies();

  const policy = policies.find((p) => p.id === params.id);

  const relatedPolicies = useMemo(() => {
    if (!policy) return [];
    return policies
      .filter((p) => p.id !== policy.id && (p.sector === policy.sector || p.agency === policy.agency))
      .slice(0, 3);
  }, [policies, policy]);

  if (policies.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-ink-500 font-mono text-sm">
        Loading archive…
      </div>
    );
  }

  if (!policy) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6 text-center py-16">
        <h1 className="font-display font-bold text-xl text-ink-900">Policy record not found</h1>
        <p className="text-sm text-ink-500">This gazette reference does not exist in the current registry.</p>
        <Link href="/database" className="inline-block text-sm font-mono font-bold text-green-900 hover:text-brass-500 underline">
          Return to the archive
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pb-16 space-y-6 animate-fade-in">
      <Breadcrumb
        items={[
          { label: 'Archive Home', onClick: () => router.push('/') },
          { label: 'Database Archive', onClick: () => router.back() },
          { label: policy.sector, onClick: () => router.push(`/database?sectors=${encodeURIComponent(policy.sector)}`) },
          { label: policy.title },
        ]}
      />

      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-green-900 hover:text-brass-500 transition-colors uppercase"
      >
        ← Back to document listing
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-9 space-y-6">
          <div className="bg-canvas-yellow p-6 rounded-2xl relative">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold uppercase text-ink-500">
                <span>{policy.referenceCode}</span>
                <span className="text-ink-200">•</span>
                <span>{policy.sector} Corridor</span>
              </div>

              <h1 className="font-headline uppercase text-2xl md:text-4xl text-ink-900 leading-[1.05] tracking-tight">
                {policy.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <StatusBadge status={policy.status} size="md" />
                <span className="text-xs font-mono text-ink-500">
                  Authenticated: <span className="font-bold text-ink-900">{policy.verifiedDate}</span>
                </span>
              </div>
            </div>
          </div>

          <PdfViewer policy={policy} onDownload={() => downloadGazette(policy)} />
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-canvas-sky p-5 rounded-2xl space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold border-b border-ink-900/10 pb-2">
              Issuing Authority
            </h4>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white text-grass-600 flex items-center justify-center font-display font-bold text-sm">
                  {policy.agency}
                </div>
                <div>
                  <span className="font-display font-semibold text-sm block leading-tight text-ink-900">
                    {policy.agency}
                  </span>
                  <span className="text-[10px] font-mono text-ink-500 tracking-wider">
                    FED_DEPT_NIGERIA
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-ink-500">
                {policy.agencyFullName} is the primary constitutional authority charged with policy oversight, enforcement, and compliance reporting in this corridor.
              </p>

              <div className="pt-2 grid grid-cols-2 gap-2 text-[10px] font-mono border-t border-ink-900/10">
                <div>
                  <span className="block text-ink-500 uppercase font-bold">Issued Year</span>
                  <span className="block text-ink-900 text-xs font-semibold mt-0.5">{policy.year}</span>
                </div>
                <div>
                  <span className="block text-ink-500 uppercase font-bold">Archive Index</span>
                  <span className="block text-ink-900 text-xs font-semibold mt-0.5">#{policy.id.slice(0, 5).toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-canvas-blush p-5 rounded-2xl text-center space-y-3.5">
            <div className="w-10 h-10 rounded-full bg-white text-brass-500 flex items-center justify-center mx-auto">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-mono text-lg font-extrabold text-brass-500">
                {policy.downloadCount.toLocaleString()}
              </span>
              <span className="block font-sans text-xs text-ink-500 uppercase tracking-wider font-semibold mt-0.5">
                Statutory Downloads
              </span>
            </div>
            <button
              onClick={() => downloadGazette(policy)}
              className="w-full bg-brass-500 hover:bg-brass-500/95 text-white py-2.5 font-sans font-bold text-xs uppercase rounded-full transition-colors tracking-wide flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Raw Gazette (.txt)</span>
            </button>
            <span className="block text-[9px] font-mono text-ink-500 italic">
              Reproduction matches FGN Gazette rules.
            </span>
          </div>

          {relatedPolicies.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold border-b border-ink-900/10 pb-2">
                Related Policies
              </h4>
              <div className="space-y-3">
                {relatedPolicies.map((p, idx) => (
                  <Link
                    key={p.id}
                    href={`/policy/${p.id}`}
                    className={`block ${tintForIndex(idx)} hover:shadow-md p-4 rounded-2xl cursor-pointer transition-all`}
                  >
                    <span className="font-mono text-[9px] font-bold text-brass-500 uppercase tracking-widest">{p.agency} · {p.year}</span>
                    <h5 className="font-display font-semibold text-sm text-ink-900 mt-1 leading-tight line-clamp-2 hover:text-grass-600 transition-colors">
                      {p.title}
                    </h5>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
