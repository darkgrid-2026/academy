import {
  PricingTraining,
  CalculatedResults,
  ScenarioComparison,
  Recomendacion,
  ModalidadType
} from './types';

// Helper to format currency supporting both ARS and USD
export function formatCurrency(value: number, currency: 'ARS' | 'USD' = 'ARS'): string {
  if (currency === 'USD') {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
    // Standard format is e.g. "$1,500" - prefix with US for maximum clarity
    return formatted.startsWith('$') ? 'US' + formatted : 'US$ ' + formatted;
  } else {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }
}

// Convert all monetary fields in a budget between ARS and USD
export function convertBudget(budget: PricingTraining, toCurrency: 'ARS' | 'USD', exchangeRate: number): PricingTraining {
  const factor = toCurrency === 'USD' ? (1 / exchangeRate) : exchangeRate;

  return {
    ...budget,
    costosDocentes: {
      ...budget.costosDocentes,
      valorHoraDocente: Math.round(budget.costosDocentes.valorHoraDocente * factor * 100) / 100,
      costoAdicionalFijo: Math.round(budget.costosDocentes.costoAdicionalFijo * factor * 100) / 100,
    },
    desarrolloContenidos: {
      ...budget.desarrolloContenidos,
      costoHoraDesarrollo: Math.round(budget.desarrolloContenidos.costoHoraDesarrollo * factor * 100) / 100,
    },
    costosPlataforma: {
      ...budget.costosPlataforma,
      zoom: Math.round(budget.costosPlataforma.zoom * factor * 100) / 100,
      meet: Math.round(budget.costosPlataforma.meet * factor * 100) / 100,
      lms: Math.round(budget.costosPlataforma.lms * factor * 100) / 100,
      hosting: Math.round(budget.costosPlataforma.hosting * factor * 100) / 100,
      dominio: Math.round(budget.costosPlataforma.dominio * factor * 100) / 100,
      licencias: Math.round(budget.costosPlataforma.licencias * factor * 100) / 100,
      herramientasIA: Math.round(budget.costosPlataforma.herramientasIA * factor * 100) / 100,
      software: Math.round(budget.costosPlataforma.software * factor * 100) / 100,
      laboratoriosCloud: Math.round(budget.costosPlataforma.laboratoriosCloud * factor * 100) / 100,
      plataformasCloud: Math.round(budget.costosPlataforma.plataformasCloud * factor * 100) / 100,
    },
    costosMarketing: {
      ...budget.costosMarketing,
      publicidad: Math.round(budget.costosMarketing.publicidad * factor * 100) / 100,
      disenoGrafico: Math.round(budget.costosMarketing.disenoGrafico * factor * 100) / 100,
      communityManager: Math.round(budget.costosMarketing.communityManager * factor * 100) / 100,
      emailMarketing: Math.round(budget.costosMarketing.emailMarketing * factor * 100) / 100,
      landingPage: Math.round(budget.costosMarketing.landingPage * factor * 100) / 100,
      videoPromocional: Math.round(budget.costosMarketing.videoPromocional * factor * 100) / 100,
      fotografia: Math.round(budget.costosMarketing.fotografia * factor * 100) / 100,
      cacEstimado: Math.round(budget.costosMarketing.cacEstimado * factor * 100) / 100,
    },
    costosAdministrativos: {
      ...budget.costosAdministrativos,
      secretaria: Math.round(budget.costosAdministrativos.secretaria * factor * 100) / 100,
      administracion: Math.round(budget.costosAdministrativos.administracion * factor * 100) / 100,
      facturacion: Math.round(budget.costosAdministrativos.facturacion * factor * 100) / 100,
      atencionAlumno: Math.round(budget.costosAdministrativos.atencionAlumno * factor * 100) / 100,
      soporte: Math.round(budget.costosAdministrativos.soporte * factor * 100) / 100,
      gestionAcademica: Math.round(budget.costosAdministrativos.gestionAcademica * factor * 100) / 100,
      certificados: Math.round(budget.costosAdministrativos.certificados * factor * 100) / 100,
      otrosCostosIndirectos: Math.round(budget.costosAdministrativos.otrosCostosIndirectos * factor * 100) / 100,
    },
    costosMateriales: {
      ...budget.costosMateriales,
      pdf: Math.round(budget.costosMateriales.pdf * factor * 100) / 100,
      libros: Math.round(budget.costosMateriales.libros * factor * 100) / 100,
      laboratoriosFisicos: Math.round(budget.costosMateriales.laboratoriosFisicos * factor * 100) / 100,
      licenciasSoftwareIndividuales: Math.round(budget.costosMateriales.licenciasSoftwareIndividuales * factor * 100) / 100,
      equipamientoPorAlumno: Math.round(budget.costosMateriales.equipamientoPorAlumno * factor * 100) / 100,
      coffeeBreakAlumno: Math.round(budget.costosMateriales.coffeeBreakAlumno * factor * 100) / 100,
      alquilerSalaFisica: Math.round(budget.costosMateriales.alquilerSalaFisica * factor * 100) / 100,
      materialImpreso: Math.round(budget.costosMateriales.materialImpreso * factor * 100) / 100,
      credenciales: Math.round(budget.costosMateriales.credenciales * factor * 100) / 100,
      merchandising: Math.round(budget.costosMateriales.merchandising * factor * 100) / 100,
      kitBienvenida: Math.round(budget.costosMateriales.kitBienvenida * factor * 100) / 100,
    },
    costosPresenciales: {
      ...budget.costosPresenciales,
      alquilerAula: Math.round(budget.costosPresenciales.alquilerAula * factor * 100) / 100,
      proyector: Math.round(budget.costosPresenciales.proyector * factor * 100) / 100,
      audio: Math.round(budget.costosPresenciales.audio * factor * 100) / 100,
      internet: Math.round(budget.costosPresenciales.internet * factor * 100) / 100,
      coffee: Math.round(budget.costosPresenciales.coffee * factor * 100) / 100,
      personalApoyo: Math.round(budget.costosPresenciales.personalApoyo * factor * 100) / 100,
      seguridad: Math.round(budget.costosPresenciales.seguridad * factor * 100) / 100,
      limpieza: Math.round(budget.costosPresenciales.limpieza * factor * 100) / 100,
      estacionamiento: Math.round(budget.costosPresenciales.estacionamiento * factor * 100) / 100,
    },
    costosInCompany: {
      ...budget.costosInCompany,
      viajes: Math.round(budget.costosInCompany.viajes * factor * 100) / 100,
      hotel: Math.round(budget.costosInCompany.hotel * factor * 100) / 100,
      viaticos: Math.round(budget.costosInCompany.viaticos * factor * 100) / 100,
      traslado: Math.round(budget.costosInCompany.traslado * factor * 100) / 100,
      equipamientoAdicional: Math.round(budget.costosInCompany.equipamientoAdicional * factor * 100) / 100,
      personalAdicional: Math.round(budget.costosInCompany.personalAdicional * factor * 100) / 100,
      personalizacionContenido: Math.round(budget.costosInCompany.personalizacionContenido * factor * 100) / 100,
      reunionesCliente: Math.round(budget.costosInCompany.reunionesCliente * factor * 100) / 100,
    }
  };
}

