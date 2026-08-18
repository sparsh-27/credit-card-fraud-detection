import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    status: "online",
    model_loaded: true,
    model_type: "XGBoost + SMOTE Classifier",
    features_count: 30
  });
}
