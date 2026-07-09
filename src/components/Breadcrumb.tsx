import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  items: Array<{ label: string; onClick?: () => void }>;
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs md:text-sm text-ink-500 font-sans">
      <button 
        onClick={() => items[0]?.onClick?.()}
        className="flex items-center hover:text-green-900 transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
      </button>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-3.5 h-3.5 text-ink-200" />
          {index === items.length - 1 ? (
            <span className="font-semibold text-green-900 truncate max-w-[200px] md:max-w-[400px]" aria-current="page">
              {item.label}
            </span>
          ) : (
            <button
              onClick={item.onClick}
              className="hover:text-green-900 transition-colors truncate max-w-[150px] md:max-w-[250px]"
            >
              {item.label}
            </button>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
