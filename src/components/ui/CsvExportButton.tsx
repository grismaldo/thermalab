import { FileSpreadsheet } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import { downloadTextFile, recordsToCsv } from '../../lib/csv';
import type { SimulationValue } from '../../types';

interface CsvExportButtonProps {
  filename: string;
  records: Array<Record<string, SimulationValue>>;
}

export function CsvExportButton({ filename, records }: CsvExportButtonProps) {
  return (
    <Button
      type="button"
      onClick={() => downloadTextFile(filename, recordsToCsv(records), 'text/csv;charset=utf-8')}
    >
      <FileSpreadsheet size={16} aria-hidden="true" />
      <span>CSV</span>
    </Button>
  );
}
