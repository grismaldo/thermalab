import { Printer } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import { escapeHtml } from '../../lib/html';
import { formatSimulationValue, labelForKey } from '../../lib/labels';
import type { SimulationValue } from '../../types';

interface PrintReportButtonProps {
  title: string;
  module: string;
  practice: string;
  parameters: Record<string, SimulationValue>;
  results: Record<string, SimulationValue>;
  formula?: string;
  substituted?: string;
  interpretation?: string;
}

const rowsFor = (record: Record<string, SimulationValue>): string =>
  Object.entries(record)
    .flatMap(([key, value]) => {
      const label = labelForKey(key);
      if (!label) return [];
      return [
        `<tr><td style="padding:6px; border-bottom:1px solid #e7e0d6;">${escapeHtml(label)}</td><td style="padding:6px; border-bottom:1px solid #e7e0d6;">${escapeHtml(formatSimulationValue(key, value))}</td></tr>`,
      ];
    })
    .join('');

export function PrintReportButton({
  title,
  module,
  practice,
  parameters,
  results,
  formula,
  substituted,
  interpretation,
}: PrintReportButtonProps) {
  const handlePrint = () => {
    const container = document.getElementById('thermalab-print-report');
    if (!container) return;

    container.innerHTML = `
      <article style="font-family: 'Rethink Sans', sans-serif; padding: 24px; color: #1c1916;">
        <h1 style="font-size: 22px; margin: 0 0 4px;">ThermaLab — Informe de práctica</h1>
        <p style="margin: 0 0 16px; color: #5c534a;">Universidad Técnica de Manabí · Transferencia de calor · Grismaldo Bope</p>
        <h2 style="font-size: 18px; margin: 0 0 8px;">${escapeHtml(title)}</h2>
        <p style="margin: 0 0 4px;"><strong>Módulo:</strong> ${escapeHtml(module)}</p>
        <p style="margin: 0 0 16px;"><strong>Práctica:</strong> ${escapeHtml(practice)}</p>
        <h3 style="font-size: 15px; margin: 16px 0 8px;">Parámetros</h3>
        <table style="width:100%; border-collapse: collapse; font-size: 13px;">
          <thead><tr><th style="text-align:left; padding:6px;">Magnitud</th><th style="text-align:left; padding:6px;">Valor</th></tr></thead>
          <tbody>${rowsFor(parameters)}</tbody>
        </table>
        <h3 style="font-size: 15px; margin: 16px 0 8px;">Resultados</h3>
        <table style="width:100%; border-collapse: collapse; font-size: 13px;">
          <thead><tr><th style="text-align:left; padding:6px;">Magnitud</th><th style="text-align:left; padding:6px;">Valor</th></tr></thead>
          <tbody>${rowsFor(results)}</tbody>
        </table>
        ${
          formula
            ? `<h3 style="font-size: 15px; margin: 16px 0 8px;">Fórmula</h3><pre style="background:#f6f3ee; padding:12px; border-radius:8px; white-space:pre-wrap;">${escapeHtml(formula)}</pre>`
            : ''
        }
        ${
          substituted
            ? `<pre style="background:#fff6ea; padding:12px; border-radius:8px; white-space:pre-wrap;">${escapeHtml(substituted)}</pre>`
            : ''
        }
        ${interpretation ? `<p style="margin-top:16px; font-size:13px;">${escapeHtml(interpretation)}</p>` : ''}
        <p style="margin-top:24px; font-size:11px; color:#5c534a;">Generado con ThermaLab · ${escapeHtml(new Date().toLocaleString('es-EC'))}</p>
      </article>
    `;

    window.print();
  };

  return (
    <Button type="button" onClick={handlePrint}>
      <Printer size={16} aria-hidden="true" />
      <span>Informe PDF</span>
    </Button>
  );
}
