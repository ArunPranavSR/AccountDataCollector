
import React, { useState, useEffect } from 'react';
import { FormConfig, FormResponse, AIInsight } from '../types';
import { analyzeData } from '../services/geminiService';
import StatsCards from './StatsCards';
import AnalyticsChart from './AnalyticsChart';
import AIInsights from './AIInsights';

interface DashboardProps {
  form: FormConfig;
  responses: FormResponse[];
  onNavigate: (view: 'entry' | 'data') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ form, responses, onNavigate }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAIInsights = async () => {
    if (responses.length === 0) return;
    setLoading(true);
    try {
      const result = await analyzeData(form, responses);
      setInsight(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setInsight(null);
  }, [form?.id]);

  if (!form) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{form.title} Dashboard</h2>
          <p className="text-slate-500 mt-1">{form.description}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => onNavigate('entry')}
            className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-lg font-semibold transition-all shadow-sm"
          >
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            Collect Responses
          </button>
          <button
            disabled={loading || responses.length === 0}
            onClick={fetchAIInsights}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-indigo-100"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            )}
            {loading ? 'Analyzing...' : 'AI Insights'}
          </button>
        </div>
      </header>

      <StatsCards responses={responses} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Submission Activity</h3>
            <button 
              onClick={() => onNavigate('data')}
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              View All Raw Data →
            </button>
          </div>
          <div className="flex-1">
            <AnalyticsChart responses={responses} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <AIInsights insight={insight} loading={loading} responseCount={responses.length} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
