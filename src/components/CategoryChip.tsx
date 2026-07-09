import React from 'react';

interface CategoryChipProps {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}

export default function CategoryChip({ label, count, active, onClick }: CategoryChipProps) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-sans font-medium transition-all rounded-full border ${
        active
          ? 'bg-brass-100 text-brass-500 border-brass-500 shadow-sm'
          : 'bg-white text-ink-900 border-ink-200 hover:border-brass-500 hover:text-brass-500'
      }`}
    >
      <span>{label}</span>
      {count !== undefined && (
        <span 
          className={`font-mono text-xs px-1.5 py-0.2 rounded-full ${
            active ? 'bg-brass-500/10 text-brass-500' : 'bg-ink-100 text-ink-500'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}
