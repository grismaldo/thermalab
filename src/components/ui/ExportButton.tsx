import { Download } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';

interface ExportButtonProps {
  filename: string;
  data: unknown;
  label?: string;
}

export function ExportButton({ filename, data, label = 'Exportar datos' }: ExportButtonProps) {
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Button type="button" onClick={handleExport}>
      <Download size={16} aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
