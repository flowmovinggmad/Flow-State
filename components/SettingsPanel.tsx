import React from 'react';
import { X, Upload } from 'lucide-react';
import { TimerConfig, TimerMode } from '../types';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  config: TimerConfig;
  onUpdateConfig: (newConfig: TimerConfig) => void;
  bgUrl: string;
  onUpdateBgUrl: (url: string) => void;
  bgBlur: number;
  onUpdateBgBlur: (blur: number) => void;
  bgBrightness: number;
  onUpdateBgBrightness: (brightness: number) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
  bgUrl,
  onUpdateBgUrl,
  bgBlur,
  onUpdateBgBlur,
  bgBrightness,
  onUpdateBgBrightness
}) => {
  if (!isOpen) return null;

  const handleChange = (mode: TimerMode, minutes: number) => {
    onUpdateConfig({
      ...config,
      [mode]: minutes * 60
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onUpdateBgUrl(url);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-stone-200/30 dark:bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="liquid-glass p-8 rounded-[2.5rem] w-full max-w-md relative mx-4 shadow-2xl animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-stone-500 dark:text-stone-300"
          aria-label="Close Settings"
        >
          <X size={24} />
        </button>
        
        <h2 className="text-2xl font-sans font-medium mb-8 text-stone-800 dark:text-stone-100 tracking-wide">Settings</h2>
        
        <div className="space-y-8">
          {/* Timer Settings */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-stone-500 font-semibold">Timer Duration (Minutes)</h3>
            <div className="space-y-3">
              {(Object.keys(config) as TimerMode[]).map((mode) => (
                <div key={mode} className="flex items-center justify-between group p-2 rounded-xl hover:bg-white/5 transition-colors">
                  <label className="text-sm text-stone-600 dark:text-stone-300 font-medium capitalize">
                    {mode.replace('_', ' ').toLowerCase()}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={Math.floor(config[mode] / 60)}
                    onChange={(e) => handleChange(mode, Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 p-2 text-right rounded-lg bg-white/50 dark:bg-black/20 border border-white/20 text-stone-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-rose-500/30 transition-all backdrop-blur-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Background Settings */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-stone-500 font-semibold">Aesthetics</h3>
            <div className="space-y-4">
             <div className="space-y-2">
                <label className="text-sm text-stone-600 dark:text-stone-300 block font-medium">Background Image</label>
                
                <input 
                    type="text" 
                    placeholder="Paste image link..."
                    value={bgUrl.startsWith('blob:') ? '' : bgUrl}
                    onChange={(e) => onUpdateBgUrl(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white/50 dark:bg-black/20 border border-white/20 text-stone-800 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition-all placeholder:text-stone-400/70 backdrop-blur-sm"
                />

                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-stone-300/50 dark:border-stone-700/50"></div>
                  <span className="flex-shrink-0 mx-2 text-[10px] text-stone-400 uppercase tracking-widest">Or</span>
                  <div className="flex-grow border-t border-stone-300/50 dark:border-stone-700/50"></div>
                </div>

                <label className="flex items-center justify-center w-full p-3 rounded-xl border border-dashed border-stone-300 dark:border-stone-700 hover:border-rose-500/50 dark:hover:border-rose-500/50 hover:bg-rose-50/50 dark:hover:bg-rose-900/10 cursor-pointer transition-all group bg-white/20 dark:bg-black/10">
                    <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileUpload}
                        className="hidden" 
                    />
                    <Upload size={16} className="mr-2 text-stone-500 group-hover:text-rose-500 transition-colors" />
                    <span className="text-sm text-stone-500 group-hover:text-stone-800 dark:group-hover:text-stone-200 transition-colors">
                      {bgUrl.startsWith('blob:') ? 'Change Local Image' : 'Upload from device'}
                    </span>
                </label>
             </div>
             
             {bgUrl && (
               <div className="space-y-4 pt-2 border-t border-white/10 animate-in slide-in-from-top-2 duration-300">
                 <div className="space-y-3">
                   <div className="flex justify-between items-center">
                     <label className="text-sm text-stone-600 dark:text-stone-300 font-medium">Background Blur</label>
                     <span className="text-xs font-mono text-stone-400">{bgBlur}%</span>
                   </div>
                   <input 
                     type="range" 
                     min="0" 
                     max="100" 
                     value={bgBlur}
                     onChange={(e) => onUpdateBgBlur(Number(e.target.value))}
                     className="w-full h-1.5 bg-stone-200 dark:bg-stone-700 rounded-full appearance-none cursor-pointer accent-rose-500 hover:accent-rose-400 transition-all"
                   />
                 </div>
                 <div className="space-y-3">
                   <div className="flex justify-between items-center">
                     <label className="text-sm text-stone-600 dark:text-stone-300 font-medium">Background Brightness</label>
                     <span className="text-xs font-mono text-stone-400">{bgBrightness}%</span>
                   </div>
                   <input 
                     type="range" 
                     min="1" 
                     max="100" 
                     value={bgBrightness}
                     onChange={(e) => onUpdateBgBrightness(Number(e.target.value))}
                     className="w-full h-1.5 bg-stone-200 dark:bg-stone-700 rounded-full appearance-none cursor-pointer accent-rose-500 hover:accent-rose-400 transition-all"
                   />
                 </div>
               </div>
             )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;