import React from 'react';
import { Layers } from 'lucide-react';

export default function BrandLogo({ size = 'md', dark = false }) {
  const iconBox = size === 'lg' ? 'w-11 h-11 rounded-xl' : 'w-9 h-9 rounded-lg';
  const iconSize = size === 'lg' ? 24 : 20;
  const textSize = size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-indigo-600 flex items-center justify-center shadow-sm shadow-indigo-600/30`}
      >
        <Layers size={iconSize} className="text-white" strokeWidth={2.2} />
      </div>
      <span
        className={`${textSize} font-bold tracking-tight ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        Sync<span className="text-indigo-600">Space</span>
      </span>
    </div>
  );
}

