
import React, { useState, useEffect } from 'react';
import DataEntry from './components/DataEntry';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
             (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-700 ${isDark ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/20 dark:bg-indigo-600/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-purple-500/10 dark:bg-purple-600/5 blur-[100px] rounded-full animate-pulse [animation-delay:2s]"></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[30%] h-[30%] bg-blue-500/10 dark:bg-blue-600/5 blur-[100px] rounded-full animate-pulse [animation-delay:4s]"></div>
      </div>

      <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-xl relative">
          
          {/* Theme Toggle Button - High Definition */}
          <div className="absolute -top-16 right-0 md:-top-6 md:-right-16">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-amber-400 hover:scale-110 active:scale-95 transition-all duration-300 group"
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 0A9 9 0 115.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>

          <header className="text-center mb-10 space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
            <div className="inline-flex items-center justify-center px-4 py-1.5 bg-white/80 dark:bg-slate-900/50 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-800 shadow-sm mb-4">
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Connect with Us</span>
            </div>
            <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
              Welcome Back
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xs mx-auto text-lg leading-relaxed">
              Register your account to access our cloud-powered analytics.
            </p>
          </header>

          <main className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-none border border-white dark:border-slate-800/60 overflow-hidden flex flex-col transition-all duration-500 animate-in zoom-in-95 duration-700">
            <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500"></div>
            <DataEntry />
          </main>

          <footer className="mt-12 flex flex-col items-center gap-4 animate-in fade-in duration-1000 delay-500">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-slate-200 dark:bg-slate-800"></div>
              <p className="text-slate-400 dark:text-slate-600 text-[10px] font-black uppercase tracking-[0.4em]">
                Secure Encryption
              </p>
              <div className="w-8 h-px bg-slate-200 dark:bg-slate-800"></div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default App;
