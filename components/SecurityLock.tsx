
import React, { useState, useEffect } from 'react';
import { db } from '../services/database';

interface SecurityLockProps {
  onUnlock: () => void;
  onCancel?: () => void;
}

const SecurityLock: React.FC<SecurityLockProps> = ({ onUnlock, onCancel }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      const hasKey = await db.hasMasterKey();
      setIsFirstTime(!hasKey);
      setChecking(false);
    };
    checkStatus();
  }, []);

  const handleAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    if (isFirstTime) {
      if (key.length < 4) {
        setError('Key must be at least 4 characters');
        setChecking(false);
        return;
      }
      try {
        await db.setMasterKey(key);
        onUnlock();
      } catch (err) {
        setError('Failed to set key');
      }
    } else {
      const isValid = await db.checkMasterKey(key);
      if (isValid) {
        onUnlock();
      } else {
        setError('Incorrect Master Key');
        setKey('');
      }
    }
    setChecking(false);
  };

  if (checking && !key) {
    return (
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 text-left">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8 text-center animate-in zoom-in duration-300">
        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          {isFirstTime ? 'Set Admin Key' : 'Cloud Authorization'}
        </h2>
        <p className="text-slate-500 mb-8 text-sm px-4">
          This key is stored in the cloud. {isFirstTime ? 'Create a master key to secure your database.' : 'Enter your master key to access cloud data.'}
        </p>

        <form onSubmit={handleAction} className="space-y-4">
          <input 
            type="password"
            value={key}
            onChange={(e) => {setKey(e.target.value); setError('');}}
            placeholder="••••••••"
            autoFocus
            className={`w-full px-6 py-4 rounded-2xl border ${error ? 'border-rose-500 bg-rose-50' : 'border-slate-200 focus:border-indigo-500'} outline-none text-center text-2xl tracking-widest font-mono transition-all`}
          />
          {error && <p className="text-rose-500 text-sm font-medium animate-pulse">{error}</p>}
          
          <button 
            type="submit"
            disabled={checking}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold py-4 rounded-2xl shadow-xl transition-all active:scale-[0.98]"
          >
            {checking ? 'Verifying...' : (isFirstTime ? 'Confirm & Unlock' : 'Unlock Admin Panel')}
          </button>

          {onCancel && (
            <button 
              type="button"
              onClick={onCancel}
              className="w-full text-slate-400 text-sm font-medium py-2 hover:text-slate-600 transition-colors"
            >
              Back to Form
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default SecurityLock;
