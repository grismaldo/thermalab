import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { createAgent, registerTools } from '@ui-sdk/react/agent';
import { Toast, ToastDescription, ToastRegion, ToastTitle, createToaster } from '@ui-sdk/react/toast';
import { Header } from './components/layout/Header';
import { BottomTabBar } from './components/layout/BottomTabBar';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSimulationHistory } from './hooks/useSimulationHistory';
import type { NewSimulation, SavedSimulation, ViewId } from './types';
import { Dashboard } from './views/Dashboard';
import { HelpPanel } from './views/HelpPanel';
import { HistoryView } from './views/HistoryView';

const ConductionModule = lazy(() =>
  import('./features/conduction/ConductionModule').then((mod) => ({ default: mod.ConductionModule })),
);
const ConvectionModule = lazy(() =>
  import('./features/convection/ConvectionModule').then((mod) => ({ default: mod.ConvectionModule })),
);
const RadiationModule = lazy(() =>
  import('./features/radiation/RadiationModule').then((mod) => ({ default: mod.RadiationModule })),
);

const developers = 'Grismaldo Bope';

function ModuleFallback() {
  return (
    <div className="lab-surface grid min-h-64 place-items-center text-sm text-muted-foreground" role="status">
      Cargando módulo…
    </div>
  );
}

export default function App() {
  const [activeView, setActiveView] = useLocalStorage<ViewId>('thermalab:view', 'dashboard');
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('thermalab:theme', 'dark');
  const [loadedSimulation, setLoadedSimulation] = useState<SavedSimulation | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [toaster] = useState(() => createToaster());
  const {
    simulations,
    stats,
    saveSimulation,
    deleteSimulation,
    updateSimulationName,
    duplicateSimulation,
    importSimulations,
  } = useSimulationHistory();

  const notify = useCallback(
    (message: string) => {
      toaster(message);
    },
    [toaster],
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'dark' ? '#171717' : '#ffffff');
  }, [theme]);

  useEffect(() => {
    const agent = createAgent({
      allow: (step) => (step.confirm ? window.confirm(step.confirm) : true),
    });
    try {
      return registerTools(agent, { allow: () => true });
    } catch {
      return undefined;
    }
  }, []);

  const handleLoaded = useCallback(() => {
    setLoadedSimulation(null);
  }, []);

  const handleSave = useCallback(
    (simulation: NewSimulation) => {
      const saved = saveSimulation(simulation);
      notify(`Guardado: ${saved.name}`);
    },
    [notify, saveSimulation],
  );

  const handleLoad = useCallback(
    (simulation: SavedSimulation) => {
      setLoadedSimulation(simulation);
      setActiveView(simulation.module);
      notify(`Cargado: ${simulation.name}`);
    },
    [notify, setActiveView],
  );

  const handleDuplicate = useCallback(
    (id: string) => {
      const copy = duplicateSimulation(id);
      if (copy) notify(`Duplicado: ${copy.name}`);
    },
    [duplicateSimulation, notify],
  );

  useKeyboardShortcuts({
    onNavigate: setActiveView,
    onToggleHelp: () => setHelpOpen((open) => !open),
    onCloseHelp: () => setHelpOpen(false),
  });

  const content = useMemo(() => {
    if (activeView === 'conduction') {
      return (
        <Suspense fallback={<ModuleFallback />}>
          <ConductionModule loadedSimulation={loadedSimulation} onLoaded={handleLoaded} onSave={handleSave} />
        </Suspense>
      );
    }
    if (activeView === 'convection') {
      return (
        <Suspense fallback={<ModuleFallback />}>
          <ConvectionModule loadedSimulation={loadedSimulation} onLoaded={handleLoaded} onSave={handleSave} />
        </Suspense>
      );
    }
    if (activeView === 'radiation') {
      return (
        <Suspense fallback={<ModuleFallback />}>
          <RadiationModule loadedSimulation={loadedSimulation} onLoaded={handleLoaded} onSave={handleSave} />
        </Suspense>
      );
    }
    if (activeView === 'history') {
      return (
        <HistoryView
          simulations={simulations}
          onLoad={handleLoad}
          onDelete={deleteSimulation}
          onDuplicate={handleDuplicate}
          onNameChange={updateSimulationName}
          onImport={importSimulations}
          onNotice={notify}
        />
      );
    }
    return <Dashboard onNavigate={setActiveView} stats={stats} />;
  }, [
    activeView,
    deleteSimulation,
    handleDuplicate,
    handleLoad,
    handleLoaded,
    handleSave,
    importSimulations,
    loadedSimulation,
    notify,
    simulations,
    stats,
    updateSimulationName,
    setActiveView,
  ]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <a href="#contenido" className="skip-link no-print">
          Saltar al contenido
        </a>
        <Header
          activeView={activeView}
          dark={theme === 'dark'}
          onNavigate={setActiveView}
          onOpenHelp={() => setHelpOpen(true)}
          onToggleTheme={(dark) => setTheme(dark ? 'dark' : 'light')}
        />
        <ToastRegion toaster={toaster} aria-label="Avisos">
          {() => (
            <Toast>
              <ToastTitle />
              <ToastDescription />
            </Toast>
          )}
        </ToastRegion>
        <main id="contenido" className="mx-auto max-w-7xl px-4 pb-28 pt-5 md:px-6 md:pb-8">
          <AnimatePresence mode="wait">
            <motion.section
              key={activeView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="min-w-0"
            >
              {content}
            </motion.section>
          </AnimatePresence>
        </main>
        <div id="thermalab-print-report" className="print-report" aria-hidden="true" />
        <BottomTabBar activeView={activeView} onNavigate={setActiveView} />
        <footer className="no-print mx-auto max-w-7xl px-4 pb-8 text-xs text-muted-foreground md:px-6">
          <span>ThermaLab — Transferencia de calor · {developers}</span>
        </footer>
        <HelpPanel open={helpOpen} onClose={() => setHelpOpen(false)} />
      </div>
    </MotionConfig>
  );
}
