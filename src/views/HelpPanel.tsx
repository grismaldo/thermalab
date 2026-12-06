import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@ui-sdk/react/drawer';
import { Separator } from '@ui-sdk/react/separator';
import { GLOSSARY, KEYBOARD_SHORTCUTS } from '../lib/glossary';

interface HelpPanelProps {
  open: boolean;
  onClose: () => void;
}

export function HelpPanel({ open, onClose }: HelpPanelProps) {
  return (
    <Drawer
      open={open}
      side="right"
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DrawerBackdrop />
      <DrawerContent className="help-sheet">
        <div className="flex items-start justify-between gap-3">
          <div>
            <DrawerTitle>Guía de laboratorio</DrawerTitle>
            <DrawerDescription>
              ThermaLab es un laboratorio virtual: cambia una variable y ves al instante el calor, el diagrama y la
              fórmula con números sustituidos.
            </DrawerDescription>
          </div>
          <DrawerClose>Cerrar</DrawerClose>
        </div>
        <Separator />
        <div className="min-h-0 flex-1 overflow-y-auto">
          <h3 className="text-sm font-semibold">Atajos</h3>
          <ul className="mt-2 space-y-2">
            {KEYBOARD_SHORTCUTS.map((item) => (
              <li key={item.keys} className="flex gap-3 text-sm">
                <kbd className="font-mono-num shrink-0 rounded-md bg-muted px-2 py-0.5">{item.keys}</kbd>
                <span>{item.action}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-sm font-semibold">Glosario</h3>
          <dl className="mt-3 space-y-4">
            {GLOSSARY.map((item) => (
              <div key={item.term}>
                <dt className="font-semibold">
                  {item.term}
                  {item.symbol ? (
                    <span className="font-mono-num ml-2 text-xs font-medium text-muted-foreground">{item.symbol}</span>
                  ) : null}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
