import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEMO_ANSWERS } from '../data/archetypes';
import { getQuestionsForMode } from '../data/questions';
import { computeReport } from '../engine/scoring';
import { decodeSharePayload } from '../engine/shareCodec';
import type {
  AppTab,
  ReportResult,
  StoredState,
  TestMode,
  ThemeMode,
} from '../types/personality';

const STORAGE_KEY = 'veritas_state_v1';

export type ScreenMode = 'landing' | 'dashboard';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      if (parsed.theme === 'dark' || parsed.theme === 'light') {
        return parsed.theme;
      }
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

function loadStoredState(): StoredState {
  const defaults: StoredState = {
    answers: {},
    mode: 'complet',
    theme: getInitialTheme(),
    completedSteps: [],
    reflections: {},
    isDemo: false,
  };

  if (typeof window === 'undefined') return defaults;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<StoredState>;

    const answers: Record<string, number> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        if (typeof v === 'number' && v >= 1 && v <= 5) {
          answers[k] = v;
        }
      }
    }

    const mode: TestMode =
      parsed.mode === 'rapid' || parsed.mode === 'complet'
        ? parsed.mode
        : 'complet';

    const theme: ThemeMode =
      parsed.theme === 'dark' || parsed.theme === 'light'
        ? parsed.theme
        : defaults.theme;

    const completedSteps = Array.isArray(parsed.completedSteps)
      ? parsed.completedSteps.filter((x): x is string => typeof x === 'string')
      : [];

    const reflections: Record<string, string> = {};
    if (parsed.reflections && typeof parsed.reflections === 'object') {
      for (const [k, v] of Object.entries(parsed.reflections)) {
        if (typeof v === 'string') reflections[k] = v;
      }
    }

    return {
      answers,
      mode,
      theme,
      completedSteps,
      reflections,
      isDemo: Boolean(parsed.isDemo),
    };
  } catch {
    return defaults;
  }
}

export function useVeritasState() {
  const initialShared = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return decodeSharePayload(window.location.hash);
  }, []);

  const [state, setState] = useState<StoredState>(loadStoredState);
  const [sharedPayload, setSharedPayload] = useState(initialShared);
  const [screen, setScreen] = useState<ScreenMode>(() =>
    initialShared ? 'dashboard' : 'landing',
  );
  const [activeTab, setActiveTab] = useState<AppTab>(() =>
    initialShared ? 'rezumat' : 'rezumat',
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  // Sincronizează clasa .dark pe documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persistă în localStorage (nu suprascrie profilul utilizatorului cu datele partajate)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignoră erorile de stocare privată/cotă
    }
  }, [state]);

  // Ascultă schimbările de hash (ex. navigare înapoi/înainte sau lipire link partajat)
  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeSharePayload(window.location.hash);
      setSharedPayload(decoded);
      if (decoded) {
        setScreen('dashboard');
        setActiveTab('rezumat');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeMode: TestMode = sharedPayload
    ? sharedPayload.mode
    : state.isDemo
      ? 'complet'
      : state.mode;
  const activeAnswers: Record<string, number> = sharedPayload
    ? sharedPayload.answers
    : state.isDemo
      ? DEMO_ANSWERS
      : state.answers;

  const modeQuestions = useMemo(
    () => getQuestionsForMode(activeMode),
    [activeMode],
  );

  const userModeQuestions = useMemo(
    () => getQuestionsForMode(state.mode),
    [state.mode],
  );

  const answeredInUserMode = useMemo(
    () =>
      userModeQuestions.filter(
        (q) => typeof state.answers[q.id] === 'number',
      ).length,
    [userModeQuestions, state.answers],
  );

  const isUserComplete = answeredInUserMode >= userModeQuestions.length;

  const hasReport =
    Boolean(sharedPayload) ||
    state.isDemo ||
    answeredInUserMode >= userModeQuestions.length;

  const report: ReportResult | null = useMemo(() => {
    if (!hasReport) return null;
    return computeReport(activeAnswers, activeMode);
  }, [hasReport, activeAnswers, activeMode]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setMode = useCallback((mode: TestMode) => {
    setState((prev) => ({ ...prev, mode }));
    setCurrentQuestionIndex((idx) => {
      const targetLen = getQuestionsForMode(mode).length;
      return Math.min(idx, Math.max(0, targetLen - 1));
    });
  }, []);

  const clearSharedHash = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#profil=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setSharedPayload(null);
  }, []);

  const startTest = useCallback(
    (mode?: TestMode) => {
      clearSharedHash();
      const targetMode = mode ?? state.mode;
      const questions = getQuestionsForMode(targetMode);

      setState((prev) => {
        const firstUnanswered = questions.findIndex(
          (q) => typeof prev.answers[q.id] !== 'number',
        );
        setCurrentQuestionIndex(firstUnanswered >= 0 ? firstUnanswered : 0);
        return {
          ...prev,
          mode: targetMode,
          isDemo: false,
        };
      });
      setScreen('dashboard');
      setActiveTab('test');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [clearSharedHash, state.mode],
  );

  const openDemo = useCallback(() => {
    clearSharedHash();
    setState((prev) => ({
      ...prev,
      isDemo: true,
    }));
    setScreen('dashboard');
    setActiveTab('rezumat');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [clearSharedHash]);

  const setAnswer = useCallback((questionId: string, value: number) => {
    setState((prev) => ({
      ...prev,
      isDemo: false,
      answers: {
        ...prev.answers,
        [questionId]: value,
      },
    }));
  }, []);

  const resetTest = useCallback(() => {
    clearSharedHash();
    setState((prev) => ({
      ...prev,
      answers: {},
      isDemo: false,
      completedSteps: [],
    }));
    setCurrentQuestionIndex(0);
    setScreen('dashboard');
    setActiveTab('test');
  }, [clearSharedHash]);

  const toggleStep = useCallback((stepId: string) => {
    setState((prev) => {
      const exists = prev.completedSteps.includes(stepId);
      return {
        ...prev,
        completedSteps: exists
          ? prev.completedSteps.filter((id) => id !== stepId)
          : [...prev.completedSteps, stepId],
      };
    });
  }, []);

  const setReflection = useCallback((promptId: string, value: string) => {
    setState((prev) => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [promptId]: value,
      },
    }));
  }, []);

  const goHome = useCallback(() => {
    setScreen('landing');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openReport = useCallback(() => {
    if (hasReport) {
      setScreen('dashboard');
      setActiveTab('rezumat');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hasReport]);

  return {
    state,
    screen,
    setScreen,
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
    isSharedView: Boolean(sharedPayload),
    isDemoView: !sharedPayload && state.isDemo,
    report,
    setTheme,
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
  };
}
