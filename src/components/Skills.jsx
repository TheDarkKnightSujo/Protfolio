import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="max-w-6xl mx-auto px-6 lg:px-12 py-16 flex flex-col gap-8" id="skills">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-brand-800 bg-brand-50 border border-brand-200 px-2.5 py-0.5 rounded font-medium">04 // CAPABILITIES</span>
        <h2 className="font-display text-xl font-bold text-slate-900">What I work with</h2>
      </div>
      {/* Systems Layer Pipeline Diagram */}
      <div className="p-5 rounded-xl bg-white border border-slate-200/90 shadow-sm overflow-x-auto">
        <div className="min-w-[640px] flex items-center justify-between gap-3">
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex-1">
            <span className="font-mono text-[10px] text-slate-500 block">LAYER 01</span>
            <span className="font-display text-sm font-semibold text-slate-800 mt-0.5 block">Frontend</span>
            <span className="font-mono text-[11px] text-brand-700 mt-1 block">React • TS • Tailwind</span>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-sm">arrow_forward</span>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex-1">
            <span className="font-mono text-[10px] text-slate-500 block">LAYER 02</span>
            <span className="font-display text-sm font-semibold text-slate-800 mt-0.5 block">Backend</span>
            <span className="font-mono text-[11px] text-brand-700 mt-1 block">FastAPI • Node • Express</span>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-sm">arrow_forward</span>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex-1">
            <span className="font-mono text-[10px] text-slate-500 block">LAYER 03</span>
            <span className="font-display text-sm font-semibold text-slate-800 mt-0.5 block">Data</span>
            <span className="font-mono text-[11px] text-brand-700 mt-1 block">PostgreSQL • PostGIS • Redis</span>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-sm">arrow_forward</span>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex-1">
            <span className="font-mono text-[10px] text-slate-500 block">LAYER 04</span>
            <span className="font-display text-sm font-semibold text-slate-800 mt-0.5 block">AI + APIs</span>
            <span className="font-mono text-[11px] text-brand-700 mt-1 block">Groq • Gemini • ORS</span>
          </div>
        </div>
      </div>
      {/* Categorized Tech Stack Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {portfolioData.skillCategories.map(({ category, icon, skills }) => (
          <div key={category} className="p-5 rounded-xl bg-white border border-slate-200/90 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-brand-700 text-[18px]" aria-hidden="true">{icon}</span>
              <h3 className="font-display text-sm font-semibold text-slate-800">{category}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map(skill => (
                <span key={skill} className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 font-mono text-[11px] text-slate-700">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
