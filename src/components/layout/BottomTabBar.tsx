import { Button } from '@ui-sdk/react/button';
import type { ViewId } from '../../types';
import { NAV_ITEMS } from './navigation';

interface BottomTabBarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

export function BottomTabBar({ activeView, onNavigate }: BottomTabBarProps) {
  return (
    <nav
      className="bottom-tab-bar no-print fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 gap-1 rounded-2xl border border-border bg-background/95 p-1 shadow-lg backdrop-blur-xl md:hidden"
      aria-label="Navegación principal"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeView === item.id;
        return (
          <Button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            aria-label={item.label}
            className="nav-tab"
          >
            <Icon size={18} aria-hidden="true" />
            <span className="max-w-full truncate text-[11px] font-medium leading-none">{item.shortLabel}</span>
          </Button>
        );
      })}
    </nav>
  );
}
