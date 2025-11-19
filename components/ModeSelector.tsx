import React from 'react';
import { TimerMode } from '../types';
import { MODE_LABELS } from '../constants';

interface ModeSelectorProps {
  currentMode: TimerMode;
  onModeChange: (mode: TimerMode) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
  return (
    <div className="flex p-1.5 rounded-full mb-8 liquid-glass transition-all duration-500">
      {Object.values(TimerMode).map((mode) => (
        <button
          key={mode}
          onClick={() => onModeChange(mode)}
          className={`
            px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-500
            ${currentMode === mode 
              ? 'bg-white/80 dark:bg-white/10 text-stone-900 dark:text-white shadow-sm backdrop-blur-md' 
              : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-white/20'
            }
          `}
        >
          {MODE_LABELS[mode]}
        </button>
      ))}
    </div>
  );
};

export default ModeSelector;