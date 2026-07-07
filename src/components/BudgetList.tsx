import React, { useState } from 'react';
import { PricingTraining } from '../types';
import { formatCurrency } from '../utils';
import { Search, Plus, Copy, Trash2, Calendar, Shield } from 'lucide-react';

interface BudgetListProps {
  budgets: PricingTraining[];
  selectedId: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onDuplicate: (budget: PricingTraining) => void;
  onDelete: (id: string) => void;
}

export default function BudgetList({
  budgets,
  selectedId,
  onSelect,
  onAdd,
  onDuplicate,
  onDelete
}: BudgetListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredBudgets = budgets.filter(b =>
    b.datosGenerales.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.datosGenerales.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-[#181819] border-r border-white/10" id="budget-sidebar">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-white/10 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="bg-[#D4FF00] p-1.5 rounded text-black">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg tracking-tight text-white">
              <span className="font-extrabold">DARK</span>
              <span className="text-[#D4FF00] font-light">GRID</span>
            </h1>
            <p className="text-[9px] text-white/50 tracking-wider uppercase font-medium">Academy Pricing Core</p>
          </div>
        </div>

        <button
          id="btn-add-budget"
          onClick={onAdd}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-[#D4FF00] text-black font-semibold text-xs rounded hover:bg-[#bce600] transition-all cursor-pointer shadow-md shadow-[#D4FF00]/10"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          NUEVA CAPACITACIÓN
        </button>
      </div>

      {/* Search Input */}
      <div className="p-3 border-b border-white/5">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-white/40" />
          <input
            id="search-budgets"
            type="text"
            placeholder="Buscar capacitación..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-black/40 border border-white/10 rounded focus:border-[#D4FF00] focus:outline-none text-white placeholder-white/30"
          />
        </div>
      </div>

      {/* Budgets List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filteredBudgets.length === 0 ? (
          <div className="p-4 text-center text-xs text-white/30">
            No se encontraron registros
          </div>
        ) : (
          filteredBudgets.map((b) => {
            const isSelected = b.id === selectedId;
            return (
              <div
                key={b.id}
                id={`budget-item-${b.id}`}
                className={`group p-3 rounded text-left transition-all relative flex flex-col gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#282829] border border-[#D4FF00]/30 shadow-md shadow-black/30'
                    : 'hover:bg-white/5 border border-transparent'
                }`}
                onClick={() => onSelect(b.id)}
              >
                <div className="flex justify-between items-start gap-1">
                  <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">
                    {b.datosGenerales.modalidad}
                  </span>
                  {deletingId === b.id ? (
                    <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <span className="text-[9px] text-red-400 font-bold uppercase tracking-wider">¿Eliminar?</span>
                      <button
                        id={`btn-del-yes-${b.id}`}
                        onClick={() => {
                          onDelete(b.id);
                          setDeletingId(null);
                        }}
                        className="px-1.5 py-0.5 bg-red-600 hover:bg-red-700 text-white text-[9px] font-black rounded cursor-pointer transition-colors"
                      >
                        SÍ
                      </button>
                      <button
                        id={`btn-del-no-${b.id}`}
                        onClick={() => setDeletingId(null)}
                        className="px-1.5 py-0.5 bg-white/10 hover:bg-white/20 text-white text-[9px] font-bold rounded cursor-pointer transition-colors"
                      >
                        NO
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                      <button
                        id={`btn-dup-${b.id}`}
                        title="Duplicar"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDuplicate(b);
                        }}
                        className="p-1 hover:bg-white/10 text-white/60 hover:text-[#D4FF00] rounded transition-colors"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      {budgets.length > 1 && (
                        <button
                          id={`btn-del-${b.id}`}
                          title="Eliminar"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeletingId(b.id);
                          }}
                          className="p-1 hover:bg-red-900/40 text-white/60 hover:text-red-400 rounded transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <h3 className={`text-xs font-semibold leading-tight line-clamp-2 ${
                  isSelected ? 'text-white' : 'text-white/80 group-hover:text-white'
                }`}>
                  {b.datosGenerales.nombre || 'Sin título'}
                </h3>

                <div className="flex justify-between items-center mt-1 text-[10px] text-white/50">
                  <span className="bg-black/40 px-1.5 py-0.5 rounded text-[9px]">
                    {b.datosGenerales.categoria || 'General'}
                  </span>
                  <div className="flex items-center gap-1 text-[9px]">
                    <Calendar className="w-3 h-3 text-white/30" />
                    {new Date(b.fechaCreacion).toLocaleDateString('es-AR', {
                      day: 'numeric',
                      month: 'short'
                    })}
                  </div>
                </div>

                {isSelected && (
                  <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#D4FF00] rounded-r" />
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="p-3 border-t border-white/10 bg-black/20 text-[10px] text-white/40 text-center">
        DARKGRID © 2026 • Liderazgo & Impacto
      </div>
    </div>
  );
}
