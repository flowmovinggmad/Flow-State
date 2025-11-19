import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { TimerState } from '../types';

interface ControlsProps {
  timerState: TimerState;
  onToggle: () => void;
  onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({ timerState, onToggle, onReset }) => {
  return (
    <div className="flex items-center gap-8 mt-4">
      <button
        onClick={onReset}
        className="p-6 rounded-full liquid-glass-button text-stone-600 dark:text-stone-200 group"
        aria-label="Reset Timer"
      >
        <RotateCcw size={24} strokeWidth={2} className="group-hover:-rotate-90 transition-transform duration-500" />
      </button>

      <button
        onClick={onToggle}
        className="p-8 rounded-full liquid-glass-button text-stone-800 dark:text-white"
        aria-label={timerState === TimerState.RUNNING ? "Pause Timer" : "Start Timer"}
      >
        {timerState === TimerState.RUNNING ? (
          <Pause size={40} strokeWidth={1.5} fill="currentColor" className="opacity-90" />
        ) : (
          <Play size={40} strokeWidth={1.5} fill="currentColor" className="ml-1.5 opacity-90" />
        )}
      </button>
    </div>
  );
};

export default Controls;