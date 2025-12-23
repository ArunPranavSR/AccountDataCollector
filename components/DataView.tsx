
import React, { useEffect, useState } from 'react';
import { FormConfig, FormResponse } from '../types';
import { db } from '../services/database';

interface DataViewProps {
  form: FormConfig;
  initialResponses: FormResponse[];
}

const DataView: React.FC<DataViewProps> = ({ form, initialResponses }) => {
  const [responses, setResponses] = useState<FormResponse[]>(initialResponses);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = async () => {
    setIsLoading(true);
    try {
      // We use 'registration_v1' as the hardcoded ID for your simple registration form
      const data = await db.getResponses('registration_v1');
      setResponses(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
    const unsubscribe = db.subscribeToUpdates((formId) => {
      if (formId === 'registration_v1') {
        refreshData();
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-500 overflow-hidden">
      {/* Table Header with Refresh */}
      <div className="p-4 border-b border-slate-100 bg-white flex justify-between items-center">
        <h3 className="text-sm font-bold text-slate-800">Registration Logs</h3>
        <button 
          onClick={refreshData}
          disabled={isLoading}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-indigo-600 disabled:opacity-50"
          title="Refresh Data"
        >
          <svg className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      <div className="overflow-x-auto flex-1 bg-white">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-slate-50 text-slate-400 font-black uppercase tracking-widest text-[10px] border-b border-slate-100">
              <th className="px-8 py-5">Registrant Name</th>
              <th className="px-8 py-5">Contact Details</th>
              <th className="px-8 py-5 text-right">Date/Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {responses.map((response) => (
              <tr key={response.id} className="hover:bg-indigo-50/30 transition-colors group">
                <td className="px-8 py-6">
                  <div className="font-bold text-slate-900 text-base">{response.data.name}</div>
                  <div className="text-emerald-500 text-[10px] font-bold uppercase tracking-wider mt-0.5 flex items-center gap-1">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                    Live Record
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-slate-600 font-medium text-sm">{response.data.email}</div>
                  <div className="text-slate-400 text-xs mt-1 font-mono">{response.data.phone}</div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="text-slate-900 font-bold text-sm">
                    {new Date(response.submittedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <div className="text-slate-400 text-[10px] uppercase font-black">
                    {new Date(response.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </td>
              </tr>
            ))}
            
            {!isLoading && responses.length === 0 && (
              <tr>
                <td colSpan={3} className="px-8 py-32 text-center">
                  <div className="flex flex-col items-center max-w-xs mx-auto">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-6">
                      <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <h4 className="text-slate-900 font-bold mb-1 text-lg">No Data Found</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">The database is currently empty. Use the registration form to add some entries!</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataView;
