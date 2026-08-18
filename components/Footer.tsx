import React from 'react';
import { ShieldCheck, Github, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-8 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">FraudGuard AI — Credit Card Fraud Risk System</p>
            <p className="text-[11px] text-slate-400">Deployed on Vercel with Python FastAPI & Next.js</p>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-xs text-slate-400">
          <span>SMOTE Oversampling</span>
          <span>•</span>
          <span>XGBoost Classifier</span>
          <span>•</span>
          <span>SHAP Interpretability</span>
          <span>•</span>
          <span>Vercel Platform</span>
        </div>
      </div>
    </footer>
  );
};
