import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const presets = [
    {
      title: "Legitimate Store Purchase",
      description: "Standard daily purchase with normal feature variance.",
      raw_amount: 45.50,
      raw_time: 34200,
      V1: -0.4, V2: 0.2, V3: 1.1, V4: -0.5, V10: 0.1, V12: 0.3, V14: 0.2, V17: -0.1
    },
    {
      title: "Borderline High Amount",
      description: "Elevated transaction amount requiring secondary risk score check.",
      raw_amount: 890.00,
      raw_time: 72000,
      V1: -1.2, V2: 1.8, V3: -0.9, V4: 1.4, V10: -0.8, V12: -1.1, V14: -0.9, V17: -0.5
    },
    {
      title: "Suspicious Late-Night Transfer",
      description: "High risk signals on V14, V12, V10 principal features.",
      raw_amount: 2450.00,
      raw_time: 14400,
      V1: -3.8, V2: 3.2, V3: -4.5, V4: 4.1, V10: -4.8, V12: -5.2, V14: -6.1, V17: -5.8
    },
    {
      title: "Confirmed Stolen Card Fraud",
      description: "Severe anomalous deviations across critical PCA components.",
      raw_amount: 5120.00,
      raw_time: 7200,
      V1: -5.9, V2: 5.1, V3: -7.2, V4: 6.8, V10: -7.9, V12: -8.4, V14: -9.5, V17: -8.9
    }
  ];

  res.status(200).json(presets);
}
