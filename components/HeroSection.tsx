import React from 'react';
import { ShieldCheck, Zap, Database, BarChart3, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreSimulator: () => void;
  onExploreBenchmarks: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreSimulator,
  onExploreBenchmarks,
}) => {
  const metrics = [
    { label: 'ROC-AUC Score', value: '~0.97', sub: 'High Discriminative Capacity', color: 'from-emerald-500 to-teal-400' },
    { label: 'Fraud Recall', value: '~92.0%', sub: 'Targeted High Detection', color: 'from-indigo-500 to-cyan-400' },
    { label: 'Class Imbalance', value: '0.17%', sub: '284,807 Credit Transactions', color: 'from-purple-500 to-indigo-400' },
    { label: 'Resampling Tested', value: '8 Methods', sub: 'SMOTE, ADASYN, Tomek, etc.', color: 'from-amber-500 to-orange-400' },
  ];

  return (
    <div className="relative overflow-hidden py-10 px-4 sm:px-6 lg:px-8 border-b border-slate-800/60 bg-gradient-to-b from-slate-950 via-slate-900/40 to-[#080C14]">
      {/* Glow Backdrop */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          {/* Badge Pill */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-4">
            <Zap className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>End-to-End Machine Learning Fraud Analytics System</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Credit Card Fraud Detection &{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-teal-300 to-emerald-400">
              Risk Intelligence Engine
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
            Addressing severe 0.17% class imbalance in financial transactions using synthetic oversampling (SMOTE), 
            gradient boosted trees (XGBoost), and real-time SHAP feature attributions.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={onExploreSimulator}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium text-xs sm:text-sm shadow-lg shadow-indigo-500/25 transition transform active:scale-95"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Launch Fraud Simulator</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onExploreBenchmarks}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-medium text-xs sm:text-sm border border-slate-700 transition"
            >
              <BarChart3 className="w-4 h-4 text-indigo-400" />
              <span>Compare Resampling Benchmarks</span>
            </button>
          </div>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="glass-panel p-4 rounded-2xl relative overflow-hidden group hover:border-slate-700 transition duration-300"
            >
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${m.color}`} />
              <p className="text-xs font-medium text-slate-400 mb-1">{m.label}</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">{m.value}</p>
              <p className="text-[11px] text-slate-400 flex items-center space-x-1">
                <span>{m.sub}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
