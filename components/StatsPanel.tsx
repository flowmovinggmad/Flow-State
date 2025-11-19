import React, { useMemo } from 'react';
import { X, TrendingUp, Calendar, Clock } from 'lucide-react';
import { Session, TimerMode } from '../types';

interface StatsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  history: Session[];
}

const StatsPanel: React.FC<StatsPanelProps> = ({ isOpen, onClose, history }) => {
  if (!isOpen) return null;

  // Calculate Stats
  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const workSessions = history.filter(s => s.mode === TimerMode.WORK);
    
    // Today's stats
    const todaySessions = workSessions.filter(s => new Date(s.date) >= today);
    const todayMinutes = Math.floor(todaySessions.reduce((acc, curr) => acc + curr.duration, 0) / 60);
    
    // Last 7 days data for graph
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      d.setHours(0, 0, 0, 0);
      return d;
    });

    const dailyData = last7Days.map(day => {
      const nextDay = new Date(day);
      nextDay.setDate(day.getDate() + 1);
      
      const dayMinutes = workSessions
        .filter(s => {
          const sDate = new Date(s.date);
          return sDate >= day && sDate < nextDay;
        })
        .reduce((acc, curr) => acc + curr.duration, 0) / 60;

      return {
        dayName: day.toLocaleDateString('en-US', { weekday: 'narrow' }),
        minutes: Math.floor(dayMinutes)
      };
    });

    const maxMinutes = Math.max(...dailyData.map(d => d.minutes), 1); // Avoid divide by zero

    return {
      todayCount: todaySessions.length,
      todayMinutes,
      dailyData,
      maxMinutes
    };
  }, [history]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-stone-200/30 dark:bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="liquid-glass p-8 rounded-[2.5rem] w-full max-w-md relative mx-4 shadow-2xl animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-stone-500 dark:text-stone-300"
          aria-label="Close Stats"
        >
          <X size={24} />
        </button>
        
        <div className="flex items-center gap-3 mb-8">
          <TrendingUp className="text-rose-500" size={24} />
          <h2 className="text-2xl font-sans font-medium text-stone-800 dark:text-stone-100 tracking-wide">Progress</h2>
        </div>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 flex flex-col">
            <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 mb-2">
              <Clock size={14} />
              <span className="text-xs font-bold tracking-wider uppercase">Today</span>
            </div>
            <span className="text-3xl font-mono font-bold text-stone-800 dark:text-white">
              {stats.todayMinutes}
              <span className="text-sm font-sans font-normal text-stone-500 ml-1">min</span>
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 flex flex-col">
             <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 mb-2">
              <Calendar size={14} />
              <span className="text-xs font-bold tracking-wider uppercase">Sessions</span>
            </div>
            <span className="text-3xl font-mono font-bold text-stone-800 dark:text-white">
              {stats.todayCount}
            </span>
          </div>
        </div>

        {/* Chart */}
        <div className="space-y-4">
           <h3 className="text-xs uppercase tracking-[0.2em] text-stone-500 font-semibold">Last 7 Days</h3>
           <div className="h-40 flex items-end justify-between gap-2 pt-4 px-2">
             {stats.dailyData.map((day, i) => (
               <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                 <div className="relative w-full flex items-end justify-center h-32">
                   <div 
                    className="w-full max-w-[1.5rem] bg-stone-300/50 dark:bg-stone-700/50 rounded-t-md overflow-hidden relative transition-all duration-500 group-hover:bg-stone-300 dark:group-hover:bg-stone-600"
                    style={{ height: '100%' }}
                   >
                     {/* Fill Bar */}
                     <div 
                        className="absolute bottom-0 left-0 right-0 bg-rose-500/80 dark:bg-rose-500 transition-all duration-700 ease-out rounded-t-md"
                        style={{ height: `${(day.minutes / stats.maxMinutes) * 100}%` }}
                     />
                   </div>
                   
                   {/* Tooltip */}
                   <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-800 text-white text-[10px] px-2 py-1 rounded pointer-events-none whitespace-nowrap">
                     {day.minutes} mins
                   </div>
                 </div>
                 <span className="text-xs font-medium text-stone-500 dark:text-stone-400">{day.dayName}</span>
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default StatsPanel;