// Helper to calculate everything for a training budget
export function calculatePricing(training: PricingTraining, customAlumnos?: number): CalculatedResults {
  const data = training.datosGenerales;
  const N = customAlumnos !== undefined ? customAlumnos : data.alumnosEsperados;
  
  // 1. Costos Docentes
  const doc = training.costosDocentes;
  const horasDocentesSum =
    doc.horasDictadas +
    doc.horasExtras * 1.5 + // Extras are counted with premium
    doc.horasPreparacion +
    doc.horasReuniones +
    doc.horasSeguimiento +
    doc.horasTutoria +
    doc.correccionTrabajos +
    doc.examenes +
    doc.mentorias;
  
  const costoDocenteTotal = horasDocentesSum * doc.valorHoraDocente + doc.costoAdicionalFijo;

  // 2. Desarrollo de Contenidos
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
  
  const costoContenidosTotal = horasContenidosSum * cont.costoHoraDesarrollo;

  // 3. Plataformas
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
  
  const costoPlataformaTotal = platSum * (plat.factorProporcionalidad / 100);

  // 4. Marketing
  const mkt = training.costosMarketing;
  const marketingFijo =
    mkt.publicidad +
    mkt.disenoGrafico +
    mkt.communityManager +
    mkt.emailMarketing +
    mkt.landingPage +
    mkt.videoPromocional +
    mkt.fotografia;
  
  const marketingVariable = mkt.cacEstimado * N;
  const costoMarketingTotal = marketingFijo + marketingVariable;

  // 5. Costos Administrativos
  const adm = training.costosAdministrativos;
  const administrativoFijo =
    adm.secretaria +
    adm.administracion +
    adm.facturacion +
    adm.atencionAlumno +
    adm.soporte +
    adm.gestionAcademica +
    adm.certificados +
    adm.otrosCostosIndirectos;

  // 6. Materiales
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
  
  const materialesVariableTotal = materialesVariableUnitario * N;
  const costoMaterialesTotal = materialesFijo + materialesVariableTotal;

  // 7. Costos Presenciales
  const pres = training.costosPresenciales;
  const costoPresencialesTotal =
    pres.alquilerAula +
    pres.proyector +
    pres.audio +
    pres.internet +
    pres.coffee +
    pres.personalApoyo +
    pres.seguridad +
    pres.limpieza +
    pres.estacionamiento;

  // 8. Costos In Company
  const inc = training.costosInCompany;
  const costoInCompanyTotal =
    inc.viajes +
    inc.hotel +
    inc.viaticos +
    inc.traslado +
    inc.equipamientoAdicional +
    inc.personalAdicional +
    inc.personalizacionContenido +
    inc.reunionesCliente;

  // Aggregation Fijo vs Variable
  // Fixed costs are independent of student count
  const costoFijo =
    costoDocenteTotal +
    costoContenidosTotal +
    costoPlataformaTotal +
    marketingFijo +
    administrativoFijo +
    materialesFijo +
    costoPresencialesTotal +
    costoInCompanyTotal;

  // Variable costs per student
  const costoVariablePorAlumno = mkt.cacEstimado + materialesVariableUnitario;
  const costoVariableTotal = costoVariablePorAlumno * N;

  // Base Total Cost
  const costoTotalBase = costoFijo + costoVariableTotal;
  
  // Apply Inflation factor buffer
  const bufferInflacion = 1 + (training.variablesFinancieras.inflacionFactor / 100);
  const costoTotal = costoTotalBase * bufferInflacion;

  // Cost splits
  const costoPorAlumno = N > 0 ? costoTotal / N : costoTotal;
  const costoPorHora = data.cantidadHoras > 0 ? costoTotal / data.cantidadHoras : 0;
  const costoPorClase = data.cantidadClases > 0 ? costoTotal / data.cantidadClases : 0;

  // Financial variables
  const fin = training.variablesFinancieras;
  const M = fin.margenDeseado / 100;
  const D = fin.descuentoComercial / 100;
  const P = fin.promocionesBecasEquivalente / 100;
  const CV = mkt.comisionesComercialesPorcentaje / 100;
  const CB = (adm.comisionesBancariasPorcentaje + adm.comisionesMercadoPagoPorcentaje) / 100;
  const R = fin.retencionesPorcentaje / 100;
  const esUniversidad = !!data.dictadoPorUniversidad;
  const univPorcentaje = esUniversidad ? 0.30 : 0;

  // We need to calculate the Price (Pr) such that after discounts (D), promos/becas (P),
  // commercial commissions (CV), bank fees (CB), retenciones (R), and university percentage (univPorcentaje), we cover cost + margin.
  // Net Factor = (1 - D) * (1 - P) * (1 - CV - CB - R - univPorcentaje)
  // We want: Pr * Net Factor * (1 - Margin) = CostPerStudent
  // Pr = CostPerStudent / (Net Factor * (1 - Margin))
  const netFactor = (1 - D) * (1 - P) * Math.max(0.05, (1 - CV - CB - R - univPorcentaje));

  // Minimum breakeven price (0% margin)
  const precioMinimo = netFactor > 0 ? costoPorAlumno / netFactor : costoPorAlumno;
  
  // Recommended price (desired margin M)
  const precioRecomendado = netFactor > 0 && M < 1 
    ? costoPorAlumno / (netFactor * (1 - M)) 
    : precioMinimo * 1.4;

  // Premium price (higher tier margin, 1.4x recommended or margin + 15%)
  const MPrem = Math.min(0.95, M + 0.15);
  const precioPremium = netFactor > 0 && MPrem < 1
    ? costoPorAlumno / (netFactor * (1 - MPrem))
    : precioRecomendado * 1.4;

  // Customer-facing Price incorporating VAT
  const ivaFactor = 1 + (fin.ivaPorcentaje / 100);
  const precioRecomendadoFinalConIva = precioRecomendado * ivaFactor;

  // Financing calculation (e.g. cuotas with interest)
  const interesFactor = 1 + (fin.interesFinanciacionPorcentaje / 100);
  const cuotaFinanciadaSugerida = fin.cuotasFinanciacion > 1
    ? (precioRecomendadoFinalConIva * interesFactor) / fin.cuotasFinanciacion
    : precioRecomendadoFinalConIva;

  // Financial Outcomes at Expected/Recommended level
  // Actual expected enrollment and selling at recommended price
  const nominalRevenue = precioRecomendado * N;
  const effectiveRevenue = nominalRevenue * (1 - D) * (1 - P);
  const afterCommissionsRevenue = effectiveRevenue * (1 - CV - CB - R - univPorcentaje);
  const costoUniversidadTotal = esUniversidad ? effectiveRevenue * 0.30 : 0;
  
  const gananciaTotal = afterCommissionsRevenue - costoTotal;
  const gananciaPorAlumno = N > 0 ? gananciaTotal / N : 0;
  
  const margenReal = effectiveRevenue > 0 ? (gananciaTotal / effectiveRevenue) * 100 : 0;
  const rentabilidad = costoTotal > 0 ? (gananciaTotal / costoTotal) * 100 : 0;
  const roi = rentabilidad; // standard ROI for training run

  // Break Even headcount
  // Let BE = Headcount
  // BE * Pr * NetFactor - BE * CostoVariablePorAlumno - CostoFijo = 0
  // BE = CostoFijo / (Pr * NetFactor - CostoVariablePorAlumno)
  const revenueContributionPerStudent = (precioRecomendado * netFactor) - (costoVariablePorAlumno * bufferInflacion);
  let breakEvenAlumnos = Math.ceil(costoFijo * bufferInflacion / Math.max(1, revenueContributionPerStudent));
  if (breakEvenAlumnos < 1 || breakEvenAlumnos > 1000) {
    breakEvenAlumnos = Math.ceil((costoFijo * bufferInflacion) / Math.max(1, precioRecomendado * 0.5));
  }

  return {
    costoTotal,
    costoFijo: costoFijo * bufferInflacion,
    costoVariableTotal: costoVariableTotal * bufferInflacion,
    costoVariablePorAlumno: costoVariablePorAlumno * bufferInflacion,
    costoPorAlumno,
    costoPorHora,
    costoPorClase,
    precioMinimo,
    precioRecomendado,
    precioPremium,
    precioRecomendadoFinalConIva,
    cuotaFinanciadaSugerida,
    gananciaTotal,
    gananciaPorAlumno,
    margenReal,
    breakEvenAlumnos,
    rentabilidad,
    roi,
    costoUniversidadTotal
  };
}

