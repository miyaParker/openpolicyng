import React from 'react';
import { Policy } from '../types';
import StatusBadge from './StatusBadge';
import { Calendar, ArrowRight } from 'lucide-react';
import { tintForString } from '../lib/cardTints';

interface PolicyCardProps {
  policy: Policy;
  searchQuery?: string;
  onClick: () => void;
  onDownloadClick?: (e: React.MouseEvent) => void;
  tintClassName?: string;
  key?: string | number;
}

export default function PolicyCard({
  policy,
  searchQuery = '',
  onClick,
  onDownloadClick,
  tintClassName
}: PolicyCardProps) {
  // Utility function to highlight matched search terms in brass
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <mark key={i} className="bg-grass-100 text-green-900 font-semibold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  function escapeRegExp(string: string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  return (
    <div
      onClick={onClick}
      className={`group relative ${tintClassName || tintForString(policy.id)} hover:shadow-lg hover:shadow-ink-900/5 p-5 md:p-6 rounded-2xl cursor-pointer transition-all duration-200 flex flex-col justify-between`}
    >
      <div>
        {/* Meta Line - Mono font */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono font-medium tracking-wider text-ink-500 uppercase">
          <span>{policy.referenceCode}</span>
          <span className="text-ink-200">•</span>
          <span>{policy.agency}</span>
          <span className="text-ink-200">•</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-ink-500" />
            {policy.year}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-2.5 text-[17px] md:text-[19px] font-display font-semibold leading-tight text-ink-900 group-hover:text-grass-600 transition-colors">
          {highlightText(policy.title, searchQuery)}
        </h3>

        {/* Snippet / Description */}
        <p className="mt-3.5 text-sm leading-relaxed text-ink-500 line-clamp-2">
          {highlightText(policy.summary, searchQuery)}
        </p>
      </div>

      {/* Action Line & Footer info */}
      <div className="mt-5 pt-4 border-t border-ink-900/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <StatusBadge status={policy.status} size="sm" />
          <span className="text-[11px] font-mono text-ink-500">
            {policy.subsector}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-green-900 group-hover:text-grass-600 transition-colors">
          <span>VIEW POLICY</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
}
