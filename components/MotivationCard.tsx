import React from 'react';
import { Sparkles } from 'lucide-react';

interface MotivationCardProps {
  quote: string;
  isLoading: boolean;
  onRefresh: () => void;
}

const MotivationCard: React.FC<MotivationCardProps> = ({ quote, isLoading, onRefresh }) => {
  return (
    <div className="mt-12 max-w-md w-full text-center px-6 mx-auto">
      <div className="min-h-[80px] flex flex-col items-center justify-center">
        {isLoading ? (
          <div className="animate-pulse flex space-x-2 items-center text-stone-400">
            <div className="h-2 w-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="h-2 w-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="h-2 w-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        ) : (
          <p className="text-lg font-light text-stone-600 dark:text-stone-300 leading-relaxed transition-opacity duration-500">
            {quote}
          </p>
        )}
      </div>
      
      <button 
        onClick={onRefresh}
        disabled={isLoading}
        className="mt-4 mx-auto text-xs uppercase tracking-widest text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 flex items-center justify-center gap-2 transition-colors duration-300 disabled:opacity-50"
      >
        <Sparkles size={12} />
        <span>Refresh Mindset</span>
      </button>
    </div>
  );
};

export default MotivationCard;