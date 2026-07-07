import React, { useState, useEffect } from 'react';
import {
  PricingTraining,
  CalculatedResults,
  ModalidadType,
  NivelType,
  ScenarioComparison
} from './types';
import {
  calculatePricing,
  calculateScenarios,
  generateRecommendations,
  INITIAL_PRESETS,
  formatCurrency,
  convertBudget
} from './utils';
import BudgetList from './components/BudgetList';
import KPIWidget from './components/KPIWidget';
import RecommendationsPanel from './components/RecommendationsPanel';
import SimulationSlider from './components/SimulationSlider';
import CostBreakdownChart from './components/CostBreakdownChart';
import {
  Settings,
  UserCheck,
  FileSpreadsheet,
  Download,
  Upload,
  Printer,
  RotateCcw,
  BookOpen,
  DollarSign,
  TrendingUp,
  Cpu,
  Building,
  HelpCircle,
  Copy,
  ChevronDown
} from 'lucide-react';

export default function App() {
  const [budgets, setBudgets] = useState<PricingTraining[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('general');
  const [importError, setImportError] = useState<string>('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Currency & Exchange Rate State with persistence
  const [currency, setCurrency] = useState<'ARS' | 'USD'>(() => {
    const saved = localStorage.getItem('darkgrid_currency');
    return (saved as 'ARS' | 'USD') || 'ARS';
  });
  const [exchangeRate, setExchangeRate] = useState<number>(() => {
    const saved = localStorage.getItem('darkgrid_exchange_rate');
    return saved ? parseFloat(saved) : 1000;
  });

  // Save currency & exchange rate on change
  useEffect(() => {
    localStorage.setItem('darkgrid_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('darkgrid_exchange_rate', exchangeRate.toString());
  }, [exchangeRate]);

  // Handle currency conversion toggle
  const handleCurrencyToggle = (newCurrency: 'ARS' | 'USD') => {
    if (newCurrency === currency) return;
    setBudgets(prev => prev.map(b => convertBudget(b, newCurrency, exchangeRate)));
    setCurrency(newCurrency);
  };

  // 1. Initial State Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('darkgrid_budgets');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) {
          setBudgets(parsed);
          setSelectedId(parsed[0].id);
          return;
        }
      } catch (e) {
        console.error('Failed to parse budgets from localStorage', e);
      }
    }
    // Default fallback
    setBudgets(INITIAL_PRESETS);
    setSelectedId(INITIAL_PRESETS[0].id);
  }, []);

  // 2. Persist to LocalStorage on changes
  useEffect(() => {
    if (budgets.length > 0) {
      localStorage.setItem('darkgrid_budgets', JSON.stringify(budgets));
    }
  }, [budgets]);

  // Get active budget
  const activeBudget = budgets.find(b => b.id === selectedId) || budgets[0];

  if (!activeBudget) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#121213] text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4FF00]" />
      </div>
    );
  }

  // Calculate live results
  const results: CalculatedResults = calculatePricing(activeBudget);
  const recommendations = generateRecommendations(activeBudget, results);

  // General field change update helper
  const handleFieldChange = (
    section: 'datosGenerales' | 'costosDocentes' | 'desarrolloContenidos' | 'costosPlataforma' | 'costosMarketing' | 'costosAdministrativos' | 'costosMateriales' | 'costosPresenciales' | 'costosInCompany' | 'variablesFinancieras',
    field: string,
    value: any
  ) => {
    setBudgets(prev =>
      prev.map(b => {
        if (b.id !== selectedId) return b;
        return {
          ...b,
          fechaCreacion: new Date().toISOString(),
          [section]: {
            ...b[section],
            [field]: value
          }
        };
      })
    );
  };

  // Add new blank program
  const handleAddNew = () => {
    const newId = Date.now().toString();
    let newBudget: PricingTraining = {
      id: newId,
      fechaCreacion: new Date().toISOString(),
      version: 1,
      datosGenerales: {
        nombre: `Nueva Capacitación #${budgets.length + 1}`,
        categoria: 'Ciberseguridad',
        modalidad: 'Curso',
        duracionSemanas: 4,
        cantidadHoras: 24,
        cantidadClases: 8,
        alumnosEsperados: 15,
        alumnosMinimo: 8,
        alumnosMaximo: 25,
        nivel: 'Principiante',
        dictadoPorUniversidad: false
      },
      costosDocentes: {
        valorHoraDocente: 45000,
        horasDictadas: 24,
        horasExtras: 0,
        horasPreparacion: 5,
        horasReuniones: 2,
        horasSeguimiento: 4,
        horasTutoria: 4,
        correccionTrabajos: 2,
        examenes: 1,
        mentorias: 0,
        costoAdicionalFijo: 0
      },
      desarrolloContenidos: {
        horasDisenoInstruccional: 5,
        horasInvestigacion: 5,
        horasPresentaciones: 5,
        horasGrabacion: 0,
        horasEdicion: 0,
        horasLaboratorios: 10,
        horasProduccionAudiovisual: 0,
        horasRevision: 2,
        costoHoraDesarrollo: 30000
      },
      costosPlataforma: {
        zoom: 15000,
        meet: 0,
        lms: 50000,
        hosting: 10000,
        dominio: 0,
        licencias: 0,
        herramientasIA: 10000,
        software: 50000,
        laboratoriosCloud: 100000,
        plataformasCloud: 50000,
        factorProporcionalidad: 100
      },
      costosMarketing: {
        publicidad: 300000,
        disenoGrafico: 100000,
        communityManager: 100000,
        emailMarketing: 20000,
        landingPage: 50000,
        videoPromocional: 0,
        fotografia: 0,
        comisionesComercialesPorcentaje: 5,
        cacEstimado: 25000
      },
      costosAdministrativos: {
        secretaria: 100000,
        administracion: 100000,
        facturacion: 30000,
        atencionAlumno: 50000,
        soporte: 50000,
        gestionAcademica: 100000,
        certificados: 25000,
        comisionesBancariasPorcentaje: 1.5,
        comisionesMercadoPagoPorcentaje: 3.99,
        otrosCostosIndirectos: 30000
      },
      costosMateriales: {
        pdf: 0,
        libros: 0,
        laboratoriosFisicos: 0,
        licenciasSoftwareIndividuales: 0,
        equipamientoPorAlumno: 0,
        coffeeBreakAlumno: 0,
        alquilerSalaFisica: 0,
        materialImpreso: 0,
        credenciales: 0,
        merchandising: 10000,
        kitBienvenida: 10000
      },
      costosPresenciales: {
        alquilerAula: 0,
        proyector: 0,
        audio: 0,
        internet: 0,
        coffee: 0,
        personalApoyo: 0,
        seguridad: 0,
        limpieza: 0,
        estacionamiento: 0
      },
      costosInCompany: {
        viajes: 0,
        hotel: 0,
        viaticos: 0,
        traslado: 0,
        equipamientoAdicional: 0,
        personalAdicional: 0,
        personalizacionContenido: 0,
        reunionesCliente: 0
      },
      variablesFinancieras: {
        margenDeseado: 35,
        rentabilidadMinima: 20,
        ivaPorcentaje: 21,
        retencionesPorcentaje: 3,
        inflacionFactor: 5,
        descuentoComercial: 5,
        promocionesBecasEquivalente: 10,
        cuotasFinanciacion: 3,
        interesFinanciacionPorcentaje: 6
      }
    };

    if (currency === 'USD') {
      newBudget = convertBudget(newBudget, 'USD', exchangeRate);
    }

    setBudgets(prev => [newBudget, ...prev]);
    setSelectedId(newId);
    setActiveTab('general');
  };

  // Duplicate an existing program
  const handleDuplicate = (budgetToDuplicate: PricingTraining) => {
    const newId = Date.now().toString();
    const newBudget: PricingTraining = {
      ...JSON.parse(JSON.stringify(budgetToDuplicate)),
      id: newId,
      fechaCreacion: new Date().toISOString(),
      datosGenerales: {
        ...budgetToDuplicate.datosGenerales,
        nombre: `Copia de ${budgetToDuplicate.datosGenerales.nombre}`
      }
    };
    setBudgets(prev => [newBudget, ...prev]);
    setSelectedId(newId);
  };

  // Delete a program
  const handleDelete = (idToDelete: string) => {
    const remaining = budgets.filter(b => b.id !== idToDelete);
    setBudgets(remaining);
    if (selectedId === idToDelete && remaining.length > 0) {
      setSelectedId(remaining[0].id);
    }
  };

  // Reset to default original presets
  const handleResetPresets = () => {
    setShowResetConfirm(true);
  };

  // Export as CSV
  const handleExportCSV = () => {
    const dg = activeBudget.datosGenerales;
    const fin = activeBudget.variablesFinancieras;
    
    const rows = [
      ['DARKGRID ACADEMY - PRICING CONFIGURATION REPORT', ''],
      ['Nombre de la Capacitacion', dg.nombre],
      ['Categoria', dg.categoria],
      ['Modalidad', dg.modalidad],
      ['Nivel', dg.nivel],
      ['Alumnos Esperados', dg.alumnosEsperados.toString()],
      ['Punto de Equilibrio (Alumnos)', results.breakEvenAlumnos.toString()],
      ['', ''],
      ['KPI RESULTADOS DE PRECIOS', ''],
      ['Precio Minimo (Breakeven)', results.precioMinimo.toFixed(2)],
      ['Precio Recomendado Sugerido', results.precioRecomendado.toFixed(2)],
      ['Precio Premium VIP', results.precioPremium.toFixed(2)],
      ['Precio Final de Venta con IVA', results.precioRecomendadoFinalConIva.toFixed(2)],
      ['Cuota Financiada Promedio', results.cuotaFinanciadaSugerida.toFixed(2)],
      ['', ''],
      ['ANALISIS ECONOMICO (VOLUMEN ESPERADO)', ''],
      ['Costo Total Amortizado', results.costoTotal.toFixed(2)],
      ['Costo Fijo', results.costoFijo.toFixed(2)],
      ['Costo Variable', results.costoVariableTotal.toFixed(2)],
      ['Costo por Alumno', results.costoPorAlumno.toFixed(2)],
      ['Utilidad Neta Esperada', results.gananciaTotal.toFixed(2)],
      ['Margen Operativo Real %', `${results.margenReal.toFixed(1)}%`],
      ['ROI %', `${results.roi.toFixed(1)}%`]
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `DARKGRID_Pricing_${dg.nombre.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export full JSON backup
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(budgets, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `DARKGRID_Pricing_Backup.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.removeChild(downloadAnchor);
  };

  // Import JSON backup
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].datosGenerales) {
            setBudgets(parsed);
            setSelectedId(parsed[0].id);
            setImportError('');
            alert('¡Presupuestos importados con éxito!');
          } else {
            setImportError('El formato JSON no es válido.');
          }
        } catch (error) {
          setImportError('Error al leer el archivo JSON.');
        }
      };
    }
  };

  // Render current active tab form fields
  const renderTabContent = () => {
    const inputStyle = "w-full glass-input px-3 py-2 text-xs rounded border border-white/10 text-white placeholder-white/30 font-sans";
    const labelStyle = "block text-[11px] font-semibold text-white/70 mb-1 uppercase tracking-wide";
    const fieldContainer = "flex flex-col";

    switch (activeTab) {
      case 'general':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="form-general">
            <div className={fieldContainer}>
              <label className={labelStyle}>Nombre de la Capacitación</label>
              <input
                id="inp-nombre"
                type="text"
                value={activeBudget.datosGenerales.nombre}
                onChange={e => handleFieldChange('datosGenerales', 'nombre', e.target.value)}
                className={inputStyle}
                placeholder="Ej. Curso Superior de Red Teaming"
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Categoría</label>
              <select
                id="inp-categoria"
                value={activeBudget.datosGenerales.categoria}
                onChange={e => handleFieldChange('datosGenerales', 'categoria', e.target.value)}
                className={`${inputStyle} bg-[#181819]`}
              >
                {!['Ciberseguridad', 'Cibereseguridad', 'Privacidad de datos', 'Compliance'].includes(activeBudget.datosGenerales.categoria) && (
                  <option value={activeBudget.datosGenerales.categoria}>
                    {activeBudget.datosGenerales.categoria}
                  </option>
                )}
                <option value="Ciberseguridad">Ciberseguridad</option>
                <option value="Cibereseguridad">Cibereseguridad</option>
                <option value="Privacidad de datos">Privacidad de datos</option>
                <option value="Compliance">Compliance</option>
              </select>
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Modalidad</label>
              <select
                id="inp-modalidad"
                value={activeBudget.datosGenerales.modalidad}
                onChange={e => handleFieldChange('datosGenerales', 'modalidad', e.target.value as ModalidadType)}
                className={`${inputStyle} bg-[#181819]`}
              >
                <option value="Diplomatura Universitaria">Diplomatura Universitaria</option>
                <option value="Curso">Curso</option>
                <option value="Workshop Online">Workshop Online</option>
                <option value="Workshop Presencial">Workshop Presencial</option>
                <option value="Bootcamp">Bootcamp</option>
                <option value="Capacitación In Company">Capacitación In Company</option>
                <option value="Charla">Charla</option>
                <option value="Programa Corporativo">Programa Corporativo</option>
              </select>
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Nivel</label>
              <select
                id="inp-nivel"
                value={activeBudget.datosGenerales.nivel}
                onChange={e => handleFieldChange('datosGenerales', 'nivel', e.target.value as NivelType)}
                className={`${inputStyle} bg-[#181819]`}
              >
                <option value="Principiante">Principiante</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
                <option value="Especialización">Especialización</option>
              </select>
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Duración (Semanas)</label>
              <input
                id="inp-duracionSemanas"
                type="number"
                value={activeBudget.datosGenerales.duracionSemanas}
                onChange={e => handleFieldChange('datosGenerales', 'duracionSemanas', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Cantidad de Horas Totales</label>
              <input
                id="inp-cantidadHoras"
                type="number"
                value={activeBudget.datosGenerales.cantidadHoras}
                onChange={e => handleFieldChange('datosGenerales', 'cantidadHoras', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Cantidad de Clases</label>
              <input
                id="inp-cantidadClases"
                type="number"
                value={activeBudget.datosGenerales.cantidadClases}
                onChange={e => handleFieldChange('datosGenerales', 'cantidadClases', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Alumnos Esperados (Meta)</label>
              <input
                id="inp-alumnosEsperados"
                type="number"
                value={activeBudget.datosGenerales.alumnosEsperados}
                onChange={e => handleFieldChange('datosGenerales', 'alumnosEsperados', parseFloat(e.target.value) || 1)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Alumnos Mínimo (Conservador)</label>
              <input
                id="inp-alumnosMinimo"
                type="number"
                value={activeBudget.datosGenerales.alumnosMinimo}
                onChange={e => handleFieldChange('datosGenerales', 'alumnosMinimo', parseFloat(e.target.value) || 1)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Alumnos Máximo (Optimista)</label>
              <input
                id="inp-alumnosMaximo"
                type="number"
                value={activeBudget.datosGenerales.alumnosMaximo}
                onChange={e => handleFieldChange('datosGenerales', 'alumnosMaximo', parseFloat(e.target.value) || 1)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>¿Dictado por Universidad?</label>
              <select
                id="inp-dictadoPorUniversidad"
                value={activeBudget.datosGenerales.dictadoPorUniversidad ? 'true' : 'false'}
                onChange={e => handleFieldChange('datosGenerales', 'dictadoPorUniversidad', e.target.value === 'true')}
                className={`${inputStyle} bg-[#181819]`}
              >
                <option value="false">No (Directo / Propio)</option>
                <option value="true">Sí (Universidad percibe 30% de ingresos)</option>
              </select>
            </div>
          </div>
        );

      case 'docentes':
        return (
          <div className="flex flex-col gap-6" id="form-docentes">
            {/* Honorarios docentes */}
            <div>
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-3 border-b border-white/5 pb-1">Costos de Cátedra Docente</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>Valor Hora Docente ($)</label>
                  <input
                    id="inp-valorHoraDocente"
                    type="number"
                    value={activeBudget.costosDocentes.valorHoraDocente}
                    onChange={e => handleFieldChange('costosDocentes', 'valorHoraDocente', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Dictadas</label>
                  <input
                    id="inp-horasDictadas"
                    type="number"
                    value={activeBudget.costosDocentes.horasDictadas}
                    onChange={e => handleFieldChange('costosDocentes', 'horasDictadas', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Extras</label>
                  <input
                    id="inp-horasExtras"
                    type="number"
                    value={activeBudget.costosDocentes.horasExtras}
                    onChange={e => handleFieldChange('costosDocentes', 'horasExtras', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Preparación clase</label>
                  <input
                    id="inp-horasPreparacion"
                    type="number"
                    value={activeBudget.costosDocentes.horasPreparacion}
                    onChange={e => handleFieldChange('costosDocentes', 'horasPreparacion', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas de Reuniones</label>
                  <input
                    id="inp-horasReuniones"
                    type="number"
                    value={activeBudget.costosDocentes.horasReuniones}
                    onChange={e => handleFieldChange('costosDocentes', 'horasReuniones', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Seguimiento Académico</label>
                  <input
                    id="inp-horasSeguimiento"
                    type="number"
                    value={activeBudget.costosDocentes.horasSeguimiento}
                    onChange={e => handleFieldChange('costosDocentes', 'horasSeguimiento', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas de Tutoría</label>
                  <input
                    id="inp-horasTutoria"
                    type="number"
                    value={activeBudget.costosDocentes.horasTutoria}
                    onChange={e => handleFieldChange('costosDocentes', 'horasTutoria', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Corrección Trabajos (Horas)</label>
                  <input
                    id="inp-correccionTrabajos"
                    type="number"
                    value={activeBudget.costosDocentes.correccionTrabajos}
                    onChange={e => handleFieldChange('costosDocentes', 'correccionTrabajos', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Exámenes (Horas)</label>
                  <input
                    id="inp-examenes"
                    type="number"
                    value={activeBudget.costosDocentes.examenes}
                    onChange={e => handleFieldChange('costosDocentes', 'examenes', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Mentorías (Horas)</label>
                  <input
                    id="inp-mentorias"
                    type="number"
                    value={activeBudget.costosDocentes.mentorias}
                    onChange={e => handleFieldChange('costosDocentes', 'mentorias', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Adicional Fijo / Speaker Fee ($)</label>
                  <input
                    id="inp-costoAdicionalFijo"
                    type="number"
                    value={activeBudget.costosDocentes.costoAdicionalFijo}
                    onChange={e => handleFieldChange('costosDocentes', 'costoAdicionalFijo', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* Desarrollo de contenidos */}
            <div>
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-3 border-b border-white/5 pb-1">Desarrollo y Armado de Contenidos</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>Costo por Hora de Desarrollo ($)</label>
                  <input
                    id="inp-costoHoraDesarrollo"
                    type="number"
                    value={activeBudget.desarrolloContenidos.costoHoraDesarrollo}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'costoHoraDesarrollo', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Diseño Instruccional (Horas)</label>
                  <input
                    id="inp-horasDisenoInstruccional"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasDisenoInstruccional}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasDisenoInstruccional', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Investigación</label>
                  <input
                    id="inp-horasInvestigacion"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasInvestigacion}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasInvestigacion', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Armado de Presentaciones (Horas)</label>
                  <input
                    id="inp-horasPresentaciones"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasPresentaciones}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasPresentaciones', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Grabación Clases</label>
                  <input
                    id="inp-horasGrabacion"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasGrabacion}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasGrabacion', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Edición Video</label>
                  <input
                    id="inp-horasEdicion"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasEdicion}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasEdicion', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Generación de Laboratorios (Horas)</label>
                  <input
                    id="inp-horasLaboratorios"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasLaboratorios}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasLaboratorios', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Producción Audiovisual (Horas)</label>
                  <input
                    id="inp-horasProduccionAudiovisual"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasProduccionAudiovisual}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasProduccionAudiovisual', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Horas Revisión y Control Calidad</label>
                  <input
                    id="inp-horasRevision"
                    type="number"
                    value={activeBudget.desarrolloContenidos.horasRevision}
                    onChange={e => handleFieldChange('desarrolloContenidos', 'horasRevision', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'plataforma':
        return (
          <div className="flex flex-col gap-6" id="form-plataforma">
            {/* Plataforma */}
            <div>
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-3 border-b border-white/5 pb-1">Sistemas y Plataformas (Mensual/Fijo)</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>Zoom ($)</label>
                  <input
                    id="inp-zoom"
                    type="number"
                    value={activeBudget.costosPlataforma.zoom}
                    onChange={e => handleFieldChange('costosPlataforma', 'zoom', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Google Meet ($)</label>
                  <input
                    id="inp-meet"
                    type="number"
                    value={activeBudget.costosPlataforma.meet}
                    onChange={e => handleFieldChange('costosPlataforma', 'meet', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>LMS (Estructura Alumnos) ($)</label>
                  <input
                    id="inp-lms"
                    type="number"
                    value={activeBudget.costosPlataforma.lms}
                    onChange={e => handleFieldChange('costosPlataforma', 'lms', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Hosting ($)</label>
                  <input
                    id="inp-hosting"
                    type="number"
                    value={activeBudget.costosPlataforma.hosting}
                    onChange={e => handleFieldChange('costosPlataforma', 'hosting', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Dominio / DNS ($)</label>
                  <input
                    id="inp-dominio"
                    type="number"
                    value={activeBudget.costosPlataforma.dominio}
                    onChange={e => handleFieldChange('costosPlataforma', 'dominio', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Licencias Generales ($)</label>
                  <input
                    id="inp-licencias"
                    type="number"
                    value={activeBudget.costosPlataforma.licencias}
                    onChange={e => handleFieldChange('costosPlataforma', 'licencias', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Herramientas IA ($)</label>
                  <input
                    id="inp-herramientasIA"
                    type="number"
                    value={activeBudget.costosPlataforma.herramientasIA}
                    onChange={e => handleFieldChange('costosPlataforma', 'herramientasIA', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Software especializado ($)</label>
                  <input
                    id="inp-software"
                    type="number"
                    value={activeBudget.costosPlataforma.software}
                    onChange={e => handleFieldChange('costosPlataforma', 'software', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Laboratorios Cloud (Fijos) ($)</label>
                  <input
                    id="inp-laboratoriosCloud"
                    type="number"
                    value={activeBudget.costosPlataforma.laboratoriosCloud}
                    onChange={e => handleFieldChange('costosPlataforma', 'laboratoriosCloud', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Plataformas Cloud (Suscripción) ($)</label>
                  <input
                    id="inp-plataformasCloud"
                    type="number"
                    value={activeBudget.costosPlataforma.plataformasCloud}
                    onChange={e => handleFieldChange('costosPlataforma', 'plataformasCloud', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Asignación de Plataformas %</label>
                  <input
                    id="inp-factorProporcionalidad"
                    type="number"
                    min="1"
                    max="100"
                    value={activeBudget.costosPlataforma.factorProporcionalidad}
                    onChange={e => handleFieldChange('costosPlataforma', 'factorProporcionalidad', parseFloat(e.target.value) || 100)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* Materiales y Sala */}
            <div>
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-3 border-b border-white/5 pb-1">Materiales y Recursos (Costo por Alumno)</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>PDF & E-books ($/al.)</label>
                  <input
                    id="inp-pdf"
                    type="number"
                    value={activeBudget.costosMateriales.pdf}
                    onChange={e => handleFieldChange('costosMateriales', 'pdf', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Libros Impresos ($/al.)</label>
                  <input
                    id="inp-libros"
                    type="number"
                    value={activeBudget.costosMateriales.libros}
                    onChange={e => handleFieldChange('costosMateriales', 'libros', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Laboratorios Físicos ($/al.)</label>
                  <input
                    id="inp-laboratoriosFisicos"
                    type="number"
                    value={activeBudget.costosMateriales.laboratoriosFisicos}
                    onChange={e => handleFieldChange('costosMateriales', 'laboratoriosFisicos', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Licencias de Soft. Individual ($/al.)</label>
                  <input
                    id="inp-licenciasSoftwareIndividuales"
                    type="number"
                    value={activeBudget.costosMateriales.licenciasSoftwareIndividuales}
                    onChange={e => handleFieldChange('costosMateriales', 'licenciasSoftwareIndividuales', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Equipamiento por Alumno ($/al.)</label>
                  <input
                    id="inp-equipamientoPorAlumno"
                    type="number"
                    value={activeBudget.costosMateriales.equipamientoPorAlumno}
                    onChange={e => handleFieldChange('costosMateriales', 'equipamientoPorAlumno', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Catering / Coffee Break ($/al.)</label>
                  <input
                    id="inp-coffeeBreakAlumno"
                    type="number"
                    value={activeBudget.costosMateriales.coffeeBreakAlumno}
                    onChange={e => handleFieldChange('costosMateriales', 'coffeeBreakAlumno', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Material Didáctico Impreso ($/al.)</label>
                  <input
                    id="inp-materialImpreso"
                    type="number"
                    value={activeBudget.costosMateriales.materialImpreso}
                    onChange={e => handleFieldChange('costosMateriales', 'materialImpreso', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Credenciales & ID ($/al.)</label>
                  <input
                    id="inp-credenciales"
                    type="number"
                    value={activeBudget.costosMateriales.credenciales}
                    onChange={e => handleFieldChange('costosMateriales', 'credenciales', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Merchandising ($/al.)</label>
                  <input
                    id="inp-merchandising"
                    type="number"
                    value={activeBudget.costosMateriales.merchandising}
                    onChange={e => handleFieldChange('costosMateriales', 'merchandising', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Kit de Bienvenida ($/al.)</label>
                  <input
                    id="inp-kitBienvenida"
                    type="number"
                    value={activeBudget.costosMateriales.kitBienvenida}
                    onChange={e => handleFieldChange('costosMateriales', 'kitBienvenida', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Alquiler de Sala Física (Flat $)</label>
                  <input
                    id="inp-alquilerSalaFisica"
                    type="number"
                    value={activeBudget.costosMateriales.alquilerSalaFisica}
                    onChange={e => handleFieldChange('costosMateriales', 'alquilerSalaFisica', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'marketing':
        return (
          <div className="flex flex-col gap-6" id="form-marketing">
            {/* Marketing */}
            <div>
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-3 border-b border-white/5 pb-1">Marketing y Adquisición Comercial</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>Pauta Publicitaria ($)</label>
                  <input
                    id="inp-publicidad"
                    type="number"
                    value={activeBudget.costosMarketing.publicidad}
                    onChange={e => handleFieldChange('costosMarketing', 'publicidad', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Diseño Gráfico de Piezas ($)</label>
                  <input
                    id="inp-disenoGrafico"
                    type="number"
                    value={activeBudget.costosMarketing.disenoGrafico}
                    onChange={e => handleFieldChange('costosMarketing', 'disenoGrafico', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Costo Community Manager ($)</label>
                  <input
                    id="inp-communityManager"
                    type="number"
                    value={activeBudget.costosMarketing.communityManager}
                    onChange={e => handleFieldChange('costosMarketing', 'communityManager', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Plataformas de Email Marketing ($)</label>
                  <input
                    id="inp-emailMarketing"
                    type="number"
                    value={activeBudget.costosMarketing.emailMarketing}
                    onChange={e => handleFieldChange('costosMarketing', 'emailMarketing', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Desarrollo Landing Page ($)</label>
                  <input
                    id="inp-landingPage"
                    type="number"
                    value={activeBudget.costosMarketing.landingPage}
                    onChange={e => handleFieldChange('costosMarketing', 'landingPage', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Vídeo Promocional ($)</label>
                  <input
                    id="inp-videoPromocional"
                    type="number"
                    value={activeBudget.costosMarketing.videoPromocional}
                    onChange={e => handleFieldChange('costosMarketing', 'videoPromocional', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Fotografía Profesional ($)</label>
                  <input
                    id="inp-fotografia"
                    type="number"
                    value={activeBudget.costosMarketing.fotografia}
                    onChange={e => handleFieldChange('costosMarketing', 'fotografia', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Costo de Adquisición Unitario (CAC) ($/al.)</label>
                  <input
                    id="inp-cacEstimado"
                    type="number"
                    value={activeBudget.costosMarketing.cacEstimado}
                    onChange={e => handleFieldChange('costosMarketing', 'cacEstimado', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Comisión por Cierre de Ventas (%)</label>
                  <input
                    id="inp-comisionesComercialesPorcentaje"
                    type="number"
                    value={activeBudget.costosMarketing.comisionesComercialesPorcentaje}
                    onChange={e => handleFieldChange('costosMarketing', 'comisionesComercialesPorcentaje', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* Administracion */}
            <div>
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-3 border-b border-white/5 pb-1">Gastos Administrativos e Indirectos</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>Secretaría Académica ($)</label>
                  <input
                    id="inp-secretaria"
                    type="number"
                    value={activeBudget.costosAdministrativos.secretaria}
                    onChange={e => handleFieldChange('costosAdministrativos', 'secretaria', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Administración General ($)</label>
                  <input
                    id="inp-administracion"
                    type="number"
                    value={activeBudget.costosAdministrativos.administracion}
                    onChange={e => handleFieldChange('costosAdministrativos', 'administracion', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Facturación y Cobranzas ($)</label>
                  <input
                    id="inp-facturacion"
                    type="number"
                    value={activeBudget.costosAdministrativos.facturacion}
                    onChange={e => handleFieldChange('costosAdministrativos', 'facturacion', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Atención al Alumno ($)</label>
                  <input
                    id="inp-atencionAlumno"
                    type="number"
                    value={activeBudget.costosAdministrativos.atencionAlumno}
                    onChange={e => handleFieldChange('costosAdministrativos', 'atencionAlumno', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Soporte Técnico ($)</label>
                  <input
                    id="inp-soporte"
                    type="number"
                    value={activeBudget.costosAdministrativos.soporte}
                    onChange={e => handleFieldChange('costosAdministrativos', 'soporte', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Gestión Académica ($)</label>
                  <input
                    id="inp-gestionAcademica"
                    type="number"
                    value={activeBudget.costosAdministrativos.gestionAcademica}
                    onChange={e => handleFieldChange('costosAdministrativos', 'gestionAcademica', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Certificaciones & Diplomas ($)</label>
                  <input
                    id="inp-certificados"
                    type="number"
                    value={activeBudget.costosAdministrativos.certificados}
                    onChange={e => handleFieldChange('costosAdministrativos', 'certificados', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Comisiones Bancarias (%)</label>
                  <input
                    id="inp-comisionesBancariasPorcentaje"
                    type="number"
                    value={activeBudget.costosAdministrativos.comisionesBancariasPorcentaje}
                    onChange={e => handleFieldChange('costosAdministrativos', 'comisionesBancariasPorcentaje', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Comisión Mercado Pago (%)</label>
                  <input
                    id="inp-comisionesMercadoPagoPorcentaje"
                    type="number"
                    value={activeBudget.costosAdministrativos.comisionesMercadoPagoPorcentaje}
                    onChange={e => handleFieldChange('costosAdministrativos', 'comisionesMercadoPagoPorcentaje', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Otros Costos Indirectos (Luz, etc) ($)</label>
                  <input
                    id="inp-otrosCostosIndirectos"
                    type="number"
                    value={activeBudget.costosAdministrativos.otrosCostosIndirectos}
                    onChange={e => handleFieldChange('costosAdministrativos', 'otrosCostosIndirectos', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'adicionales':
        const showPresenciales = activeBudget.datosGenerales.modalidad === 'Workshop Presencial' || activeBudget.datosGenerales.modalidad === 'Bootcamp' || activeBudget.datosGenerales.modalidad === 'Curso';
        const showInCompany = activeBudget.datosGenerales.modalidad === 'Capacitación In Company' || activeBudget.datosGenerales.modalidad === 'Programa Corporativo';

        return (
          <div className="flex flex-col gap-6" id="form-adicionales">
            {/* Presenciales */}
            <div className={!showPresenciales ? "opacity-40" : ""}>
              <div className="flex justify-between items-center mb-3 border-b border-white/5 pb-1">
                <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider">Logística Presencial y Alquileres</h4>
                {!showPresenciales && <span className="text-[10px] text-white/40">Inactivo para modalidad actual</span>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>Alquiler de Aula ($)</label>
                  <input
                    id="inp-alquilerAula"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.alquilerAula}
                    onChange={e => handleFieldChange('costosPresenciales', 'alquilerAula', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Proyector ($)</label>
                  <input
                    id="inp-proyector"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.proyector}
                    onChange={e => handleFieldChange('costosPresenciales', 'proyector', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Costo de Audio / Micrófonos ($)</label>
                  <input
                    id="inp-audio"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.audio}
                    onChange={e => handleFieldChange('costosPresenciales', 'audio', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Conexión Internet dedicado ($)</label>
                  <input
                    id="inp-internet"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.internet}
                    onChange={e => handleFieldChange('costosPresenciales', 'internet', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Catering del Evento ($)</label>
                  <input
                    id="inp-coffee"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.coffee}
                    onChange={e => handleFieldChange('costosPresenciales', 'coffee', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Personal de Apoyo ($)</label>
                  <input
                    id="inp-personalApoyo"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.personalApoyo}
                    onChange={e => handleFieldChange('costosPresenciales', 'personalApoyo', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Personal Seguridad ($)</label>
                  <input
                    id="inp-seguridad"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.seguridad}
                    onChange={e => handleFieldChange('costosPresenciales', 'seguridad', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Limpieza de Aula ($)</label>
                  <input
                    id="inp-limpieza"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.limpieza}
                    onChange={e => handleFieldChange('costosPresenciales', 'limpieza', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Estacionamiento para Alumnos ($)</label>
                  <input
                    id="inp-estacionamiento"
                    type="number"
                    disabled={!showPresenciales}
                    value={activeBudget.costosPresenciales.estacionamiento}
                    onChange={e => handleFieldChange('costosPresenciales', 'estacionamiento', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* In Company */}
            <div className={!showInCompany ? "opacity-40" : ""}>
              <div className="flex justify-between items-center mb-3 border-b border-white/5 pb-1">
                <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider">Viáticos e Integración In-Company</h4>
                {!showInCompany && <span className="text-[10px] text-white/40">Inactivo para modalidad actual</span>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label className={labelStyle}>Pasajes y Viajes ($)</label>
                  <input
                    id="inp-viajes"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.viajes}
                    onChange={e => handleFieldChange('costosInCompany', 'viajes', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Hoteles y Alojamiento ($)</label>
                  <input
                    id="inp-hotel"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.hotel}
                    onChange={e => handleFieldChange('costosInCompany', 'hotel', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Viáticos alimentarios ($)</label>
                  <input
                    id="inp-viaticos"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.viaticos}
                    onChange={e => handleFieldChange('costosInCompany', 'viaticos', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Traslados Locales ($)</label>
                  <input
                    id="inp-traslado"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.traslado}
                    onChange={e => handleFieldChange('costosInCompany', 'traslado', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Equipamiento Adicional ($)</label>
                  <input
                    id="inp-equipamientoAdicional"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.equipamientoAdicional}
                    onChange={e => handleFieldChange('costosInCompany', 'equipamientoAdicional', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Personal Adicional ($)</label>
                  <input
                    id="inp-personalAdicional"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.personalAdicional}
                    onChange={e => handleFieldChange('costosInCompany', 'personalAdicional', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Personalización de Contenidos ($)</label>
                  <input
                    id="inp-personalizacionContenido"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.personalizacionContenido}
                    onChange={e => handleFieldChange('costosInCompany', 'personalizacionContenido', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
                <div className={fieldContainer}>
                  <label className={labelStyle}>Reuniones Previas con Cliente ($)</label>
                  <input
                    id="inp-reunionesCliente"
                    type="number"
                    disabled={!showInCompany}
                    value={activeBudget.costosInCompany.reunionesCliente}
                    onChange={e => handleFieldChange('costosInCompany', 'reunionesCliente', parseFloat(e.target.value) || 0)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'financiero':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="form-financiero">
            <div className={fieldContainer}>
              <label className={labelStyle}>Margen Deseado Objetivo (%)</label>
              <input
                id="inp-margenDeseado"
                type="number"
                min="1"
                max="95"
                value={activeBudget.variablesFinancieras.margenDeseado}
                onChange={e => handleFieldChange('variablesFinancieras', 'margenDeseado', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Rentabilidad Mínima Aceptable (%)</label>
              <input
                id="inp-rentabilidadMinima"
                type="number"
                min="1"
                max="90"
                value={activeBudget.variablesFinancieras.rentabilidadMinima}
                onChange={e => handleFieldChange('variablesFinancieras', 'rentabilidadMinima', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Impuesto IVA (%)</label>
              <input
                id="inp-ivaPorcentaje"
                type="number"
                value={activeBudget.variablesFinancieras.ivaPorcentaje}
                onChange={e => handleFieldChange('variablesFinancieras', 'ivaPorcentaje', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Retenciones e Impuestos Directos (%)</label>
              <input
                id="inp-retencionesPorcentaje"
                type="number"
                value={activeBudget.variablesFinancieras.retencionesPorcentaje}
                onChange={e => handleFieldChange('variablesFinancieras', 'retencionesPorcentaje', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Colchón por Inflación / Imprevistos (%)</label>
              <input
                id="inp-inflacionFactor"
                type="number"
                value={activeBudget.variablesFinancieras.inflacionFactor}
                onChange={e => handleFieldChange('variablesFinancieras', 'inflacionFactor', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Promedio Descuento Comercial (%)</label>
              <input
                id="inp-descuentoComercial"
                type="number"
                value={activeBudget.variablesFinancieras.descuentoComercial}
                onChange={e => handleFieldChange('variablesFinancieras', 'descuentoComercial', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Pérdida Equivalente en Becas / Promociones (%)</label>
              <input
                id="inp-promocionesBecasEquivalente"
                type="number"
                value={activeBudget.variablesFinancieras.promocionesBecasEquivalente}
                onChange={e => handleFieldChange('variablesFinancieras', 'promocionesBecasEquivalente', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Cuotas de Financiación Ofrecidas</label>
              <input
                id="inp-cuotasFinanciacion"
                type="number"
                min="1"
                value={activeBudget.variablesFinancieras.cuotasFinanciacion}
                onChange={e => handleFieldChange('variablesFinancieras', 'cuotasFinanciacion', parseFloat(e.target.value) || 1)}
                className={inputStyle}
              />
            </div>
            <div className={fieldContainer}>
              <label className={labelStyle}>Interés por Financiación (%)</label>
              <input
                id="inp-interesFinanciacionPorcentaje"
                type="number"
                value={activeBudget.variablesFinancieras.interesFinanciacionPorcentaje}
                onChange={e => handleFieldChange('variablesFinancieras', 'interesFinanciacionPorcentaje', parseFloat(e.target.value) || 0)}
                className={inputStyle}
              />
            </div>
          </div>
        );

      case 'kpis':
        return <KPIWidget results={results} expectedAlumnos={activeBudget.datosGenerales.alumnosEsperados} currency={currency} />;

      case 'simulacion':
        return <SimulationSlider training={activeBudget} currency={currency} />;

      case 'costos':
        return <CostBreakdownChart training={activeBudget} currency={currency} />;

      case 'recomendaciones':
        return <RecommendationsPanel recommendations={recommendations} />;

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen overflow-hidden text-white font-sans bg-[#121213]" id="pricing-calculator-root">
      
      {/* 1. SIDEBAR PANEL */}
      <div className="w-full md:w-80 shrink-0 h-1/3 md:h-full border-b md:border-b-0 border-white/10">
        <BudgetList
          budgets={budgets}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onAdd={handleAddNew}
          onDuplicate={handleDuplicate}
          onDelete={handleDelete}
        />
      </div>

      {/* 2. MAIN CORE APPLICATION AREA */}
      <div className="flex-1 flex flex-col overflow-y-auto md:overflow-hidden h-2/3 md:h-full bg-[#121213]">
        
        {/* CENTER COLUMN: COST CENTER FORM EDITORS & LIVE METRICS */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto flex flex-col gap-5" id="editor-column">
          
          {/* Header Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#1e1e1f] p-4 rounded-lg border border-white/5">
            <div>
              <span className="text-[9px] bg-[#D4FF00]/10 text-[#D4FF00] px-2 py-0.5 rounded font-black tracking-wider uppercase">
                {activeBudget.datosGenerales.modalidad}
              </span>
              <h2 className="text-sm font-bold text-white mt-1 leading-tight line-clamp-1">
                {activeBudget.datosGenerales.nombre}
              </h2>
            </div>
            
            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                id="btn-export-csv"
                onClick={handleExportCSV}
                title="Exportar Reporte Comercial CSV"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#282829] border border-white/10 hover:border-[#D4FF00]/40 text-white rounded text-xs transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#D4FF00]" />
                <span className="hidden lg:inline">Exportar CSV</span>
              </button>

              <button
                id="btn-print"
                onClick={() => window.print()}
                title="Imprimir Presupuesto Académico"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#282829] border border-white/10 hover:border-white/30 text-white rounded text-xs transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-white/70" />
                <span className="hidden lg:inline">Imprimir</span>
              </button>

              <button
                id="btn-reset"
                onClick={handleResetPresets}
                title="Restaurar valores de marca de fábrica"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-black/40 border border-white/5 text-white/50 hover:text-white rounded text-xs transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Currency Configuration Selector Panel */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1e1e1f]/40 p-4 rounded-lg border border-white/5" id="currency-selector-panel">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-[#D4FF00] uppercase tracking-widest text-[10px]">MONEDA DE TRABAJO:</span>
              <div className="inline-flex rounded-md p-0.5 bg-black/40 border border-white/5">
                <button
                  id="btn-currency-ars"
                  onClick={() => handleCurrencyToggle('ARS')}
                  className={`px-3 py-1 text-xs font-bold rounded transition-all cursor-pointer ${
                    currency === 'ARS'
                      ? 'bg-[#D4FF00] text-black shadow font-black'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Pesos (ARS)
                </button>
                <button
                  id="btn-currency-usd"
                  onClick={() => handleCurrencyToggle('USD')}
                  className={`px-3 py-1 text-xs font-bold rounded transition-all cursor-pointer ${
                    currency === 'USD'
                      ? 'bg-[#D4FF00] text-black shadow font-black'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Dólares (USD)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-white/50 text-[11px]">Tipo de Cambio (ARS/USD):</span>
              <div className="relative flex items-center">
                <span className="absolute left-2.5 text-xs text-white/40 font-mono">$</span>
                <input
                  id="inp-exchange-rate"
                  type="number"
                  min="1"
                  value={exchangeRate}
                  onChange={e => setExchangeRate(Math.max(1, parseFloat(e.target.value) || 1000))}
                  className="pl-6 pr-2.5 py-1 w-28 text-xs font-bold bg-black/40 border border-white/10 rounded text-white focus:outline-none focus:border-[#D4FF00]"
                />
              </div>
            </div>
          </div>

          {/* Minimalist Top KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-[#1e1e1f]/60 p-4 rounded-lg border border-white/5" id="top-kpi-strip">
            {/* Precio Sugerido */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Precio Sugerido</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-[#D4FF00]">
                  {formatCurrency(results.precioRecomendado, currency)}
                </span>
                <span className="text-[9px] text-white/40">con IVA: {formatCurrency(results.precioRecomendadoFinalConIva, currency)}</span>
              </div>
            </div>

            {/* Margen Real */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Margen Real</span>
              <div className="flex items-baseline gap-2">
                <span className={`text-lg font-black ${
                  results.margenReal >= 30 ? 'text-emerald-400' : results.margenReal < 15 ? 'text-rose-400' : 'text-[#D4FF00]'
                }`}>
                  {results.margenReal.toFixed(1)}%
                </span>
                <span className="text-[9px] text-white/40">Obj: {activeBudget.variablesFinancieras.margenDeseado}%</span>
              </div>
            </div>

            {/* Ganancia Total */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Ganancia Esperada</span>
              <div className="flex items-baseline gap-2">
                <span className={`text-lg font-black ${results.gananciaTotal >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrency(results.gananciaTotal, currency)}
                </span>
                <div className="text-[9px] text-white/40 flex flex-col leading-none gap-0.5">
                  <span>ROI: {results.rentabilidad.toFixed(0)}%</span>
                  {!!results.costoUniversidadTotal && (
                    <span className="text-amber-400 font-semibold" title="30% Comisión Universidad">
                      Univ: -{formatCurrency(results.costoUniversidadTotal, currency)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Punto de Equilibrio */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold text-white/50 tracking-wider uppercase">Punto de Equilibrio</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-white">
                  {results.breakEvenAlumnos} alumnos
                </span>
                <span className="text-[9px] text-white/40">Costo/al: {formatCurrency(results.costoPorAlumno, currency)}</span>
              </div>
            </div>
          </div>

          {/* Form tab controllers */}
          <div className="flex flex-wrap gap-1.5 pb-2" id="tab-headers">
            {[
              { id: 'general', label: 'General' },
              { id: 'docentes', label: 'Docentes & Contenido' },
              { id: 'plataforma', label: 'Sistemas & Materiales' },
              { id: 'marketing', label: 'Marketing & Admin' },
              { id: 'adicionales', label: 'Presencial / In-Company' },
              { id: 'financiero', label: 'Finanzas & Márgenes' },
              { id: 'kpis', label: 'Métricas & KPIs' },
              { id: 'simulacion', label: 'Simulador' },
              { id: 'costos', label: 'Gráficos de Costos' },
              { id: 'recomendaciones', label: 'Sugerencias Advisor' }
            ].map(t => (
              <button
                key={t.id}
                id={`tab-ctrl-${t.id}`}
                onClick={() => setActiveTab(t.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-md border transition-all cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-[#D4FF00] text-black border-[#D4FF00] shadow-md font-black'
                    : 'bg-[#1a1a1b] border-white/5 text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Form Content body */}
          <div className="flex-1 bg-[#181819] p-5 rounded-lg border border-white/5 shadow-inner">
            {renderTabContent()}
          </div>

          {/* Import / Export JSON Backup tools footer */}
          <div className="bg-[#1e1e1f] p-3 rounded-lg border border-white/5 text-xs flex flex-wrap justify-between items-center gap-3">
            <span className="text-white/40 font-medium">Respaldos y Configuración</span>
            <div className="flex items-center gap-3">
              <button
                id="btn-export-json"
                onClick={handleExportJSON}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-black/20 hover:bg-[#282829] border border-white/10 rounded text-white/80 transition-colors cursor-pointer"
              >
                <Download className="w-3 h-3" />
                Descargar Respaldo JSON
              </button>

              <label className="flex items-center gap-1.5 px-2.5 py-1 bg-black/20 hover:bg-[#282829] border border-white/10 rounded text-white/80 transition-colors cursor-pointer">
                <Upload className="w-3 h-3" />
                Subir Respaldo
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </label>
            </div>
            {importError && <p className="text-rose-400 text-[10px] w-full mt-1 text-right">{importError}</p>}
          </div>

        </div>

      </div>

      {/* 3. PRINT REPORT OVERLAY VIEW (Only active inside window.print() style targets) */}
      <div className="hidden print:block absolute inset-0 bg-white text-black p-8 font-sans" id="print-view-document">
        <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-6">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-black">DARKGRID</h1>
            <p className="text-xs uppercase font-bold tracking-widest text-gray-500">Cybersecurity Training Leaders</p>
          </div>
          <div className="text-right">
            <h2 className="text-md font-bold text-gray-800">REPORTE DE VIABILIDAD COMERCIAL</h2>
            <p className="text-xs text-gray-400">Generado el: {new Date().toLocaleDateString('es-AR')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2 uppercase">DATOS GENERALES</h3>
            <p className="text-xs mb-1"><strong>Nombre:</strong> {activeBudget.datosGenerales.nombre}</p>
            <p className="text-xs mb-1"><strong>Categoría:</strong> {activeBudget.datosGenerales.categoria}</p>
            <p className="text-xs mb-1"><strong>Modalidad:</strong> {activeBudget.datosGenerales.modalidad}</p>
            <p className="text-xs mb-1"><strong>Nivel:</strong> {activeBudget.datosGenerales.nivel}</p>
            <p className="text-xs mb-1"><strong>Semanas:</strong> {activeBudget.datosGenerales.duracionSemanas} | <strong>Horas:</strong> {activeBudget.datosGenerales.cantidadHoras}</p>
            <p className="text-xs mb-1"><strong>Alumnos esperados:</strong> {activeBudget.datosGenerales.alumnosEsperados} (Mín: {activeBudget.datosGenerales.alumnosMinimo} | Máx: {activeBudget.datosGenerales.alumnosMaximo})</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2 uppercase">KPI DE PRICING Y ESTRATEGIA</h3>
            <p className="text-xs mb-1"><strong>Precio Recomendado de Venta (Neto):</strong> {formatCurrency(results.precioRecomendado, currency)}</p>
            <p className="text-xs mb-1"><strong>Precio con IVA ({activeBudget.variablesFinancieras.ivaPorcentaje}%):</strong> {formatCurrency(results.precioRecomendadoFinalConIva, currency)}</p>
            <p className="text-xs mb-1"><strong>Cuota Sugerida ({activeBudget.variablesFinancieras.cuotasFinanciacion} cuotas):</strong> {formatCurrency(results.cuotaFinanciadaSugerida, currency)}</p>
            <p className="text-xs mb-1"><strong>Margen Neto Operativo Real:</strong> {results.margenReal.toFixed(1)}%</p>
            <p className="text-xs mb-1"><strong>Punto de Equilibrio:</strong> {results.breakEvenAlumnos} alumnos</p>
            <p className="text-xs mb-1"><strong>Ganancia Esperada:</strong> {formatCurrency(results.gananciaTotal, currency)}</p>
            {!!results.costoUniversidadTotal && (
              <p className="text-xs mb-1 text-amber-700"><strong>Comisión Universidad (30%):</strong> -{formatCurrency(results.costoUniversidadTotal, currency)}</p>
            )}
          </div>
        </div>

        <h3 className="text-sm font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2 uppercase">RESUMEN DE COSTOS</h3>
        <table className="w-full text-xs text-left border-collapse border border-gray-200 mb-6">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-300 text-[10px] uppercase">
              <th className="p-2 border border-gray-200">Concepto de Costo</th>
              <th className="p-2 border border-gray-200 text-right">Amortización / Costo</th>
              <th className="p-2 border border-gray-200 text-right">Porcentaje Share</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border border-gray-200">Honorarios Docentes Totales</td>
              <td className="p-2 border border-gray-200 text-right">{formatCurrency(results.costoFijo, currency)}</td>
              <td className="p-2 border border-gray-200 text-right">{((results.costoFijo / results.costoTotal) * 100).toFixed(1)}%</td>
            </tr>
            <tr>
              <td className="p-2 border border-gray-200">Costo Adquisición Variable (Marketing)</td>
              <td className="p-2 border border-gray-200 text-right">{formatCurrency(results.costoVariableTotal, currency)}</td>
              <td className="p-2 border border-gray-200 text-right">{((results.costoVariableTotal / results.costoTotal) * 100).toFixed(1)}%</td>
            </tr>
            <tr className="font-bold bg-gray-50">
              <td className="p-2 border border-gray-200 text-lg">Costo Total Operativo</td>
              <td className="p-2 border border-gray-200 text-right text-lg">{formatCurrency(results.costoTotal, currency)}</td>
              <td className="p-2 border border-gray-200 text-right text-lg">100.0%</td>
            </tr>
          </tbody>
        </table>

        <div className="border-t border-black pt-4 text-[9px] text-gray-400 text-center">
          DARKGRID Brand Manual Compliance Standard Document. Todos los derechos reservados.
        </div>
      </div>

      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1e1e1f] border border-white/10 rounded-lg max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">¿Restaurar valores de fábrica?</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              ¿Deseas restaurar los presupuestos iniciales de DARKGRID? Perderás permanentemente todas tus capacitaciones personalizadas y cambios actuales.
            </p>
            <div className="flex justify-end gap-2">
              <button
                id="btn-confirm-reset-cancel"
                onClick={() => setShowResetConfirm(false)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded text-xs font-semibold cursor-pointer transition-colors"
              >
                Cancelar
              </button>
              <button
                id="btn-confirm-reset-ok"
                onClick={() => {
                  setBudgets(INITIAL_PRESETS);
                  setSelectedId(INITIAL_PRESETS[0].id);
                  localStorage.setItem('darkgrid_budgets', JSON.stringify(INITIAL_PRESETS));
                  setShowResetConfirm(false);
                }}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-bold cursor-pointer transition-colors"
              >
                Restaurar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
