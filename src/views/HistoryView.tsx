import { useMemo, useState } from 'react';
import { Check, Copy, FolderOpen, History, Trash2 } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Field, FieldLabel } from '@ui-sdk/react/field';
import { FileInput, FileInputTrigger } from '@ui-sdk/react/file-input';
import { Input } from '@ui-sdk/react/input';
import { ComparisonBarChart } from '../components/charts/ComparisonBarChart';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { ExportButton } from '../components/ui/ExportButton';
import { Segmented } from '../components/ui/Segmented';
import { formatSimulationValue, labelForKey } from '../lib/labels';
import { parseImportedSimulations } from '../lib/simulationGuard';
import type { Mechanism, SavedSimulation } from '../types';

const moduleLabel: Record<Mechanism, string> = {
  conduction: 'Conducción',
  convection: 'Convección',
  radiation: 'Radiación',
};

const moduleTone: Record<Mechanism, 'warm' | 'cold' | 'rad'> = {
  conduction: 'warm',
  convection: 'cold',
  radiation: 'rad',
};

const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso));

interface HistoryViewProps {
  simulations: SavedSimulation[];
  onLoad: (simulation: SavedSimulation) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onNameChange: (id: string, name: string) => void;
  onImport: (simulations: SavedSimulation[]) => void;
  onNotice: (message: string) => void;
}

const visibleEntries = (record: SavedSimulation['results']) =>
  Object.entries(record).flatMap(([key, value]) => {
    const label = labelForKey(key);
    if (!label) return [];
    return [{ key, label, text: formatSimulationValue(key, value) }];
  });