// Generate the scenario matrix (e.g. 8, 10, 15, 20, 30, 50 students or custom values)
export function calculateScenarios(training: PricingTraining): ScenarioComparison[] {
  const defaultSteps = [5, 10, 15, 20, 30, 50];
  const expected = training.datosGenerales.alumnosEsperados;
  const minimo = training.datosGenerales.alumnosMinimo;
  const maximo = training.datosGenerales.alumnosMaximo;
  
  // Combine custom constraints and standard steps sorted
  const steps = Array.from(new Set([
    ...defaultSteps,
    minimo,
    expected,
    maximo
  ])).filter(s => s > 0).sort((a, b) => a - b);

  // We compute the recommended price based on EXPECTED students. Then we apply that SAME price to all scenarios to see financial impact!
  const resultsExpected = calculatePricing(training, expected);
  const priceToUse = resultsExpected.precioRecomendado;

  return steps.map(alumnos => {
    // Calculate costs for this headcount
    const currentResults = calculatePricing(training, alumnos);
    
    // Revenue at the fixed recommended price
    const fin = training.variablesFinancieras;
    const D = fin.descuentoComercial / 100;
    const P = fin.promocionesBecasEquivalente / 100;
    const mkt = training.costosMarketing;
    const adm = training.costosAdministrativos;
    const CV = mkt.comisionesComercialesPorcentaje / 100;
    const CB = (adm.comisionesBancariasPorcentaje + adm.comisionesMercadoPagoPorcentaje) / 100;
    const R = fin.retencionesPorcentaje / 100;
    const esUniversidad = !!training.datosGenerales.dictadoPorUniversidad;
    const univPorcentaje = esUniversidad ? 0.30 : 0;
    const netFactor = (1 - D) * (1 - P) * Math.max(0.05, (1 - CV - CB - R - univPorcentaje));

    const nominalRev = priceToUse * alumnos;
    const effectiveRev = nominalRev * (1 - D) * (1 - P);
    const afterCommissionsRev = effectiveRev * (1 - CV - CB - R - univPorcentaje);

    const gananciaTotal = afterCommissionsRev - currentResults.costoTotal;
    const margen = effectiveRev > 0 ? (gananciaTotal / effectiveRev) * 100 : -100;

    let factible: 'Viable' | 'Riesgo' | 'No Viable' = 'No Viable';
    if (margen >= fin.margenDeseado) {
      factible = 'Viable';
    } else if (margen >= fin.rentabilidadMinima) {
      factible = 'Riesgo';
    }

    return {
      alumnos,
      costoTotal: currentResults.costoTotal,
      precioRecomendadoSugerido: priceToUse,
      ingresoTotal: effectiveRev,
      costoPorAlumno: currentResults.costoPorAlumno,
      gananciaTotal,
      margen,
      factible
    };
  });
}

