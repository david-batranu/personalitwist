import { useState } from 'react';
import { TabPanel, Tabs } from 'react-aria-components';
import { DeepDiveView } from './components/DeepDiveView';
import { Header } from './components/Header';
import { IntegrationPlanView } from './components/IntegrationPlanView';
import { LandingView } from './components/LandingView';
import { LockedTabPrompt } from './components/LockedTabPrompt';
import { PrintReport } from './components/PrintReport';
import { ShareModal } from './components/ShareModal';
import { SummaryView } from './components/SummaryView';
import { TestView } from './components/TestView';
import { useVeritasState } from './hooks/useVeritasState';
import type { AppTab } from './types/personality';

const VALID_TABS: AppTab[] = [
  'rezumat',
  'test',
  'lumini',
  'umbre',
  'moderat',
  'integrare',
];

export function App() {
  const {
    state,
    screen,
    activeTab,
    setActiveTab,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    activeMode,
    activeAnswers,
    modeQuestions,
    userModeQuestions,
    answeredInUserMode,
    isUserComplete,
    hasReport,
    isSharedView,
    isDemoView,
    report,
    toggleTheme,
    setMode,
    startTest,
    openDemo,
    setAnswer,
    resetTest,
    toggleStep,
    setReflection,
    goHome,
    openReport,
  } = useVeritasState();

  const [shareOpen, setShareOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleTabSelection = (key: string | number) => {
    const str = String(key) as AppTab;
    if (VALID_TABS.includes(str)) {
      setActiveTab(str);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const navigateTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const lockedContent = (
    <LockedTabPrompt
      answeredCount={answeredInUserMode}
      totalQuestions={userModeQuestions.length}
      onResumeTest={() => setActiveTab('test')}
      onOpenDemo={openDemo}
    />
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 print:min-h-0 print:bg-white! transition-colors duration-200 dark:bg-[#0b1019] dark:text-slate-100">
      {screen === 'landing' ? (
        <>
          <div className="print-hidden">
            <Header
              theme={state.theme}
              onToggleTheme={toggleTheme}
              showTabs={false}
              answeredCount={answeredInUserMode}
              totalQuestions={userModeQuestions.length}
              hasReport={hasReport}
              onGoHome={goHome}
              onPrint={handlePrint}
              isDemoView={isDemoView}
              isSharedView={isSharedView}
            />
            <LandingView
              mode={state.mode}
              onModeChange={setMode}
              answeredCount={answeredInUserMode}
              totalQuestions={userModeQuestions.length}
              isUserComplete={isUserComplete}
              hasDemo={state.isDemo}
              onStart={() => startTest(state.mode)}
              onOpenReport={openReport}
              onOpenDemo={openDemo}
            />
          </div>
        </>
      ) : (
        <Tabs
          selectedKey={activeTab}
          onSelectionChange={handleTabSelection}
          className="print-hidden flex min-h-screen flex-col"
        >
          <Header
            theme={state.theme}
            onToggleTheme={toggleTheme}
            showTabs
            answeredCount={
              isSharedView ? modeQuestions.length : answeredInUserMode
            }
            totalQuestions={isSharedView ? modeQuestions.length : userModeQuestions.length}
            hasReport={hasReport}
            onGoHome={goHome}
            onPrint={handlePrint}
            isDemoView={isDemoView}
            isSharedView={isSharedView}
          />

          <main className="mx-auto w-full max-w-[1220px] flex-1 px-4 pb-14 pt-6 sm:px-6">
            <TabPanel id="rezumat" className="outline-none">
              {report ? (
                <SummaryView
                  report={report}
                  isDemoView={isDemoView}
                  isSharedView={isSharedView}
                  onStartOwnTest={() => startTest(state.mode)}
                  onExtendTest={() => startTest('complet')}
                  onNavigateTab={navigateTab}
                  onPrint={handlePrint}
                  onOpenShare={() => setShareOpen(true)}
                />
              ) : (
                lockedContent
              )}
            </TabPanel>

            <TabPanel id="test" className="outline-none">
              <TestView
                mode={state.mode}
                onModeChange={setMode}
                questions={userModeQuestions}
                answers={state.answers}
                currentIndex={currentQuestionIndex}
                onIndexChange={setCurrentQuestionIndex}
                onAnswer={setAnswer}
                onReset={resetTest}
                onFinish={() => {
                  setActiveTab('rezumat');
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
              />
            </TabPanel>

            <TabPanel id="lumini" className="outline-none">
              {report ? (
                <DeepDiveView
                  perspective="light"
                  report={report}
                  onNavigateTab={navigateTab}
                />
              ) : (
                lockedContent
              )}
            </TabPanel>

            <TabPanel id="umbre" className="outline-none">
              {report ? (
                <DeepDiveView
                  perspective="shadow"
                  report={report}
                  onNavigateTab={navigateTab}
                />
              ) : (
                lockedContent
              )}
            </TabPanel>

            <TabPanel id="moderat" className="outline-none">
              {report ? (
                <DeepDiveView
                  perspective="moderate"
                  report={report}
                  onNavigateTab={navigateTab}
                />
              ) : (
                lockedContent
              )}
            </TabPanel>

            <TabPanel id="integrare" className="outline-none">
              {report ? (
                <IntegrationPlanView
                  report={report}
                  completedSteps={state.completedSteps}
                  onToggleStep={toggleStep}
                  reflections={state.reflections}
                  onChangeReflection={setReflection}
                  onPrint={handlePrint}
                />
              ) : (
                lockedContent
              )}
            </TabPanel>
          </main>

          <footer className="border-t border-slate-200/70 py-5 text-center text-[11.5px] text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
            Testul e făcut ca să te pună pe gânduri, nu ca să-ți dea un
            diagnostic. Răspunsurile rămân în browserul tău.
          </footer>
        </Tabs>
      )}

      {/* Modal partajare */}
      {report && (
        <ShareModal
          isOpen={shareOpen}
          onOpenChange={setShareOpen}
          report={report}
          answers={activeAnswers}
          mode={activeMode}
        />
      )}

      {/* Varianta printabilă A4 (ascunsă pe ecran) */}
      {report && (
        <PrintReport
          report={report}
          completedSteps={state.completedSteps}
          reflections={state.reflections}
        />
      )}
    </div>
  );
}

export default App;
