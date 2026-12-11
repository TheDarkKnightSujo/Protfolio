import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Stats() {
  return (
    <section className="w-full border-y border-slate-200/90 bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200">
        {portfolioData.stats.map(({ label, value, subtext, highlight }, index) => (
          <div key={label} className={index === 0 ? "flex flex-col pt-3 md:pt-0" : "flex flex-col pt-3 md:pt-0 md:pl-6"}>
            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">{label}</span>
            <span className={"font-display text-2xl lg:text-3xl font-bold tracking-tight mt-1 " + (highlight ? "text-brand-700" : "text-slate-900")}>{value}</span>
            <span className="text-xs text-slate-500 mt-0.5">{subtext}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