// Generate smart financial advisory feedback dynamically
export function generateRecommendations(training: PricingTraining, results: CalculatedResults): Recomendacion[] {
  const list: Recomendacion[] = [];
  const data = training.datosGenerales;
  const doc = training.costosDocentes;
  const fin = training.variablesFinancieras;

  // 1. Check margin
  if (results.margenReal < fin.rentabilidadMinima) {
    list.push({
      tipo: 'warning',
      mensaje: 'Rentabilidad crítica',
      detalle: `El margen real (${results.margenReal.toFixed(0)}%) está por debajo de la rentabilidad mínima configurada (${fin.rentabilidadMinima}%). Se recomienda aumentar el precio sugerido en un ${Math.max(5, Math.ceil(fin.rentabilidadMinima - results.margenReal + 5))}% o reducir costos directos.`
    });
  } else if (results.margenReal < fin.margenDeseado) {
    list.push({
      tipo: 'info',
      mensaje: 'Margen por debajo del objetivo',
      detalle: `El margen real obtenido con ${data.alumnosEsperados} alumnos es ${results.margenReal.toFixed(0)}%. Para alcanzar tu meta del ${fin.margenDeseado}%, conviene aumentar el precio un ${Math.ceil(fin.margenDeseado - results.margenReal)}% o asegurar más alumnos.`
    });
  } else {
    list.push({
      tipo: 'success',
      mensaje: 'Margen saludable',
      detalle: `¡Excelente! El margen real estimado es de ${results.margenReal.toFixed(0)}%, superando el objetivo del ${fin.margenDeseado}%.`
    });
  }

  // 2. Check break even versus expected enrollment
  if (results.breakEvenAlumnos > data.alumnosEsperados) {
    list.push({
      tipo: 'warning',
      mensaje: 'Punto de equilibrio inalcanzable',
      detalle: `El punto de equilibrio requiere ${results.breakEvenAlumnos} alumnos, pero esperás recibir ${data.alumnosEsperados}. Estás operando a pérdida en este volumen. Considerá aumentar el precio mínimo o amortizar contenidos.`
    });
  } else if (results.breakEvenAlumnos >= data.alumnosEsperados * 0.8) {
    list.push({
      tipo: 'info',
      mensaje: 'Punto de equilibrio ajustado',
      detalle: `Se requiere el ${(results.breakEvenAlumnos / data.alumnosEsperados * 100).toFixed(0)}% de los alumnos esperados (${results.breakEvenAlumnos} de ${data.alumnosEsperados}) solo para cubrir costos. Un par de cancelaciones pondrán el curso en pérdida.`
    });
  } else {
    list.push({
      tipo: 'success',
      mensaje: 'Bajo riesgo de punto de equilibrio',
      detalle: `El punto de equilibrio se logra con solo ${results.breakEvenAlumnos} alumnos (de los ${data.alumnosEsperados} esperados). Tenés alta viabilidad comercial.`
    });
  }

  // 3. Share of teaching fees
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
  const costoDocenteTotal = horasDocentesSum * doc.valorHoraDocente + doc.costoAdicionalFijo;
  const teachingShare = results.costoTotal > 0 ? (costoDocenteTotal / results.costoTotal) * 100 : 0;

  if (teachingShare > 60) {
    list.push({
      tipo: 'warning',
      mensaje: 'Alto costo docente',
      detalle: `Los honorarios docentes representan el ${teachingShare.toFixed(0)}% del costo total. Considerá optimizar las horas de tutoría o escalar la cantidad de alumnos para licuar este costo fijo.`
    });
  } else if (teachingShare > 40) {
    list.push({
      tipo: 'info',
      mensaje: 'Estructura docente estándar',
      detalle: `El costo docente representa el ${teachingShare.toFixed(0)}% del total, un rango saludable para capacitaciones de alta especialización técnica.`
    });
  }

  // 4. Modality insights
  if (data.modalidad === 'Workshop Presencial' || data.modalidad === 'Bootcamp') {
    list.push({
      tipo: 'info',
      mensaje: 'Potencial de digitalización',
      detalle: 'Podrías ofrecer una versión híbrida o 100% online (Workshop Online) para eliminar costos de aula, proyector, catering y viáticos, mejorando el margen en un 15-20%.'
    });
  }

  // 5. Scalability
  const nextTarget = Math.ceil(data.alumnosEsperados * 1.25);
  const nextResults = calculatePricing(training, nextTarget);
  const incrementalRevenue = (nextResults.gananciaTotal - results.gananciaTotal);
  if (incrementalRevenue > 0) {
    list.push({
      tipo: 'success',
      mensaje: 'Apalancamiento de escala',
      detalle: `Con solo un 25% más de alumnos (${nextTarget} alumnos), tu rentabilidad total aumenta un ${((nextResults.gananciaTotal / Math.max(1, results.gananciaTotal) - 1) * 100).toFixed(0)}% debido a que los costos de desarrollo de contenido ya están cubiertos.`
    });
  }

  return list;
}

