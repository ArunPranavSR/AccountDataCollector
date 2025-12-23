
import React from 'react';
import { FormConfig } from '../types';

interface SidebarProps {
  currentView: string;
  setView: (view: any) => void;
  forms: FormConfig[];
  selectedFormId: string | null;
  setSelectedFormId: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, forms, selectedFormId, setSelectedFormId }) => {
  return (
    <aside className="w-72 glass border-r border-white/5 flex flex-col h-full z-50 animate-in slide-in-from-left duration-700">
      <div className="p-8 flex flex-col h-full">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-white font-black text-2xl">I</span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tight">InsightFlow</h1>
        </div>

        <nav className="space-y-2">
          <NavItem 
            active={currentView === 'entry'} 
            onClick={() => setView('entry')}
            label="User Portal" 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
          />
          <NavItem 
            active={currentView === 'data'} 
            onClick={() => setView('data')}
            label="Live Data Grid" 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 2v-6m0 10H6a2 2 0 01-2-2V6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2z" /></svg>}
          />
          <NavItem 
            active={currentView === 'dashboard'} 
            onClick={() => setView('dashboard')}
            label="AI Analytics" 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
          />
          <NavItem 
            active={currentView === 'builder'} 
            onClick={() => setView('builder')}
            label="Form Architect" 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>}
          />
        </nav>

        <div className="mt-12 flex-1 overflow-y-auto">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Active Streams</h3>
          <div className="space-y-1">
            {forms.map(form => (
              <button
                key={form.id}
                onClick={() => setSelectedFormId(form.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center gap-3 ${
                  selectedFormId === form.id 
                    ? 'bg-white/10 text-white font-bold border border-white/10' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${selectedFormId === form.id ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'}`}></div>
                <span className="truncate">{form.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-white/5">
          <div className="flex items-center gap-3 px-4 py-2 opacity-50">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Database Online</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem: React.FC<{ active: boolean; onClick: () => void; label: string; icon: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all ${
      active 
        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20' 
        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default Sidebar;
