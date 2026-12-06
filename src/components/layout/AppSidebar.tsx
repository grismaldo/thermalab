import { CircleHelp } from 'lucide-react';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import type { ViewId } from '../../types';
import { NAV_ITEMS } from './navigation';

interface AppSidebarProps {
  activeView: ViewId;
  dark: boolean;
  onNavigate: (view: ViewId) => void;
  onOpenHelp: () => void;
  onToggleTheme: (dark: boolean) => void;
}

export function AppSidebar({ activeView, dark, onNavigate, onOpenHelp, onToggleTheme }: AppSidebarProps) {
  const { isMobile, setOpenMobile } = useSidebar();

  const go = (view: ViewId) => {
    onNavigate(view);
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="ThermaLab" onClick={() => go('dashboard')}>
              <img src="/icon.png" alt="" width={32} height={32} className="size-8 rounded-md" />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">ThermaLab</span>
                <span className="truncate text-xs text-muted-foreground">
                  Laboratorio virtual de transferencia de calor
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Módulos</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={activeView === item.id}
                      tooltip={item.label}
                      onClick={() => go(item.id)}
                    >
                      <Icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex h-8 items-center gap-2 px-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
              <Switch checked={dark} onCheckedChange={onToggleTheme} aria-label="Modo oscuro">
                <SwitchThumb />
              </Switch>
              <span className="text-sm group-data-[collapsible=icon]:hidden">Modo oscuro</span>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Guía" onClick={onOpenHelp}>
              <CircleHelp />
              <span>Guía</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
