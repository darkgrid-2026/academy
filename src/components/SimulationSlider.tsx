import React, { useState, useEffect } from 'react';
import { PricingTraining, ScenarioComparison } from '../types';
import { calculatePricing, calculateScenarios, formatCurrency } from '../utils';
import { Sliders, Users, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface SimulationSliderProps {
  training: PricingTraining;
  currency?: 'ARS' | 'USD';
}

export default function SimulationSlider({ training, currency = 'ARS' }: SimulationSliderProps) {
  const [customAlumnos, setCustomAlumnos] = useState(training.datosGenerales.alumnosEsperados);
  
  // Re-sync with selected course changes
  useEffect(() => {
    setCustomAlumnos(training.datosGenerales.alumnosEsperados);
  }, [training]);

  // Calculate stats for the custom headcount
  const customResults = calculatePricing(training, customAlumnos);
  const scenarios = calculateScenarios(training);

  // Identify scenario types for comparison
  const minAlumnos = training.datosGenerales.alumnosMinimo;
  const expectedAlumnos = training.datosGenerales.alumnosEsperados;
  const maxAlumnos = training.datosGenerales.alumnosMaximo;

  return (
    <div className="glass-panel p-4 rounded-lg flex flex-col gap-4 border border-white/5" id="simulation-panel">
      {/* Simulation Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-[#D4FF00]" />
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Simulador Comercial en Tiempo Real</h3>
        </div>
        <span className="text-[10px] bg-[#D4FF00]/10 text-[#D4FF00] px-2 py-0.5 rounded font-bold">
          Precio Sugerido: {formatCurrency(customResults.precioRecomendado, currency)}
        </span>
      </div>

      {/* Slider Controls */}
      <div className="bg-black/30 p-3.5 rounded border border-white/5 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <label className="text-xs font-semibold text-white/80 flex items-center gap-1">
            <Users className="w-4 h-4 text-white/50" />
            Cantidad de Alumnos Simulados:
          </label>
          <span className="text-sm font-black text-[#D4FF00] bg-black/40 px-2.5 py-1 rounded">
            {customAlumnos} alumnos
          </span>
        </div>

        <input
          id="simulation-range-input"
          type="range"
          min="1"
          max={Math.max(50, maxAlumnos * 1.5)}
          value={customAlumnos}
          onChange={(e) => setCustomAlumnos(parseInt(e.target.value) || 1)}
          className="w-full accent-[#D4FF00] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
        />

        {/* Quick Headcount presets requested: 8, 10, 15, 20, 30, 50 */}
        <div className="flex justify-between items-center gap-1">
          <span className="text-[9px] text-white/30">Quick:</span>
          <div className="flex flex-wrap gap-1">
            {[8, 10, 15, 20, 30, 50].map((num) => (
              <button
                key={num}
                id={`btn-preset-al-${num}`}
                onClick={() => setCustomAlumnos(num)}
                className={`text-[10px] px-2 py-1 rounded border transition-colors cursor-pointer ${
                  customAlumnos === num
                    ? 'bg-[#D4FF00] text-black border-[#D4FF00] font-bold'
                    : 'bg-black/40 text-white/70 border-white/10 hover:border-white/30'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Simulated Outcomes */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-black/40 p-2.5 rounded text-center border border-white/5">
          <span className="text-[9px] text-white/40 block uppercase font-medium">Margen Real</span>
          <span className={`text-sm font-black mt-1 block ${
            customResults.margenReal >= training.variablesFinancieras.margenDeseado
              ? 'text-emerald-400'
              : customResults.margenReal >= training.variablesFinancieras.rentabilidadMinima
              ? 'text-yellow-300'
              : 'text-rose-400'
          }`}>
            {customResults.margenReal.toFixed(1)}%
          </span>
        </div>
        <div className="bg-black/40 p-2.5 rounded text-center border border-white/5">
          <span className="text-[9px] text-white/40 block uppercase font-medium">Costo Total</span>
          <span className="text-sm font-bold text-white mt-1 block">
            {formatCurrency(customResults.costoTotal, currency)}
          </span>
        </div>
        <div className="bg-black/40 p-2.5 rounded text-center border border-white/5">
          <span className="text-[9px] text-white/40 block uppercase font-medium">Ganancia Total</span>
          <span className={`text-sm font-black mt-1 block ${customResults.gananciaTotal >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {formatCurrency(customResults.gananciaTotal, currency)}
          </span>
        </div>
      </div>

      {/* Comparative Scenarios Matrix (Conservador, Esperado, Optimista) */}
      <div className="flex flex-col gap-2 mt-2">
        <h4 className="text-[10px] font-bold text-white/60 uppercase tracking-wider">Matriz de Escenarios Comparativos</h4>
        <div className="overflow-x-auto rounded border border-white/10">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-black/45 text-white/60 border-b border-white/10 text-[10px] uppercase">
                <th className="p-2 font-semibold">Escenario</th>
                <th className="p-2 text-center font-semibold">Alumnos</th>
                <th className="p-2 text-right font-semibold">Costo Total</th>
                <th className="p-2 text-right font-semibold">Utilidad</th>
                <th className="p-2 text-right font-semibold">Margen</th>
                <th className="p-2 text-center font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[#181819]/50">
              {/* Conservative */}
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-2 font-medium text-rose-300">Conservador (Mín.)</td>
                <td className="p-2 text-center font-bold text-white">{minAlumnos}</td>
                <td className="p-2 text-right text-white/70">
                  {formatCurrency(calculatePricing(training, minAlumnos).costoTotal, currency)}
                </td>
                <td className="p-2 text-right font-bold text-white">
                  {formatCurrency(scenarios.find(s => s.alumnos === minAlumnos)?.gananciaTotal || 0, currency)}
                </td>
                <td className="p-2 text-right text-white/80">
                  {(scenarios.find(s => s.alumnos === minAlumnos)?.margen || 0).toFixed(0)}%
                </td>
                <td className="p-2 text-center">
                  {scenarios.find(s => s.alumnos === minAlumnos)?.factible === 'Viable' ? (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[9px] font-bold">Viable</span>
                  ) : scenarios.find(s => s.alumnos === minAlumnos)?.factible === 'Riesgo' ? (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-yellow-500/10 text-yellow-300 rounded text-[9px] font-bold">Riesgo</span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-rose-500/10 text-rose-400 rounded text-[9px] font-bold">No Viable</span>
                  )}
                </td>
              </tr>

              {/* Expected */}
              <tr className="hover:bg-white/5 bg-[#D4FF00]/5 transition-colors">
                <td className="p-2 font-bold text-[#D4FF00]">Esperado (Meta)</td>
                <td className="p-2 text-center font-bold text-[#D4FF00]">{expectedAlumnos}</td>
                <td className="p-2 text-right text-[#D4FF00]/80">
                  {formatCurrency(calculatePricing(training, expectedAlumnos).costoTotal, currency)}
                </td>
                <td className="p-2 text-right font-bold text-[#D4FF00]">
                  {formatCurrency(scenarios.find(s => s.alumnos === expectedAlumnos)?.gananciaTotal || 0, currency)}
                </td>
                <td className="p-2 text-right font-bold text-[#D4FF00]">
                  {(scenarios.find(s => s.alumnos === expectedAlumnos)?.margen || 0).toFixed(0)}%
                </td>
                <td className="p-2 text-center">
                  {scenarios.find(s => s.alumnos === expectedAlumnos)?.factible === 'Viable' ? (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[9px] font-bold">Viable</span>
                  ) : scenarios.find(s => s.alumnos === expectedAlumnos)?.factible === 'Riesgo' ? (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-yellow-500/10 text-yellow-300 rounded text-[9px] font-bold">Riesgo</span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-rose-500/10 text-rose-400 rounded text-[9px] font-bold">No Viable</span>
                  )}
                </td>
              </tr>

              {/* Optimistic */}
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-2 font-medium text-emerald-300">Optimista (Máx.)</td>
                <td className="p-2 text-center font-bold text-white">{maxAlumnos}</td>
                <td className="p-2 text-right text-white/70">
                  {formatCurrency(calculatePricing(training, maxAlumnos).costoTotal, currency)}
                </td>
                <td className="p-2 text-right font-bold text-white">
                  {formatCurrency(scenarios.find(s => s.alumnos === maxAlumnos)?.gananciaTotal || 0, currency)}
                </td>
                <td className="p-2 text-right text-white/80">
                  {(scenarios.find(s => s.alumnos === maxAlumnos)?.margen || 0).toFixed(0)}%
                </td>
                <td className="p-2 text-center">
                  {scenarios.find(s => s.alumnos === maxAlumnos)?.factible === 'Viable' ? (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[9px] font-bold">Viable</span>
                  ) : scenarios.find(s => s.alumnos === maxAlumnos)?.factible === 'Riesgo' ? (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-yellow-500/10 text-yellow-300 rounded text-[9px] font-bold">Riesgo</span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-rose-500/10 text-rose-400 rounded text-[9px] font-bold">No Viable</span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
