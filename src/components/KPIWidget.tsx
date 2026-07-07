import React from 'react';
import { CalculatedResults } from '../types';
import { formatCurrency } from '../utils';
import { DollarSign, Percent, TrendingUp, Users, BookOpen } from 'lucide-react';

interface KPIWidgetProps {
  results: CalculatedResults;
  expectedAlumnos: number;
  currency?: 'ARS' | 'USD';
}

export default function KPIWidget({ results, expectedAlumnos, currency = 'ARS' }: KPIWidgetProps) {
  const isHealthyMargin = results.margenReal >= 30;
  const isLowMargin = results.margenReal < 15;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3" id="kpi-scorecard">
      {/* Recommended Price Card */}
      <div className="glass-panel p-4 rounded flex flex-col gap-1 relative overflow-hidden group hover:border-[#D4FF00]/40 transition-all shadow-lg">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Precio Sugerido</span>
          <div className="text-[#D4FF00] bg-[#D4FF00]/10 p-1 rounded">
            <DollarSign className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex flex-col mt-1">
          <span className="text-xl md:text-2xl font-black text-[#D4FF00] tracking-tight">
            {formatCurrency(results.precioRecomendado, currency)}
          </span>
          <span className="text-[9px] text-white/40 mt-0.5">Precio de venta sugerido (neto)</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4FF00]/30 group-hover:bg-[#D4FF00] transition-colors" />
      </div>

      {/* Margin Card */}
      <div className="glass-panel p-4 rounded flex flex-col gap-1 relative overflow-hidden group hover:border-white/20 transition-all shadow-lg">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Margen Real</span>
          <div className={`p-1 rounded ${
            isHealthyMargin 
              ? 'text-emerald-400 bg-emerald-500/10' 
              : isLowMargin 
              ? 'text-rose-400 bg-rose-500/10' 
              : 'text-[#D4FF00] bg-[#D4FF00]/10'
          }`}>
            <Percent className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex flex-col mt-1">
          <span className={`text-xl md:text-2xl font-black tracking-tight ${
            isHealthyMargin 
              ? 'text-emerald-400' 
              : isLowMargin 
              ? 'text-rose-400' 
              : 'text-[#D4FF00]'
          }`}>
            {results.margenReal.toFixed(1)}%
          </span>
          <span className="text-[9px] text-white/40 mt-0.5">Margen operativo neto esperado</span>
        </div>
        <div className={`absolute bottom-0 left-0 right-0 h-0.5 transition-colors ${
          isHealthyMargin ? 'bg-emerald-500/50 group-hover:bg-emerald-400' : 'bg-rose-500/50 group-hover:bg-rose-400'
        }`} />
      </div>

      {/* Total Cost Card */}
      <div className="glass-panel p-4 rounded flex flex-col gap-1 relative overflow-hidden group hover:border-white/20 transition-all shadow-lg">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Costo Total</span>
          <div className="text-white/60 bg-white/5 p-1 rounded">
            <TrendingUp className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex flex-col mt-1">
          <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
            {formatCurrency(results.costoTotal, currency)}
          </span>
          <span className="text-[9px] text-white/40 mt-0.5">
            Fijo: {formatCurrency(results.costoFijo, currency)} | Var: {formatCurrency(results.costoVariableTotal, currency)}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 group-hover:bg-white/30 transition-colors" />
      </div>

      {/* Total Profit Card */}
      <div className="glass-panel p-4 rounded flex flex-col gap-1 relative overflow-hidden group hover:border-white/20 transition-all shadow-lg">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Ganancia Total</span>
          <div className="text-emerald-400 bg-emerald-500/10 p-1 rounded">
            <TrendingUp className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex flex-col mt-1">
          <span className={`text-xl md:text-2xl font-bold tracking-tight ${results.gananciaTotal >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {formatCurrency(results.gananciaTotal, currency)}
          </span>
          <span className="text-[9px] text-white/40 mt-0.5">
            ROI: {results.rentabilidad.toFixed(0)}% | {formatCurrency(results.gananciaPorAlumno, currency)}/al.
            {!!results.costoUniversidadTotal && (
              <span className="block text-amber-400 font-medium mt-0.5">
                Universidad (30%): -{formatCurrency(results.costoUniversidadTotal, currency)}
              </span>
            )}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500/10 group-hover:bg-emerald-400/30 transition-colors" />
      </div>

      {/* Break Even and Unit costs */}
      <div className="col-span-2 md:col-span-4 grid grid-cols-3 gap-3">
        <div className="bg-black/30 p-2.5 rounded border border-white/5 text-center flex flex-col justify-center items-center">
          <span className="text-[9px] font-medium text-white/40 uppercase">Punto de Equilibrio</span>
          <span className="text-xs font-bold text-white mt-1 flex items-center gap-1">
            <Users className="w-3 h-3 text-[#D4FF00]" />
            {results.breakEvenAlumnos} alumnos
          </span>
        </div>
        <div className="bg-black/30 p-2.5 rounded border border-white/5 text-center flex flex-col justify-center items-center">
          <span className="text-[9px] font-medium text-white/40 uppercase">Costo Unitario por Alumno</span>
          <span className="text-xs font-bold text-white mt-1">
            {formatCurrency(results.costoPorAlumno, currency)}
          </span>
        </div>
        <div className="bg-black/30 p-2.5 rounded border border-white/5 text-center flex flex-col justify-center items-center">
          <span className="text-[9px] font-medium text-white/40 uppercase">Costo por Hora Académica</span>
          <span className="text-xs font-bold text-white mt-1 flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-white/30" />
            {formatCurrency(results.costoPorHora, currency)}/h
          </span>
        </div>
      </div>
    </div>
  );
}
