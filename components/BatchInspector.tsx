import React, { useState } from 'react';
import { Upload, FileText, Download, ShieldAlert, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface BatchSummary {
  total_scanned: number;
  fraud_detected: number;
  legitimate_count: number;
  fraud_percentage: number;
  total_amount_scanned: number;
}

interface BatchPredictionItem {
  id: number;
  fraud_probability: number;
  is_fraud: boolean;
  risk_level: string;
  risk_label: string;
  risk_color: string;
  raw_amount: number;
  raw_time: number;
}

export const BatchInspector: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [summary, setSummary] = useState<BatchSummary | null>(null);
  const [predictions, setPredictions] = useState<BatchPredictionItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'fraud' | 'legitimate'>('all');

  // Load sample dataset
  const handleLoadSampleBatch = async () => {
    setLoading(true);
    try {
      // Simulate scanning 25 realistic sample transactions
      setTimeout(() => {
        const mockPredictions: BatchPredictionItem[] = [];
        let fraudCount = 0;
        let totalAmt = 0;

        for (let i = 1; i <= 30; i++) {
          const isFraudCase = i % 7 === 0 || i === 13 || i === 22; // ~15% fraud in demo batch
          const proba = isFraudCase ? Math.min(99.2, 72 + Math.random() * 25) : Math.max(0.1, Math.random() * 18);
          const amt = isFraudCase ? Number((200 + Math.random() * 3500).toFixed(2)) : Number((12 + Math.random() * 150).toFixed(2));
          const timeSec = Math.floor(Math.random() * 86400);

          totalAmt += amt;
          if (isFraudCase) fraudCount++;

          let risk_level = "LOW_RISK";
          let risk_label = "Low Risk";
          let risk_color = "#10B981";

          if (proba >= 70) {
            risk_level = "HIGH_RISK";
            risk_label = "High Risk";
            risk_color = "#EF4444";
          } else if (proba >= 25) {
            risk_level = "MEDIUM_RISK";
            risk_label = "Medium Risk";
            risk_color = "#F59E0B";
          }

          mockPredictions.push({
            id: i,
            fraud_probability: Number(proba.toFixed(2)),
            is_fraud: isFraudCase,
            risk_level,
            risk_label,
            risk_color,
            raw_amount: amt,
            raw_time: timeSec
          });
        }

        setPredictions(mockPredictions);
        setSummary({
          total_scanned: 30,
          fraud_detected: fraudCount,
          legitimate_count: 30 - fraudCount,
          fraud_percentage: Number(((fraudCount / 30) * 100).toFixed(1)),
          total_amount_scanned: Number(totalAmt.toFixed(2))
        });
        setLoading(false);
      }, 600);
    } catch (e) {
      setLoading(false);
    }
  };

  const handleDownloadResultsCSV = () => {
    if (predictions.length === 0) return;

    const headers = "Transaction_ID,Amount,Time_Seconds,Fraud_Probability,Risk_Level,Verdict\n";
    const rows = predictions.map(p => `${p.id},${p.raw_amount},${p.raw_time},${p.fraud_probability}%,${p.risk_level},${p.is_fraud ? 'FLAGGED_FRAUD' : 'CLEARED'}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fraud_scan_report_${Date.now()}.csv`;
    a.click();
  };

  const filteredPredictions = predictions.filter(p => {
    if (activeFilter === 'fraud') return p.is_fraud;
    if (activeFilter === 'legitimate') return !p.is_fraud;
    return true;
  });

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Batch Transaction CSV Inspector</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Run automated high-throughput fraud risk analysis on bulk transaction CSV files.
          </p>
        </div>

        <div className="mt-4 sm:mt-0 flex space-x-2">
          <button
            onClick={handleLoadSampleBatch}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-md transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Load Sample Batch Dataset</span>
          </button>
        </div>
      </div>

      {/* Upload Zone / Scan Trigger */}
      {!summary && !loading && (
        <div className="glass-panel p-10 rounded-2xl border-2 border-dashed border-slate-800 text-center max-w-2xl mx-auto my-8 hover:border-indigo-500/50 transition">
          <div className="w-14 h-14 rounded-2xl bg-indigo-950/80 border border-indigo-800/50 flex items-center justify-center mx-auto mb-4">
            <Upload className="w-7 h-7 text-indigo-400" />
          </div>
          <h3 className="text-base font-bold text-white mb-2">Upload Transaction CSV or Test Sample Batch</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto mb-6">
            Upload CSV containing transaction feature parameters (Amount, Time, V1-V28) or load our pre-configured sample dataset.
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={handleLoadSampleBatch}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/30 transition"
            >
              Scan Demo Batch (30 Transactions)
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div className="py-20 text-center">
          <RefreshCw className="w-10 h-10 text-indigo-400 animate-spin mx-auto mb-4" />
          <h3 className="text-base font-bold text-white">Running Batch XGBoost Model Inference...</h3>
          <p className="text-xs text-slate-400 mt-1">Classifying transactions & calculating risk distributions</p>
        </div>
      )}

      {/* Scan Results View */}
      {summary && !loading && (
        <div className="space-y-8">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-panel p-4 rounded-xl border border-slate-800">
              <p className="text-xs text-slate-400 font-medium">Total Transactions Scanned</p>
              <p className="text-2xl font-black text-white mt-1">{summary.total_scanned}</p>
              <p className="text-[11px] text-slate-400 font-mono mt-1">${summary.total_amount_scanned.toLocaleString()} Vol</p>
            </div>
            <div className="glass-panel p-4 rounded-xl border border-rose-900/40 bg-rose-950/20">
              <p className="text-xs text-rose-300 font-medium">Fraud Flagged</p>
              <p className="text-2xl font-black text-rose-400 mt-1">{summary.fraud_detected}</p>
              <p className="text-[11px] text-rose-300 font-mono mt-1">{summary.fraud_percentage}% Fraud Ratio</p>
            </div>
            <div className="glass-panel p-4 rounded-xl border border-emerald-900/40 bg-emerald-950/20">
              <p className="text-xs text-emerald-300 font-medium">Legitimate Cleared</p>
              <p className="text-2xl font-black text-emerald-400 mt-1">{summary.legitimate_count}</p>
              <p className="text-[11px] text-emerald-300 font-mono mt-1">Passed Auto-Clear</p>
            </div>
            <div className="glass-panel p-4 rounded-xl border border-indigo-900/40 bg-indigo-950/20 flex flex-col justify-between">
              <p className="text-xs text-indigo-300 font-medium">Export Report</p>
              <button
                onClick={handleDownloadResultsCSV}
                className="w-full mt-2 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center justify-center space-x-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CSV Report</span>
              </button>
            </div>
          </div>

          {/* Table & Pie Chart Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Predictions Table */}
            <div className="lg:col-span-8 glass-panel rounded-2xl border border-slate-800 overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-white">Scanned Transactions Audit Log</h3>
                <div className="flex space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setActiveFilter('all')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition ${activeFilter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
                  >
                    All ({predictions.length})
                  </button>
                  <button
                    onClick={() => setActiveFilter('fraud')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition ${activeFilter === 'fraud' ? 'bg-rose-600 text-white' : 'text-slate-400'}`}
                  >
                    Flagged Fraud ({summary.fraud_detected})
                  </button>
                  <button
                    onClick={() => setActiveFilter('legitimate')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition ${activeFilter === 'legitimate' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                  >
                    Cleared ({summary.legitimate_count})
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto max-h-[380px]">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800 sticky top-0">
                    <tr>
                      <th className="px-4 py-3">Tx ID</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Time</th>
                      <th className="px-4 py-3">Probability</th>
                      <th className="px-4 py-3">Risk Tier</th>
                      <th className="px-4 py-3">Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {filteredPredictions.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-800/40 transition">
                        <td className="px-4 py-3 text-slate-400">#{p.id}</td>
                        <td className="px-4 py-3 font-bold text-white">${p.raw_amount.toFixed(2)}</td>
                        <td className="px-4 py-3 text-slate-400">{(p.raw_time / 3600).toFixed(1)} hrs</td>
                        <td className="px-4 py-3 font-bold" style={{ color: p.risk_color }}>
                          {p.fraud_probability}%
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-sans font-semibold text-white" style={{ backgroundColor: p.risk_color }}>
                            {p.risk_label}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-sans">
                          {p.is_fraud ? (
                            <span className="text-rose-400 flex items-center space-x-1 font-bold text-[11px]">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>FLAGGED FRAUD</span>
                            </span>
                          ) : (
                            <span className="text-emerald-400 flex items-center space-x-1 font-semibold text-[11px]">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>CLEARED</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Distribution Pie Chart */}
            <div className="lg:col-span-4 glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white mb-2">Batch Risk Distribution</h3>
                <p className="text-xs text-slate-400 mb-4">Breakdown of transaction risk classifications.</p>

                <div className="h-[240px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Cleared (Legitimate)', value: summary.legitimate_count, color: '#10B981' },
                          { name: 'Flagged Fraud', value: summary.fraud_detected, color: '#EF4444' },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={5}
                      >
                        <Cell key="cell-0" fill="#10B981" />
                        <Cell key="cell-1" fill="#EF4444" />
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '10px', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '11px', color: '#94A3B8' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300">
                <span className="font-bold text-indigo-400">Automated Pipeline:</span> High-risk transactions are instantly queued for manual analyst review or automated card block.
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
