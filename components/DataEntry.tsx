
import React, { useState } from 'react';
import { db } from '../services/database';

const DataEntry: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      setErrorMessage('Required fields are missing.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      await db.saveResponse({
        id: crypto.randomUUID(),
        formId: 'registration_v1',
        data: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim()
        },
        submittedAt: Date.now()
      });
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '' });
    } catch (err: any) {
      console.error(err);
      setStatus('error');
      setErrorMessage(err.message || 'Transmission failed. Check connection.');
    }
  };

  if (status === 'success') {
    return (
      <div className="p-12 md:p-20 text-center animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-500/10 rounded-[2rem] flex items-center justify-center mx-auto mb-10 relative">
          <div className="absolute inset-0 bg-indigo-500/20 rounded-[2rem] animate-ping"></div>
          <svg className="w-12 h-12 text-indigo-600 dark:text-indigo-400 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Success!</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium leading-relaxed">
          Your information has been securely stored in our cloud vault.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="px-12 py-4 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl font-bold hover:bg-slate-800 dark:hover:bg-indigo-500 hover:scale-105 active:scale-95 transition-all shadow-xl dark:shadow-indigo-900/20"
        >
          Finish
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-8 md:p-14 space-y-10 w-full">
      <div className="space-y-6">
        <div className="space-y-2 group">
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">Full Name</label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="e.g. Sarah Parker"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full bg-slate-50/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 px-6 py-5 rounded-3xl text-slate-900 dark:text-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 dark:focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-700 font-semibold"
            />
          </div>
        </div>

        <div className="space-y-2 group">
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">Email Address</label>
          <div className="relative">
            <input 
              type="email" 
              placeholder="sarah@example.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full bg-slate-50/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 px-6 py-5 rounded-3xl text-slate-900 dark:text-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 dark:focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-700 font-semibold"
            />
          </div>
        </div>

        <div className="space-y-2 group">
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">Phone Number</label>
          <div className="relative">
            <input 
              type="tel" 
              placeholder="+1 555-0123"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              className="w-full bg-slate-50/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 px-6 py-5 rounded-3xl text-slate-900 dark:text-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 dark:focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-700 font-semibold"
            />
          </div>
        </div>
      </div>

      {status === 'error' && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-2xl flex items-center gap-3 animate-in shake duration-500">
          <div className="w-8 h-8 bg-rose-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
          </div>
          <p className="text-rose-700 dark:text-rose-400 text-xs font-bold">{errorMessage}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full h-20 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 dark:disabled:bg-slate-800 text-white font-black text-xl rounded-[2rem] shadow-[0_20px_40px_-12px_rgba(79,70,229,0.3)] dark:shadow-none transition-all flex items-center justify-center gap-4 active:scale-95 disabled:scale-100 group"
      >
        {status === 'submitting' ? (
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></span>
            <span className="text-white/80">Securing Data...</span>
          </div>
        ) : (
          <>
            <span>Create Account</span>
            <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </>
        )}
      </button>
    </form>
  );
};

export default DataEntry;
