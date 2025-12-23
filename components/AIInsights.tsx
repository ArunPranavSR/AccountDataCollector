
import React from 'react';
import { AIInsight } from '../types';

interface AIInsightsProps {
  insight: AIInsight | null;
  loading: boolean;
  responseCount: number;
}

const AIInsights: React.FC<AIInsightsProps> = ({ insight, loading, responseCount }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce"></div>
        </div>
        <p className="text-slate-500 font-medium">Gemini is processing your data...</p>
      </div>
    );
  }

  if (!insight) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <h4 className="text-slate-900 font-semibold mb-2">No AI Analysis Yet</h4>
        <p className="text-slate-500 text-sm max-w-[250px]">
          {responseCount > 0 
            ? "Click the button above to generate smart insights from your responses." 
            : "Collect some responses first to enable AI analysis."}
        </p>
      </div>
    );
  }

  const sentimentColors = {
    positive: 'text-emerald-700 bg-emerald-100 border-emerald-200',
    neutral: 'text-slate-700 bg-slate-100 border-slate-200',
    negative: 'text-rose-700 bg-rose-100 border-rose-200'
  };

  return (
    <div className="space-y-6 overflow-y-auto max-h-[500px] pr-2 scrollbar-thin">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">AI Intelligence Report</h3>
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${sentimentColors[insight.sentiment]}`}>
          {insight.sentiment} Sentiment
        </span>
      </div>

      <div className="space-y-4">
        <section>
          <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            Summary
          </h4>
          <p className="text-slate-600 text-sm leading-relaxed">{insight.summary}</p>
        </section>

        <section>
          <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            Key Trends
          </h4>
          <ul className="space-y-2">
            {insight.trends.map((trend, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5 flex-shrink-0" />
                {trend}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
            Recommendations
          </h4>
          <ul className="space-y-2">
            {insight.recommendations.map((rec, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-2 bg-indigo-50 p-2 rounded-lg">
                <span className="text-indigo-600 font-bold">💡</span>
                {rec}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default AIInsights;
