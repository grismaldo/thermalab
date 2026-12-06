import { ArrowRight, Flame, Play, ThermometerSun, Waves } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import { Separator } from '@ui-sdk/react/separator';
import { HeroVisual } from '../components/charts/HeroVisual';
import { Badge } from '../components/ui/Badge';
import type { Mechanism, ViewId } from '../types';

interface DashboardProps {
  onNavigate: (view: ViewId) => void;
  stats: {
    total: number;
    completedPractices: number;
    activeModules: number;
    lastModule: Mechanism | null;
  };
}

const cards = [
  {
    id: 'conduction' as const,
    title: 'Conducción',
    icon: Flame,
    tone: 'warm' as const,
    copy: 'Pared plana, multicapa, cilindro y esfera. Resistencias, perfiles y radio crítico.',
  },
  {
    id: 'convection' as const,
    title: 'Convección',
    icon: Waves,
    tone: 'cold' as const,
    copy: 'Placa o cilindro, caudal, Reynolds, Nusselt, Prandtl, Biot y natural frente a forzada.',
  },
  {
    id: 'radiation' as const,
    title: 'Radiación',
    icon: ThermometerSun,
    tone: 'rad' as const,
    copy: 'Cuerpo negro, Wien, superficies grises y balance emitido, absorbido y neto.',
  },
];

const steps = [
  { n: '01', title: 'Ajusta variables', copy: 'Materiales, fluidos, geometría y temperaturas en vivo.' },
  { n: '02', title: 'Observa el fenómeno', copy: 'Diagrama, fórmula sustituida y gráficos al instante.' },
  { n: '03', title: 'Guarda e informa', copy: 'Historial local, JSON, CSV e informe imprimible.' },
];

export function Dashboard({ onNavigate, stats }: DashboardProps) {
  return (
    <div className="space-y-12">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Badge tone="neutral">Laboratorio virtual · UTM</Badge>
          <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight md:text-6xl">ThermaLab</h2>
          <p className="mt-3 max-w-xl text-lg font-medium text-foreground md:text-xl">
            Ves el calor. No una hoja de cálculo.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Conducción, convección y radiación con física verificable — Fourier, Newton y Stefan-Boltzmann —
            listas para demostrar en clase.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              data-variant="solid"
              onClick={() => onNavigate(stats.lastModule ?? 'conduction')}
            >
              <Play size={18} aria-hidden="true" />
              {stats.total > 0 ? 'Continuar práctica' : 'Empezar por conducción'}
            </Button>
          </div>
        </div>
        <div className="stage p-4 md:p-6">
          <HeroVisual />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3" aria-label="Módulos del laboratorio">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="card-link transition duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="grid size-11 place-items-center rounded-xl border border-border bg-muted">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <Badge tone={card.tone}>{card.title}</Badge>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.copy}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                Abrir módulo
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Button>
          );
        })}
      </section>

      <ol className="grid gap-6 sm:grid-cols-3">
        {steps.map((step) => (
          <li key={step.n}>
            <p className="font-mono-num text-xs font-semibold tracking-widest text-muted-foreground">{step.n}</p>
            <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
          </li>
        ))}
      </ol>

      <Separator />

      <dl className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <dt className="text-muted-foreground">Simulaciones</dt>
          <dd className="font-mono-num mt-1 text-2xl font-semibold">{stats.total}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Prácticas distintas</dt>
          <dd className="font-mono-num mt-1 text-2xl font-semibold">{stats.completedPractices}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Módulos usados</dt>
          <dd className="font-mono-num mt-1 text-2xl font-semibold">{stats.activeModules}/3</dd>
        </div>
      </dl>
    </div>
  );
}
