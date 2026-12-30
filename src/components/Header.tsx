import {
  Download,
  Moon,
  Sun,
} from 'lucide-react';
import {
  Button,
  Tab,
  TabList,
  ToggleButton,
} from 'react-aria-components';
import type { AppTab, TestMode, ThemeMode } from '../types/personality';
import { PrivacyBadge } from './ui/PrivacyBadge';
import { VeritasLogo } from './ui/VeritasLogo';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  showTabs: boolean;
  mode: TestMode;
  answeredCount: number;
  totalQuestions: number;
  hasReport: boolean;
  onGoHome: () => void;
  onPrint: () => void;
  isDemoView: boolean;
  isSharedView: boolean;
}

export function Header({
  theme,
  onToggleTheme,
  showTabs,
  mode,
  answeredCount,
  totalQuestions,
  hasReport,
  onGoHome,
  onPrint,
  isDemoView,
  isSharedView,
}: HeaderProps) {
  const testTabLabel = isSharedView
    ? `Test (${totalQuestions})`
    : mode === 'rapid'
      ? `Test rapid (${answeredCount}/${totalQuestions})`
      : `Test complet (${answeredCount}/${totalQuestions})`;

  const tabs: { id: AppTab; label: string; requiresReport?: boolean }[] = [
    { id: 'rezumat', label: 'Rezumat profil', requiresReport: true },
    { id: 'test', label: testTabLabel },
    { id: 'lumini', label: 'Analiză lumini', requiresReport: true },
    { id: 'umbre', label: 'Analiză umbre', requiresReport: true },
    { id: 'moderat', label: 'Privire moderată', requiresReport: true },
    { id: 'integrare', label: 'Plan de integrare', requiresReport: true },
  ];

  return (
    <header className="print-hidden sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#111824]/90">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Stânga: Logo și titlu */}
        <Button
          onPress={onGoHome}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl pr-2 text-left transition hover:opacity-90"
          aria-label="VERITAS — mergi la pagina principală"
        >
          <VeritasLogo className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="leading-tight">
            <div className="text-[15px] font-extrabold tracking-[0.06em] text-slate-900 dark:text-white">
              VERITAS
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Testul fără filtru
            </div>
          </div>
        </Button>

        {/* Dreapta: confidențialitate, temă, PDF */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="hidden md:block">
            <PrivacyBadge />
          </div>

          <ToggleButton
            isSelected={theme === 'dark'}
            onChange={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Comută la modul luminos'
                : 'Comută la modul întunecat'
            }
            className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50 px-2.5 text-[12px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span className="hidden lg:inline">Luminos</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-600" />
                <span className="hidden lg:inline">Întunecat</span>
              </>
            )}
          </ToggleButton>

          {hasReport && (
            <Button
              onPress={onPrint}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 text-[12px] font-semibold text-slate-800 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300" />
              <span className="hidden sm:inline">Descarcă raport PDF</span>
              <span className="sm:hidden">PDF</span>
            </Button>
          )}
        </div>
      </div>

      {/* Bara de tab-uri React Aria (doar în modul dashboard) */}
      {showTabs && (
        <div className="border-t border-slate-200/70 bg-slate-50/70 dark:border-slate-800/80 dark:bg-[#0e1520]/80">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
            <TabList
              aria-label="Secțiunile raportului VERITAS"
              className="no-scrollbar flex items-center gap-1 overflow-x-auto py-1.5 sm:justify-center sm:gap-2"
            >
              {tabs.map((tab) => {
                const locked = Boolean(tab.requiresReport && !hasReport);
                return (
                  <Tab
                    key={tab.id}
                    id={tab.id}
                    className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition sm:px-3.5 ${
                      locked
                        ? 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
                        : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                    } selected:bg-white selected:text-slate-950 selected:shadow-xs selected:ring-1 selected:ring-slate-200/90 dark:selected:bg-slate-800 dark:selected:text-white dark:selected:ring-slate-700`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span>{tab.label}</span>
                      {locked && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600"
                          aria-hidden="true"
                        />
                      )}
                      {tab.id === 'rezumat' && isDemoView && (
                        <span className="rounded bg-amber-100 px-1 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                          Demo
                        </span>
                      )}
                    </span>
                  </Tab>
                );
              })}
            </TabList>
          </div>
        </div>
      )}
    </header>
  );
}
