import React from 'react';
import { PricingTraining } from '../types';
import { formatCurrency } from '../utils';
import { PieChart, ListFilter } from 'lucide-react';

interface CostBreakdownChartProps {
  training: PricingTraining;
  currency?: 'ARS' | 'USD';
}

export default function CostBreakdownChart({ training, currency = 'ARS' }: CostBreakdownChartProps) {
  // Extract all granular cost centers
  const doc = training.costosDocentes;
  const horasDocentesSum =
    doc.horasDictadas +
    doc.horasExtras * 1.5 +
    doc.horasPreparacion +
    doc.horasReuniones +
    doc.horasSeguimiento +
    doc.horasTutoria +
    doc.correccionTrabajos +
    doc.examenes +
    doc.mentorias;
  const costoDocentes = horasDocentesSum * doc.valorHoraDocente + doc.costoAdicionalFijo;

  const cont = training.desarrolloContenidos;
  const horasContenidosSum =
    cont.horasDisenoInstruccional +
    cont.horasInvestigacion +
    cont.horasPresentaciones +
    cont.horasGrabacion +
    cont.horasEdicion +
    cont.horasLaboratorios +
    cont.horasProduccionAudiovisual +
    cont.horasRevision;
  const costoContenidos = horasContenidosSum * cont.costoHoraDesarrollo;

  const plat = training.costosPlataforma;
  const platSum =
    plat.zoom +
    plat.meet +
    plat.lms +
    plat.hosting +
    plat.dominio +
    plat.licencias +
    plat.herramientasIA +
    plat.software +
    plat.laboratoriosCloud +
    plat.plataformasCloud;
  const costoPlataformas = platSum * (plat.factorProporcionalidad / 100);

  const mkt = training.costosMarketing;
  const marketingFijo =
    mkt.publicidad +
    mkt.disenoGrafico +
    mkt.communityManager +
    mkt.emailMarketing +
    mkt.landingPage +
    mkt.videoPromocional +
    mkt.fotografia;
  const marketingVariable = mkt.cacEstimado * training.datosGenerales.alumnosEsperados;
  const costoMarketing = marketingFijo + marketingVariable;

  const adm = training.costosAdministrativos;
  const costoAdmin =
    adm.secretaria +
    adm.administracion +
    adm.facturacion +
    adm.atencionAlumno +
    adm.soporte +
    adm.gestionAcademica +
    adm.certificados +
    adm.otrosCostosIndirectos;

  const mat = training.costosMateriales;
  const materialesFijo = mat.alquilerSalaFisica;
  const materialesVariableUnitario =
    mat.pdf +
    mat.libros +
    mat.laboratoriosFisicos +
    mat.licenciasSoftwareIndividuales +
    mat.equipamientoPorAlumno +
    mat.coffeeBreakAlumno +
    mat.materialImpreso +
    mat.credenciales +
    mat.merchandising +
    mat.kitBienvenida;
  const costoMateriales = materialesFijo + (materialesVariableUnitario * training.datosGenerales.alumnosEsperados);

  const pres = training.costosPresenciales;
  const costoPresenciales =
    pres.alquilerAula +
    pres.proyector +
    pres.audio +
    pres.internet +
    pres.coffee +
    pres.personalApoyo +
    pres.seguridad +
    pres.limpieza +
    pres.estacionamiento;

  const inc = training.costosInCompany;
  const costoInCompany =
    inc.viajes +
    inc.hotel +
    inc.viaticos +
    inc.traslado +
    inc.equipamientoAdicional +
    inc.personalAdicional +
    inc.personalizacionContenido +
    inc.reunionesCliente;

  const totalBase =
    costoDocentes +
    costoContenidos +
    costoPlataformas +
    costoMarketing +
    costoAdmin +
    costoMateriales +
    costoPresenciales +
    costoInCompany;

  // Set up categories for representation
  const items = [
    { name: 'Docencia', value: costoDocentes, color: '#D4FF00' }, // Brand Lime
    { name: 'Desarrollo Contenidos', value: costoContenidos, color: '#A3E635' }, // Light Lime
    { name: 'Sistemas & Cloud', value: costoPlataformas, color: '#FFFFFF' }, // White
    { name: 'Mkt / Publicidad', value: costoMarketing, color: '#9CA3AF' }, // Slate Gray
    { name: 'Gestión Admin', value: costoAdmin, color: '#4B5563' }, // Medium Gray
    { name: 'Materiales & Sala', value: costoMateriales, color: '#374151' }, // Dark Gray
    { name: 'Presencial', value: costoPresenciales, color: '#1F2937' }, // Dark Slate
    { name: 'In-Company / Viajes', value: costoInCompany, color: '#111827' } // Near Black
  ].filter(i => i.value > 0);

  // Compute percentages
  const percentages = items.map(item => ({
    ...item,
    percent: totalBase > 0 ? (item.value / totalBase) * 100 : 0
  })).sort((a, b) => b.value - a.value);

  return (
    <div className="glass-panel p-4 rounded-lg flex flex-col gap-4 border border-white/5" id="cost-distribution-card">
      <div className="flex items-center gap-1.5 border-b border-white/5 pb-2">
        <PieChart className="w-4 h-4 text-[#D4FF00]" />
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">Distribución de Costos</h3>
      </div>

      {totalBase === 0 ? (
        <div className="p-8 text-center text-xs text-white/30">
          No hay costos cargados en este presupuesto.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Stacked Horizontal Bar Chart */}
          <div className="w-full flex h-4 rounded overflow-hidden bg-white/5">
            {percentages.map((item, idx) => {
              if (item.percent < 1) return null; // skip tiny slices for visual cleaner bar
              return (
                <div
                  key={idx}
                  style={{
                    width: `${item.percent}%`,
                    backgroundColor: item.color
                  }}
                  title={`${item.name}: ${formatCurrency(item.value, currency)} (${item.percent.toFixed(1)}%)`}
                  className="h-full transition-all duration-300"
                />
              );
            })}
          </div>

          {/* Breakdown List Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
            {percentages.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded bg-black/25 border border-white/5 text-[11px]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-white/80 font-medium truncate">{item.name}</span>
                </div>
                <div className="text-right shrink-0 pl-2">
                  <span className="text-white font-bold block">{formatCurrency(item.value, currency)}</span>
                  <span className="text-[9px] text-white/40">{item.percent.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-white/40 text-center border-t border-white/5 pt-2 flex items-center justify-center gap-1">
            <ListFilter className="w-3 h-3" />
            Amortización total considerada: <span className="text-white font-bold">{formatCurrency(totalBase, currency)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
