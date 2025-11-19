
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Moon, Sun, Settings, BarChart2 } from 'lucide-react';
import { TimerMode, TimerState, TimerConfig, Session } from './types';
import { DEFAULT_TIMES } from './constants';
import TimerDisplay from './components/TimerDisplay';
import Controls from './components/Controls';
import ModeSelector from './components/ModeSelector';
import SettingsPanel from './components/SettingsPanel';
import StatsPanel from './components/StatsPanel';

const App: React.FC = () => {
  // Theme State - Default to dark mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [bgUrl, setBgUrl] = useState<string>('');
  const [bgBlur, setBgBlur] = useState<number>(10);
  const [bgBrightness, setBgBrightness] = useState<number>(100);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isStatsOpen, setIsStatsOpen] = useState<boolean>(false);
  
  // Timer Configuration
  const [timerConfig, setTimerConfig] = useState<TimerConfig>(DEFAULT_TIMES);

  // Timer State
  const [mode, setMode] = useState<TimerMode>(TimerMode.WORK);
  const [timeLeft, setTimeLeft] = useState<number>(DEFAULT_TIMES[TimerMode.WORK]);
  const [timerState, setTimerState] = useState<TimerState>(TimerState.IDLE);
  
  // History State (Persisted)
  const [history, setHistory] = useState<Session[]>(() => {
    try {
      const saved = localStorage.getItem('pomodoro-history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('pomodoro-history', JSON.stringify(history));
  }, [history]);
  
  // Refs
  const timerRef = useRef<number | null>(null);

  // Handle Theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Timer Completion Logic
  const handleTimerComplete = useCallback(() => {
    setTimerState(TimerState.IDLE);
    
    // Only record WORK sessions
    if (mode === TimerMode.WORK) {
      const newSession: Session = {
        date: new Date().toISOString(),
        mode: TimerMode.WORK,
        duration: timerConfig[TimerMode.WORK]
      };
      setHistory(prev => [...prev, newSession]);
    }
    
    // Reset time for next run
    setTimeLeft(timerConfig[mode]);
  }, [mode, timerConfig]);

  // Timer Logic
  const tick = useCallback(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        handleTimerComplete();
        return 0;
      }
      return prev - 1;
    });
  }, [handleTimerComplete]);

  useEffect(() => {
    if (timerState === TimerState.RUNNING) {
      timerRef.current = window.setInterval(tick, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerState, tick]);

  // Handlers
  const handleModeChange = (newMode: TimerMode) => {
    setMode(newMode);
    setTimerState(TimerState.IDLE);
    setTimeLeft(timerConfig[newMode]);
  };

  const toggleTimer = () => {
    setTimerState((prev) => (prev === TimerState.RUNNING ? TimerState.PAUSED : TimerState.RUNNING));
  };

  const resetTimer = () => {
    setTimerState(TimerState.IDLE);
    setTimeLeft(timerConfig[mode]);
  };

  const handleConfigUpdate = (newConfig: TimerConfig) => {
    setTimerConfig(newConfig);
    // If we are currently in the mode being updated and the timer is not running, update the display immediately
    if (timerState === TimerState.IDLE) {
      setTimeLeft(newConfig[mode]);
    }
  };

  // Styles for background image layer
  const backgroundImageStyle = bgUrl ? {
    backgroundImage: `url(${bgUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: `brightness(${bgBrightness}%)`,
  } : {};

  return (
    <div 
      className={`min-h-screen w-full transition-all duration-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 relative overflow-hidden`}
    >
      {/* Background Image Layer - separate from content */}
      {bgUrl && (
        <div 
          className="absolute inset-0 z-0"
          style={backgroundImageStyle}
        />
      )}
      {/* Default Background Ambient Gradients (only visible if no custom bg) */}
      {!bgUrl && (
        <>
          <div className="absolute top-[10%] left-[15%] w-[30rem] h-[30rem] bg-rose-300/30 dark:bg-rose-900/20 rounded-full blur-[100px] animate-pulse duration-[10000ms] pointer-events-none"></div>
          <div className="absolute bottom-[10%] right-[15%] w-[35rem] h-[35rem] bg-indigo-300/30 dark:bg-indigo-900/20 rounded-full blur-[120px] animate-pulse duration-[15000ms] pointer-events-none"></div>
          <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[40rem] h-[40rem] bg-teal-200/20 dark:bg-teal-900/10 rounded-full blur-[100px] pointer-events-none"></div>
        </>
      )}

      {/* Main Overlay - subtle tint to ensure text readability over images */}
      <div 
        className={`min-h-screen w-full flex flex-col items-center justify-center relative z-10 transition-all duration-700 ${bgUrl ? 'bg-white/10 dark:bg-black/20' : ''}`}
        style={bgUrl ? { 
          backdropFilter: `blur(${bgBlur * 0.3}px)`,
          WebkitBackdropFilter: `blur(${bgBlur * 0.3}px)`
        } : {}}
      >
        
        {/* Header / Theme Toggle */}
        <div className="absolute top-8 right-8 z-20">
          <button
            onClick={toggleTheme}
            className="p-4 rounded-full liquid-glass-button text-stone-600 dark:text-stone-200"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={20} strokeWidth={2} /> : <Moon size={20} strokeWidth={2} />}
          </button>
        </div>

        {/* Settings Toggle - Bottom Left */}
        <div className="absolute bottom-8 left-8 z-20">
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-4 rounded-full liquid-glass-button text-stone-600 dark:text-stone-200"
            aria-label="Open Settings"
          >
            <Settings size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Stats Toggle - Bottom Right */}
        <div className="absolute bottom-8 right-8 z-20">
          <button
            onClick={() => setIsStatsOpen(true)}
            className="p-4 rounded-full liquid-glass-button text-stone-600 dark:text-stone-200"
            aria-label="Open Stats"
          >
            <BarChart2 size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center w-full max-w-3xl px-4">
          <h1 className={`font-sans font-light text-lg tracking-[0.4em] uppercase mb-8 transition-colors duration-300 ${bgUrl ? 'text-stone-900 dark:text-white drop-shadow-md' : 'text-stone-500 dark:text-stone-400'}`}>
              Flow State
          </h1>

          <ModeSelector currentMode={mode} onModeChange={handleModeChange} />

          <TimerDisplay 
            timeLeft={timeLeft} 
            mode={mode} 
            hasCustomBackground={!!bgUrl}
          />

          <Controls 
            timerState={timerState} 
            onToggle={toggleTimer} 
            onReset={resetTimer} 
          />
        </div>
      </div>

      <SettingsPanel 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={timerConfig}
        onUpdateConfig={handleConfigUpdate}
        bgUrl={bgUrl}
        onUpdateBgUrl={setBgUrl}
        bgBlur={bgBlur}
        onUpdateBgBlur={setBgBlur}
        bgBrightness={bgBrightness}
        onUpdateBgBrightness={setBgBrightness}
      />

      <StatsPanel 
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        history={history}
      />
    </div>
  );
};

export default App;
