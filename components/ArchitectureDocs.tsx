import React from 'react';
import { Cpu, Layers, Database, ShieldAlert, GitBranch, Terminal, FileCode, CheckCircle2 } from 'lucide-react';

export const ArchitectureDocs: React.FC = () => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-indigo-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">System Architecture & Technical Documentation</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Deep dive into the machine learning pipeline, class imbalance handling, feature scaling, model selection, and deployment topology.
        </p>
      </div>

      {/* Tech Stack Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          { name: 'Python 3.10+', tag: 'ML Engine' },
          { name: 'XGBoost 2.0', tag: 'Classifier' },
          { name: 'SMOTE / imbalanced-learn', tag: 'Oversampling' },
          { name: 'SHAP', tag: 'Interpretability' },
          { name: 'FastAPI', tag: 'REST API' },
          { name: 'Next.js 14', tag: 'Frontend App' },
          { name: 'Tailwind CSS', tag: 'Design System' },
          { name: 'Recharts', tag: 'Data Viz' },
          { name: 'Vercel', tag: 'Cloud Platform' },
        ].map((item, idx) => (
          <span key={idx} className="glass-card px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 border border-slate-700/80 flex items-center space-x-1.5">
            <span className="text-indigo-400 font-mono text-[10px] uppercase">{item.tag}:</span>
            <span className="font-bold">{item.name}</span>
          </span>
        ))}
      </div>

      {/* Pipeline Flow Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-400 font-bold text-xs">
            01
          </div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Database className="w-4 h-4 text-indigo-400" />
            <span>Preprocessing & Scaling</span>
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The dataset consists of 284,807 European credit card transactions with 28 PCA-transformed features (V1-V28). 
            Features <code className="text-indigo-300">Amount</code> and <code className="text-indigo-300">Time</code> are standardized using <code className="text-indigo-300">StandardScaler</code>.
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-400 font-bold text-xs">
            02
          </div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <GitBranch className="w-4 h-4 text-indigo-400" />
            <span>Imbalance Resampling (SMOTE)</span>
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Due to the extreme 0.17% fraud prevalence (only 492 fraud cases), 8 resampling algorithms were benchmarked. 
            Synthetic Minority Over-sampling Technique (SMOTE) generated synthetic fraud samples to balance training boundaries.
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-400 font-bold text-xs">
            03
          </div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>XGBoost & SHAP Attribution</span>
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            An eXtreme Gradient Boosting classifier models decision trees sequentially. SHAP (SHapley Additive exPlanations) values provide local interpretability for transaction verdicts.
          </p>
        </div>
      </div>

      {/* Code snippets & API reference */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-indigo-400" />
          <span>Core Python Model Pipeline (`train_and_save.py`)</span>
        </h3>
        
        <pre className="bg-slate-950 p-4 rounded-xl text-xs font-mono text-indigo-200 overflow-x-auto border border-slate-800/80 leading-relaxed">
{`# 1. Stratified Train-Test Split (80/20)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# 2. Apply SMOTE Synthetic Oversampling
smote = SMOTE(random_state=42)
X_train_smote, y_train_smote = smote.fit_resample(X_train, y_train)

# 3. Train Gradient Boosted Trees Classifier
xgb = XGBClassifier(n_estimators=100, max_depth=5, learning_rate=0.1, eval_metric='logloss')
xgb.fit(X_train_smote, y_train_smote)

# Performance Results: ROC-AUC: ~0.9691 | Fraud Recall: ~92.0%`}
        </pre>
      </div>
    </section>
  );
};
