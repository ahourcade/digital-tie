/**
 * Planes mensuales de Digital Tie.
 * Regla comercial: sin precios ni "desde". Cada plan se cotiza en una llamada.
 * Cada plan se presenta primero por el resultado y después por lo que incluye.
 */
export interface Plan {
  slug: string;
  n: string;
  name: string;
  result: string; // el resultado que logra (va primero)
  featured?: boolean;
}

export const PLANS: Plan[] = [
  { slug: 'base', n: '01', name: 'Base', result: 'Tener presencia profesional y medir lo que pasa.' },
  { slug: 'crecimiento', n: '02', name: 'Crecimiento', result: 'Atraer clientes nuevos todos los meses.', featured: true },
  { slug: 'departamento', n: '03', name: 'Departamento de marketing', result: 'Tener un equipo de marketing propio sin contratarlo.' },
  { slug: 'departamento-plus', n: '04', name: 'Departamento Plus', result: 'Una marca con presencia humana constante.' },
];

/** Qué incluye cada plan. true = incluido; false = no incluido; string = detalle. Un valor por plan, en el orden de PLANS. */
export type Cell = string | boolean;
export const PLAN_GROUPS: { group: string; rows: { label: string; values: Cell[] }[] }[] = [
  {
    group: 'Contenido',
    rows: [
      { label: 'Piezas de contenido por mes', values: ['4', '8', '8', '8'] },
      { label: 'Carrusel semanal', values: [false, true, true, true] },
    ],
  },
  {
    group: 'Pauta',
    rows: [
      { label: 'Meta Ads (Facebook e Instagram)', values: [true, true, true, true] },
      { label: 'Google Ads', values: [false, true, true, true] },
    ],
  },
  {
    group: 'Medición',
    rows: [
      { label: 'Tablero de resultados en tiempo real', values: [true, true, true, true] },
      { label: 'Reporte mensual con análisis', values: [true, true, true, true] },
      { label: 'Reunión mensual de estrategia', values: [false, true, true, true] },
    ],
  },
  {
    group: 'Producción audiovisual',
    rows: [
      { label: 'Producción real con filmación', values: [false, false, 'Cada dos meses · 4 contenidos', 'Todos los meses'] },
    ],
  },
];

export const MODULES = [
  { n: 'A', name: 'Sitio web o tienda online' },
  { n: 'B', name: 'Chatbot con IA para responder consultas' },
  { n: 'C', name: 'Seguimiento de leads hasta la venta (CRM)' },
];
