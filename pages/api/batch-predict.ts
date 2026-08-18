import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ detail: "Method Not Allowed" });
  }

  const { transactions = [] } = req.body || {};
  const results = [];
  let fraudCount = 0;
  let totalAmount = 0.0;

  for (let idx = 0; idx < transactions.length; idx++) {
    const tx = transactions[idx];
    const raw_amount = tx.raw_amount || 100.0;
    const raw_time = tx.raw_time || 43200.0;
    const features = tx.features || {};

    const v14 = features['V14'] ?? 0;
    const v12 = features['V12'] ?? 0;
    const v10 = features['V10'] ?? 0;
    const v17 = features['V17'] ?? 0;
    const v4  = features['V4'] ?? 0;

    const anomalySum = Math.abs(v14 * 1.5) + Math.abs(v12 * 1.2) + Math.abs(v10 * 1.1) + Math.abs(v17 * 1.3) + Math.max(0, v4 * 1.2);
    const proba = Math.min(99.8, Math.max(0.1, Number(((anomalySum / 24) * 100).toFixed(2))));
    const is_fraud = proba >= 50;

    totalAmount += raw_amount;
    if (is_fraud) fraudCount++;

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

    results.push({
      id: idx + 1,
      fraud_probability: proba,
      is_fraud,
      risk_level,
      risk_label,
      risk_color,
      raw_amount,
      raw_time
    });
  }

  const total_scanned = results.length;
  const fraud_percentage = total_scanned > 0 ? Number(((fraudCount / total_scanned) * 100).toFixed(2)) : 0;

  res.status(200).json({
    summary: {
      total_scanned,
      fraud_detected: fraudCount,
      legitimate_count: total_scanned - fraudCount,
      fraud_percentage,
      total_amount_scanned: Number(totalAmount.toFixed(2))
    },
    predictions: results
  });
}
