import { CircleHelp } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import type { ViewId } from '../../types';
import { NAV_ITEMS } from './navigation';

interface HeaderProps {
  activeView: ViewId;
  dark: boolean;
  onNavigate: (view: ViewId) => void;
  onOpenHelp: () => void;
  onToggleTheme: (dark: boolean) => void;
}

export function Header({ activeView, dark, onNavigate, onOpenHelp, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="thermal-strip h-1 w-full" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/icon.png"
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-lg"
          />
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold tracking-tight md:text-xl">ThermaLab</h1>
            <p className="hidden truncate text-xs text-muted-foreground sm:block">
              Laboratorio virtual de transferencia de calor
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <Button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className="nav-tab min-h-10 w-auto flex-row px-3"
                >
                  <Icon size={16} aria-hidden="true" />
                  <span className="hidden xl:inline">{item.label}</span>
                  <span className="xl:hidden">{item.shortLabel}</span>
                </Button>
              );
            })}
          </nav>
          <div className="ml-1 flex items-center gap-2 rounded-lg border border-border px-2 py-1">
            <span className="sr-only" id="theme-label">
              Modo oscuro
            </span>
            <Switch
              checked={dark}
              onCheckedChange={onToggleTheme}
              aria-labelledby="theme-label"
            >
              <SwitchThumb />
            </Switch>
          </div>
          <Button type="button" onClick={onOpenHelp} aria-label="Abrir guía de laboratorio">
            <CircleHelp size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Guía</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
