import React from 'react';

interface StatusBadgeProps {
  status: 'active' | 'superseded' | 'archived';
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const configs = {
    active: {
      bg: 'bg-grass-100',
      text: 'text-grass-600',
      border: 'border-grass-600/20',
      dot: 'bg-grass-500',
      label: 'Active'
    },
    superseded: {
      bg: 'bg-red-50 text-status-superseded',
      text: 'text-status-superseded',
      border: 'border-status-superseded/20',
      dot: 'bg-status-superseded',
      label: 'Superseded'
    },
    archived: {
      bg: 'bg-ink-200/40',
      text: 'text-ink-500',
      border: 'border-ink-200',
      dot: 'bg-ink-500',
      label: 'Archived'
    }
  };

  const config = configs[status];
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${padding} ${config.bg} ${config.text} ${config.border}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      <span>{config.label}</span>
    </span>
  );
}