export function HistoryView({
  simulations,
  onLoad,
  onDelete,
  onDuplicate,
  onNameChange,
  onImport,
  onNotice,
}: HistoryViewProps) {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<Mechanism | 'all'>('all');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [pendingDelete, setPendingDelete] = useState<SavedSimulation | null>(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return simulations.filter((simulation) => {
      if (moduleFilter !== 'all' && simulation.module !== moduleFilter) return false;
      if (!needle) return true;
      return simulation.name.toLowerCase().includes(needle) || simulation.practice.toLowerCase().includes(needle);
    });
  }, [moduleFilter, query, simulations]);

  const heatTrend = useMemo(
    () =>
      simulations.flatMap((simulation) => {
        const heat = simulation.results.q;
        if (typeof heat !== 'number' || !Number.isFinite(heat)) return [];
        const shortName = simulation.name.length > 18 ? `${simulation.name.slice(0, 16)}…` : simulation.name;
        return [{ label: shortName, calor: heat }];
      }),
    [simulations],
  );

  const compared = simulations.filter((simulation) => compareIds.includes(simulation.id)).slice(0, 2);
  const comparisonKeys = Array.from(new Set(compared.flatMap((item) => Object.keys(item.results)))).filter((key) =>
    Boolean(labelForKey(key)),
  );

  const toggleCompare = (id: string) => {
    setCompareIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 2) return [current[1], id];
      return [...current, id];
    });
  };

  const handleImportFile = async (file: File) => {
    try {
      const text = await file.text();
      const imported = parseImportedSimulations(text);
      if (imported.length === 0) {
        onNotice('No se encontraron simulaciones válidas.');
        return;
      }
      onImport(imported);
      onNotice(`Importadas: ${imported.length}`);
    } catch {
      onNotice('No se pudo leer el JSON.');
    }
  };

  const importControl = (
    <FileInput
      accept="application/json,.json"
      onValueChange={(files) => {
        const file = files?.[0];
        if (file) void handleImportFile(file);
      }}
    >
      <FileInputTrigger>
        Importar
      </FileInputTrigger>
    </FileInput>
  );

  if (simulations.length === 0) {
    return (
      <Card title="Historial de prácticas" subtitle="Aún no hay simulaciones guardadas.">
        <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-border p-6 text-center">
          <History size={36} className="text-muted-foreground" aria-hidden="true" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Guarda una práctica desde cualquier módulo para cargarla, duplicarla o exportar sus resultados.
          </p>
          <div className="mt-4">{importControl}</div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <Badge tone="neutral">Prácticas guardadas</Badge>
        <h2 className="mt-3 text-2xl font-semibold">Historial de prácticas</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Filtra, compara dos corridas, duplica o importa un JSON exportado antes.
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <Field className="min-w-0 flex-1">
          <FieldLabel>Buscar simulaciones</FieldLabel>
          <Input value={query} onValueChange={setQuery} placeholder="Nombre o práctica" />
        </Field>
        <div className="flex flex-wrap items-end gap-2">
          <Segmented
            label="Módulo"
            value={moduleFilter}
            onValueChange={setModuleFilter}
            options={[
              { value: 'all', label: 'Todas' },
              { value: 'conduction', label: 'Conducción' },
              { value: 'convection', label: 'Convección' },
              { value: 'radiation', label: 'Radiación' },
            ]}
          />
          <ExportButton filename="thermalab-historial.json" data={simulations} label="Exportar todo" />
          {importControl}
        </div>
      </div>

      {heatTrend.length > 0 ? (
        <Card title="Calor de las prácticas guardadas" subtitle="Cada barra es el calor transferido (W) de una simulación del historial.">
          <ComparisonBarChart data={heatTrend} dataKey="calor" name="Calor (W)" color="var(--chart-1)" />
        </Card>
      ) : null}

      {compared.length === 2 && (
        <Card title="Comparación" subtitle="Dos corridas lado a lado">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Magnitud</th>
                  {compared.map((item) => (
                    <th key={item.id} className="pb-2 pr-3 font-medium text-foreground">
                      {item.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonKeys.map((key) => (
                  <tr key={key} className="border-t border-border">
                    <td className="py-2 pr-3">{labelForKey(key)}</td>
                    {compared.map((item) => (
                      <td key={item.id} className="font-mono-num py-2 pr-3">
                        {formatSimulationValue(key, item.results[key] ?? null)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {filtered.map((simulation) => (
          <article key={simulation.id} className="lab-surface p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone={moduleTone[simulation.module]}>{moduleLabel[simulation.module]}</Badge>
                  <span className="text-xs font-medium text-muted-foreground">{formatDate(simulation.timestamp)}</span>
                  <label className="ml-auto inline-flex min-h-11 items-center gap-2 text-sm font-medium">
                    <Checkbox
                      checked={compareIds.includes(simulation.id)}
                      onCheckedChange={() => toggleCompare(simulation.id)}
                    >
                      <CheckboxIndicator>
                        <Check size={14} aria-hidden="true" />
                      </CheckboxIndicator>
                    </Checkbox>
                    Comparar {simulation.name}
                  </label>
                </div>
                <Field>
                  <FieldLabel>Renombrar {simulation.name}</FieldLabel>
                  <Input
                    value={simulation.name}
                    onValueChange={(next) => onNameChange(simulation.id, next)}
                  />
                </Field>
                <p className="mt-2 text-sm text-muted-foreground">{simulation.practice}</p>
                <div className="mt-3 grid gap-2 text-xs md:grid-cols-3">
                  {visibleEntries(simulation.results)
                    .slice(0, 6)
                    .map((entry) => (
                      <span key={entry.key} className="truncate rounded-md bg-muted px-2 py-1">
                        {entry.label}: <span className="font-mono-num">{entry.text}</span>
                      </span>
                    ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 lg:justify-end">
                <Button type="button" data-variant="solid" onClick={() => onLoad(simulation)}>
                  <FolderOpen size={16} aria-hidden="true" />
                  Cargar {simulation.name}
                </Button>
                <Button type="button" onClick={() => onDuplicate(simulation.id)}>
                  <Copy size={16} aria-hidden="true" />
                  Duplicar {simulation.name}
                </Button>
                <ExportButton
                  filename={`${simulation.name || 'simulacion'}.json`}
                  data={simulation}
                  label={`Exportar ${simulation.name}`}
                />
                <Button type="button" data-variant="destructive" onClick={() => setPendingDelete(simulation)}>
                  <Trash2 size={16} aria-hidden="true" />
                  Eliminar {simulation.name}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Eliminar simulación"
        message={`¿Eliminar «${pendingDelete?.name ?? ''}» del historial local? Esta acción no se puede deshacer.`}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) onDelete(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
