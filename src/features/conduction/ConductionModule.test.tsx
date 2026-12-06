import { render, screen } from '@testing-library/react';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';
import { calculateFlatConduction } from '../../lib/calculations';
import { ConductionModule } from './ConductionModule';

test('la práctica de ladrillo sigue en 432 W', () => {
  expect(calculateFlatConduction(0.72, 10, 0.2, 30, 18).q).toBeCloseTo(432, 6);
});

test('un agente encuentra los controles de conducción', async () => {
  const agent = createAgent();
  render(<ConductionModule loadedSimulation={null} onLoaded={() => undefined} onSave={() => undefined} />);

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }

  const labels = components.map((entry) => entry.label);
  for (const label of ['Nombre de la simulación', 'Geometría', 'Material', 'Espesor', 'Área']) {
    expect(labels, `${label} no está en la página`).toContain(label);
  }
});
