import React from 'react';
import { Recomendacion } from '../types';
import { AlertTriangle, Info, CheckCircle, Sparkles } from 'lucide-react';

interface RecommendationsPanelProps {
  recommendations: Recomendacion[];
}

export default function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  if (recommendations.length === 0) return null;

  return (
    <div className="glass-panel p-4 rounded-lg flex flex-col gap-3 border border-white/5" id="recommendations-container">
      <div className="flex items-center gap-1.5 border-b border-white/5 pb-2">
        <Sparkles className="w-4 h-4 text-[#D4FF00]" />
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">
          Análisis Financiero de Cátedra (DARKGRID Advisor)
        </h3>
      </div>

      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
        {recommendations.map((rec, idx) => {
          // Color styles based on advisory level
          let icon = <Info className="w-4 h-4 text-[#D4FF00] shrink-0" />;
          let bgClass = 'bg-white/5 border border-white/10';
          let borderAccent = 'border-l-4 border-l-[#D4FF00]';

          if (rec.tipo === 'warning') {
            icon = <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />;
            bgClass = 'bg-rose-950/20 border border-rose-900/20';
            borderAccent = 'border-l-4 border-l-rose-500';
          } else if (rec.tipo === 'success') {
            icon = <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />;
            bgClass = 'bg-emerald-950/20 border border-emerald-900/20';
            borderAccent = 'border-l-4 border-l-emerald-500';
          }

          return (
            <div
              key={idx}
              id={`recommendation-item-${idx}`}
              className={`p-3 rounded text-left flex gap-3 ${bgClass} ${borderAccent}`}
            >
              <div className="mt-0.5">{icon}</div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-white">{rec.mensaje}</span>
                <p className="text-[10px] text-white/70 leading-relaxed font-light">{rec.detalle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
