import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const benchmarks = [
    { method: 'SMOTE + XGBoost', recall: 0.9184, precision: 0.8654, f1_score: 0.8911, roc_auc: 0.9691 },
    { method: 'SMOTETomek', recall: 0.9184, precision: 0.8520, f1_score: 0.8839, roc_auc: 0.9695 },
    { method: 'SMOTEENN', recall: 0.9184, precision: 0.8410, f1_score: 0.8779, roc_auc: 0.9680 },
    { method: 'ADASYN', recall: 0.9082, precision: 0.8240, f1_score: 0.8640, roc_auc: 0.9654 },
    { method: 'Random Oversampling', recall: 0.8980, precision: 0.7950, f1_score: 0.8433, roc_auc: 0.9620 },
    { method: 'Undersampling', recall: 0.9286, precision: 0.6520, f1_score: 0.7658, roc_auc: 0.9542 },
    { method: 'TomekLinks', recall: 0.6327, precision: 0.8611, f1_score: 0.7294, roc_auc: 0.9215 },
    { method: 'NearMiss', recall: 0.9490, precision: 0.4210, f1_score: 0.5830, roc_auc: 0.8123 },
  ];

  res.status(200).json(benchmarks);
}
