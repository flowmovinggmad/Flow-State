import { TimerConfig, TimerMode } from './types';

export const DEFAULT_TIMES: TimerConfig = {
  [TimerMode.WORK]: 25 * 60,
  [TimerMode.SHORT_BREAK]: 5 * 60,
  [TimerMode.LONG_BREAK]: 15 * 60,
};

export const MODE_COLORS = {
  [TimerMode.WORK]: 'text-rose-500 dark:text-rose-400 stroke-rose-500 dark:stroke-rose-400',
  [TimerMode.SHORT_BREAK]: 'text-teal-500 dark:text-teal-400 stroke-teal-500 dark:stroke-teal-400',
  [TimerMode.LONG_BREAK]: 'text-indigo-500 dark:text-indigo-400 stroke-indigo-500 dark:stroke-indigo-400',
};

export const MODE_LABELS = {
  [TimerMode.WORK]: 'Focus',
  [TimerMode.SHORT_BREAK]: 'Short Break',
  [TimerMode.LONG_BREAK]: 'Long Break',
};