// Preset courses to load on first launch (scaled to Argentine Pesos - ARS)
export const INITIAL_PRESETS: PricingTraining[] = [
  {
    id: '1',
    fechaCreacion: '2026-07-01T10:00:00Z',
    version: 1,
    datosGenerales: {
      nombre: 'Diplomatura en Seguridad Ofensiva y Red Teaming',
      categoria: 'Ciberseguridad Avanzada',
      modalidad: 'Diplomatura Universitaria',
      duracionSemanas: 16,
      cantidadHoras: 120,
      cantidadClases: 40,
      alumnosEsperados: 25,
      alumnosMinimo: 12,
      alumnosMaximo: 35,
      nivel: 'Especialización',
      dictadoPorUniversidad: true
    },
    costosDocentes: {
      valorHoraDocente: 75000,
      horasDictadas: 120,
      horasExtras: 10,
      horasPreparacion: 20,
      horasReuniones: 8,
      horasSeguimiento: 15,
      horasTutoria: 20,
      correccionTrabajos: 12,
      examenes: 6,
      mentorias: 10,
      costoAdicionalFijo: 500000
    },
    desarrolloContenidos: {
      horasDisenoInstruccional: 30,
      horasInvestigacion: 20,
      horasPresentaciones: 25,
      horasGrabacion: 10,
      horasEdicion: 10,
      horasLaboratorios: 40,
      horasProduccionAudiovisual: 12,
      horasRevision: 15,
      costoHoraDesarrollo: 35000
    },
    costosPlataforma: {
      zoom: 40000,
      meet: 0,
      lms: 120000,
      hosting: 30000,
      dominio: 15000,
      licencias: 200000,
      herramientasIA: 50000,
      software: 150000,
      laboratoriosCloud: 450000,
      plataformasCloud: 300000,
      factorProporcionalidad: 100
    },
    costosMarketing: {
      publicidad: 1200000,
      disenoGrafico: 400000,
      communityManager: 350000,
      emailMarketing: 80000,
      landingPage: 150000,
      videoPromocional: 500000,
      fotografia: 0,
      comisionesComercialesPorcentaje: 5,
      cacEstimado: 45000
    },
    costosAdministrativos: {
      secretaria: 300000,
      administracion: 250000,
      facturacion: 100000,
      atencionAlumno: 200000,
      soporte: 150000,
      gestionAcademica: 250000,
      certificados: 80000,
      comisionesBancariasPorcentaje: 1.5,
      comisionesMercadoPagoPorcentaje: 3.99,
      otrosCostosIndirectos: 150000
    },
    costosMateriales: {
      pdf: 5000,
      libros: 0,
      laboratoriosFisicos: 0,
      licenciasSoftwareIndividuales: 15000,
      equipamientoPorAlumno: 0,
      coffeeBreakAlumno: 0,
      alquilerSalaFisica: 0,
      materialImpreso: 0,
      credenciales: 5000,
      merchandising: 25000,
      kitBienvenida: 20000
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
      margenDeseado: 40,
      rentabilidadMinima: 25,
      ivaPorcentaje: 21,
      retencionesPorcentaje: 3,
      inflacionFactor: 10,
      descuentoComercial: 10,
      promocionesBecasEquivalente: 15,
      cuotasFinanciacion: 6,
      interesFinanciacionPorcentaje: 12
    }
  },
  {
    id: '2',
    fechaCreacion: '2026-07-03T14:30:00Z',
    version: 1,
    datosGenerales: {
      nombre: 'Curso de Hacking Ético Profesional',
      categoria: 'Ciberseguridad Inicial',
      modalidad: 'Curso',
      duracionSemanas: 8,
      cantidadHoras: 48,
      cantidadClases: 16,
      alumnosEsperados: 18,
      alumnosMinimo: 8,
      alumnosMaximo: 25,
      nivel: 'Intermedio',
      dictadoPorUniversidad: false
    },
    costosDocentes: {
      valorHoraDocente: 50000,
      horasDictadas: 48,
      horasExtras: 0,
      horasPreparacion: 10,
      horasReuniones: 4,
      horasSeguimiento: 8,
      horasTutoria: 12,
      correccionTrabajos: 8,
      examenes: 4,
      mentorias: 0,
      costoAdicionalFijo: 0
    },
    desarrolloContenidos: {
      horasDisenoInstruccional: 15,
      horasInvestigacion: 10,
      horasPresentaciones: 15,
      horasGrabacion: 0,
      horasEdicion: 0,
      horasLaboratorios: 20,
      horasProduccionAudiovisual: 0,
      horasRevision: 8,
      costoHoraDesarrollo: 30000
    },
    costosPlataforma: {
      zoom: 20000,
      meet: 0,
      lms: 80000,
      hosting: 15000,
      dominio: 15000,
      licencias: 100000,
      herramientasIA: 25000,
      software: 80000,
      laboratoriosCloud: 200000,
      plataformasCloud: 150000,
      factorProporcionalidad: 100
    },
    costosMarketing: {
      publicidad: 600000,
      disenoGrafico: 200000,
      communityManager: 150000,
      emailMarketing: 40000,
      landingPage: 100000,
      videoPromocional: 150000,
      fotografia: 0,
      comisionesComercialesPorcentaje: 5,
      cacEstimado: 35000
    },
    costosAdministrativos: {
      secretaria: 150000,
      administracion: 100000,
      facturacion: 50000,
      atencionAlumno: 100000,
      soporte: 80000,
      gestionAcademica: 150000,
      certificados: 50000,
      comisionesBancariasPorcentaje: 1.5,
      comisionesMercadoPagoPorcentaje: 3.99,
      otrosCostosIndirectos: 50000
    },
    costosMateriales: {
      pdf: 5000,
      libros: 0,
      laboratoriosFisicos: 0,
      licenciasSoftwareIndividuales: 10000,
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
      inflacionFactor: 8,
      descuentoComercial: 5,
      promocionesBecasEquivalente: 10,
      cuotasFinanciacion: 3,
      interesFinanciacionPorcentaje: 6
    }
  },
  {
    id: '3',
    fechaCreacion: '2026-07-05T09:15:00Z',
    version: 1,
    datosGenerales: {
      nombre: 'Capacitación DevSecOps Corporativo',
      categoria: 'Ciberseguridad Empresarial',
      modalidad: 'Capacitación In Company',
      duracionSemanas: 4,
      cantidadHoras: 32,
      cantidadClases: 8,
      alumnosEsperados: 15,
      alumnosMinimo: 10,
      alumnosMaximo: 20,
      nivel: 'Avanzado',
      dictadoPorUniversidad: false
    },
    costosDocentes: {
      valorHoraDocente: 120000,
      horasDictadas: 32,
      horasExtras: 0,
      horasPreparacion: 15,
      horasReuniones: 10,
      horasSeguimiento: 10,
      horasTutoria: 5,
      correccionTrabajos: 5,
      examenes: 0,
      mentorias: 8,
      costoAdicionalFijo: 0
    },
    desarrolloContenidos: {
      horasDisenoInstruccional: 25,
      horasInvestigacion: 15,
      horasPresentaciones: 20,
      horasGrabacion: 0,
      horasEdicion: 0,
      horasLaboratorios: 30,
      horasProduccionAudiovisual: 0,
      horasRevision: 10,
      costoHoraDesarrollo: 50000
    },
    costosPlataforma: {
      zoom: 0,
      meet: 0,
      lms: 50000,
      hosting: 0,
      dominio: 0,
      licencias: 0,
      herramientasIA: 50000,
      software: 100000,
      laboratoriosCloud: 400000,
      plataformasCloud: 200000,
      factorProporcionalidad: 50
    },
    costosMarketing: {
      publicidad: 0,
      disenoGrafico: 100000,
      communityManager: 0,
      emailMarketing: 0,
      landingPage: 0,
      videoPromocional: 0,
      fotografia: 0,
      comisionesComercialesPorcentaje: 10,
      cacEstimado: 0
    },
    costosAdministrativos: {
      secretaria: 100000,
      administracion: 200000,
      facturacion: 100000,
      atencionAlumno: 0,
      soporte: 50000,
      gestionAcademica: 200000,
      certificados: 100000,
      comisionesBancariasPorcentaje: 1.0,
      comisionesMercadoPagoPorcentaje: 0,
      otrosCostosIndirectos: 100000
    },
    costosMateriales: {
      pdf: 10000,
      libros: 0,
      laboratoriosFisicos: 0,
      licenciasSoftwareIndividuales: 20000,
      equipamientoPorAlumno: 0,
      coffeeBreakAlumno: 0,
      alquilerSalaFisica: 0,
      materialImpreso: 0,
      credenciales: 10000,
      merchandising: 50000,
      kitBienvenida: 40000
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
      viajes: 800000,
      hotel: 600000,
      viaticos: 400000,
      traslado: 200000,
      equipamientoAdicional: 300000,
      personalAdicional: 0,
      personalizacionContenido: 1200000,
      reunionesCliente: 300000
    },
    variablesFinancieras: {
      margenDeseado: 50,
      rentabilidadMinima: 30,
      ivaPorcentaje: 21,
      retencionesPorcentaje: 3.5,
      inflacionFactor: 12,
      descuentoComercial: 0,
      promocionesBecasEquivalente: 0,
      cuotasFinanciacion: 1,
      interesFinanciacionPorcentaje: 0
    }
  }
];
