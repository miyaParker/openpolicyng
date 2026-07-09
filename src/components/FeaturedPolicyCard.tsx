import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Policy } from '../types';

interface FeaturedPolicyCardProps {
  policy: Policy;
  onClick: () => void;
  tintClassName?: string;
  searchQuery?: string;
}

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default function FeaturedPolicyCard({
  policy,
  onClick,
  tintClassName = 'bg-cream-600',
  searchQuery = '',
}: FeaturedPolicyCardProps) {
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <mark key={i} className="bg-white text-green-900 font-semibold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  const metaRows: [string, string][] = [
    ['Reference', policy.referenceCode],
    ['Agency', policy.agency],
    ['Year', String(policy.year)],
    ['Downloads', policy.downloadCount.toLocaleString()],
  ];

  return (
    <div
      onClick={onClick}
      className={`group ${tintClassName} rounded-2xl p-6 min-h-[440px] flex flex-col justify-between cursor-pointer transition-all duration-200 hover:shadow-lg hover:shadow-ink-900/5`}
    >
      <div className="space-y-6">
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-green-900/20 font-mono text-[10px] font-bold uppercase tracking-widest text-green-900">
          {policy.status}
        </span>

        <div className="space-y-2.5 font-mono text-xs">
          {metaRows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4">
              <span className="text-green-900/50 uppercase">{label}</span>
              <span className="font-bold text-green-900 text-right">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-display font-bold text-lg leading-snug text-green-900">
          {highlightText(policy.title, searchQuery)}
        </h3>
        <p className="text-sm leading-relaxed text-green-900/70 line-clamp-3">
          {highlightText(policy.summary, searchQuery)}
        </p>
        <div className="flex items-center justify-end gap-1 text-xs font-mono font-bold text-green-900 underline underline-offset-4 decoration-green-900/30 group-hover:decoration-green-900 transition-colors">
          <span>View Policy</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
