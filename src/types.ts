export type ModalidadType =
  | 'Diplomatura Universitaria'
  | 'Curso'
  | 'Workshop Online'
  | 'Workshop Presencial'
  | 'Bootcamp'
  | 'Capacitación In Company'
  | 'Charla'
  | 'Programa Corporativo';

export type NivelType = 'Principiante' | 'Intermedio' | 'Avanzado' | 'Especialización';

export interface DatosGenerales {
  nombre: string;
  categoria: string;
  modalidad: ModalidadType;
  duracionSemanas: number;
  cantidadHoras: number;
  cantidadClases: number;
  alumnosEsperados: number;
  alumnosMinimo: number;
  alumnosMaximo: number;
  nivel: NivelType;
  dictadoPorUniversidad?: boolean;
}

export interface CostosDocentes {
  valorHoraDocente: number;
  horasDictadas: number;
  horasExtras: number;
  horasPreparacion: number;
  horasReuniones: number;
  horasSeguimiento: number;
  horasTutoria: number;
  correccionTrabajos: number;
  examenes: number;
  mentorias: number;
  costoAdicionalFijo: number; // For flat speaker/teacher fees
}

export interface DesarrolloContenidos {
  horasDisenoInstruccional: number;
  horasInvestigacion: number;
  horasPresentaciones: number;
  horasGrabacion: number;
  horasEdicion: number;
  horasLaboratorios: number;
  horasProduccionAudiovisual: number;
  horasRevision: number;
  costoHoraDesarrollo: number;
}

export interface CostosPlataforma {
  zoom: number;
  meet: number;
  lms: number;
  hosting: number;
  dominio: number;
  licencias: number;
  herramientasIA: number;
  software: number;
  laboratoriosCloud: number;
  plataformasCloud: number;
  factorProporcionalidad: number; // Percentage (e.g. 50%) allocated to this course run
}

export interface CostosMarketing {
  publicidad: number;
  disenoGrafico: number;
  communityManager: number;
  emailMarketing: number;
  landingPage: number;
  videoPromocional: number;
  fotografia: number;
  comisionesComercialesPorcentaje: number; // e.g. 10% for salesmen
  cacEstimado: number; // Direct CAC per student if any
}

export interface CostosAdministrativos {
  secretaria: number;
  administracion: number;
  facturacion: number;
  atencionAlumno: number;
  soporte: number;
  gestionAcademica: number;
  certificados: number;
  comisionesBancariasPorcentaje: number;
  comisionesMercadoPagoPorcentaje: number;
  otrosCostosIndirectos: number;
}

export interface CostosMateriales {
  pdf: number; // per student
  libros: number; // per student
  laboratoriosFisicos: number; // per student
  licenciasSoftwareIndividuales: number; // per student
  equipamientoPorAlumno: number; // per student
  coffeeBreakAlumno: number; // per student
  alquilerSalaFisica: number; // flat fee
  materialImpreso: number; // per student
  credenciales: number; // per student
  merchandising: number; // per student
  kitBienvenida: number; // per student
}

export interface CostosPresenciales {
  alquilerAula: number; // flat fee
  proyector: number; // flat fee
  audio: number; // flat fee
  internet: number; // flat fee
  coffee: number; // flat fee
  personalApoyo: number; // flat fee
  seguridad: number; // flat fee
  limpieza: number; // flat fee
  estacionamiento: number; // flat fee
}

export interface CostosInCompany {
  viajes: number;
  hotel: number;
  viaticos: number;
  traslado: number;
  equipamientoAdicional: number;
  personalAdicional: number;
  personalizacionContenido: number;
  reunionesCliente: number;
}

export interface VariablesFinancieras {
  margenDeseado: number; // e.g. 40 for 40%
  rentabilidadMinima: number; // e.g. 20%
  ivaPorcentaje: number; // e.g. 21
  retencionesPorcentaje: number; // e.g. 3.5
  inflacionFactor: number; // e.g. 5 for 5% buffer
  descuentoComercial: number; // e.g. 10%
  promocionesBecasEquivalente: number; // % revenue loss or free seats equivalent (e.g. 15%)
  cuotasFinanciacion: number; // number of installments
  interesFinanciacionPorcentaje: number; // e.g. 10% financing interest
}

export interface PricingTraining {
  id: string;
  fechaCreacion: string;
  version: number;
  datosGenerales: DatosGenerales;
  costosDocentes: CostosDocentes;
  desarrolloContenidos: DesarrolloContenidos;
  costosPlataforma: CostosPlataforma;
  costosMarketing: CostosMarketing;
  costosAdministrativos: CostosAdministrativos;
  costosMateriales: CostosMateriales;
  costosPresenciales: CostosPresenciales;
  costosInCompany: CostosInCompany;
  variablesFinancieras: VariablesFinancieras;
}

export interface CalculatedResults {
  costoTotal: number;
  costoFijo: number;
  costoVariableTotal: number;
  costoVariablePorAlumno: number;
  costoPorAlumno: number;
  costoPorHora: number;
  costoPorClase: number;
  
  // Prices (without VAT/Financing)
  precioMinimo: number; // Breakeven price per student (with expected headcount)
  precioRecomendado: number; // Price to achieve desired margin
  precioPremium: number; // Price with high-tier margin (VIP value add)
  
  // Final customer-facing prices with Taxes / Finance Options
  precioRecomendadoFinalConIva: number;
  cuotaFinanciadaSugerida: number;

  gananciaTotal: number;
  gananciaPorAlumno: number;
  margenReal: number;
  breakEvenAlumnos: number; // Break even headcount at recommended price
  rentabilidad: number;
  roi: number;
  costoUniversidadTotal?: number;
}

export interface ScenarioComparison {
  alumnos: number;
  costoTotal: number;
  precioRecomendadoSugerido: number;
  ingresoTotal: number;
  costoPorAlumno: number;
  gananciaTotal: number;
  margen: number;
  factible: 'Viable' | 'Riesgo' | 'No Viable';
}

export interface Recomendacion {
  tipo: 'warning' | 'info' | 'success';
  mensaje: string;
  detalle: string;
}
