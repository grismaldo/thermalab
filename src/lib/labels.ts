import { getFluid } from './fluids';
import { getMaterial } from './materials';
import { getSurface } from './surfaces';
import type { SimulationValue } from '../types';

const KEY_LABELS: Record<string, string> = {
  mode: 'Geometría',
  materialId: 'Material',
  k: 'Conductividad térmica',
  length: 'Longitud característica',
  area: 'Área',
  hotC: 'Temperatura caliente',
  coldC: 'Temperatura fría',
  innerRadius: 'Radio interior',
  outerRadius: 'Radio exterior',
  axialLength: 'Longitud axial',
  layer1L: 'Espesor de la primera capa',
  layer2L: 'Espesor de la segunda capa',
  layer3L: 'Espesor de la tercera capa',
  filmH: 'Coeficiente de película',
  q: 'Calor transferido',
  resistance: 'Resistencia térmica',
  efficiency: 'Aislamiento',
  heatFlux: 'Flujo de calor',
  overallU: 'Coeficiente global',
  rCritical: 'Radio crítico',
  fluidId: 'Fluido',
  geometry: 'Geometría',
  velocity: 'Velocidad',
  flowRate: 'Caudal volumétrico',
  surfaceC: 'Temperatura superficial',
  fluidC: 'Temperatura del fluido',
  rho: 'Densidad',
  mu: 'Viscosidad',
  Pr: 'Número de Prandtl',
  re: 'Número de Reynolds',
  nu: 'Número de Nusselt',
  h: 'Coeficiente de convección',
  pr: 'Número de Prandtl',
  regime: 'Régimen',
  naturalH: 'Convección natural',
  naturalQ: 'Calor en convección natural',
  ra: 'Número de Rayleigh',
  biot: 'Número de Biot',
  lumpedValid: 'Capacidad concentrada válida',
  surfaceId: 'Superficie',
  surfaceName: 'Superficie',
  epsilon: 'Emisividad',
  ambientC: 'Temperatura ambiente',
  surfaceK: 'Temperatura superficial absoluta',
  ambientK: 'Temperatura ambiente absoluta',
  blackbodyPower: 'Emisión del cuerpo negro',
  emittedPower: 'Potencia emitida',
  absorbedPower: 'Potencia absorbida',
  netFlux: 'Flujo neto',
  sigma: 'Constante de Stefan-Boltzmann',
  wienPeakUm: 'Pico de Wien',
  hRad: 'Coeficiente radiativo',
  name: 'Nombre',
  practice: 'Práctica',
};

const VALUE_LABELS: Record<string, string> = {
  flat: 'Plana',
  multilayer: 'Multicapa',
  cylinder: 'Cilindro',
  sphere: 'Esfera',
  plate: 'Placa',
  true: 'Sí',
  false: 'No',
};

export const labelForKey = (key: string): string | null => KEY_LABELS[key] ?? null;

export const formatSimulationValue = (key: string, value: SimulationValue): string => {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Sí' : 'No';
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return '—';
    if (Math.abs(value) >= 10000 || (Math.abs(value) > 0 && Math.abs(value) < 0.001)) {
      return value.toExponential(2);
    }
    return new Intl.NumberFormat('es-EC', {
      maximumFractionDigits: 4,
      minimumFractionDigits: 0,
    }).format(value);
  }

  if (key === 'materialId') return getMaterial(value).name;
  if (key === 'fluidId') return getFluid(value).name;
  if (key === 'surfaceId') return getSurface(value).name;
  return VALUE_LABELS[value] ?? value;
};
