import React from 'react';
import { TimerMode } from '../types';
import { MODE_COLORS } from '../constants';

interface TimerDisplayProps {
  timeLeft: number;
  mode: TimerMode;
  hasCustomBackground: boolean;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, mode, hasCustomBackground }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const textColorClass = hasCustomBackground
    ? 'text-stone-800 dark:text-white drop-shadow-sm'
    : MODE_COLORS[mode];

  return (
    <div className="flex items-center justify-center my-8 select-none relative z-10">
      <div className="liquid-glass px-6 sm:px-10 py-2 sm:py-4 rounded-[2rem] sm:rounded-[3rem] transition-all duration-500 flex items-center justify-center">
        <span className={`text-[4rem] sm:text-[7.5rem] font-mono font-bold tracking-tighter leading-none transition-colors duration-500 ${textColorClass}`}>
          {formattedTime}
        </span>
      </div>
    </div>
  );
};

export default TimerDisplay;