# Credit Card Fraud Detection & Risk Analytics Engine 🛡️

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel_App-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://credit-card-fraud-detection-nfyz.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI_API-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![XGBoost](https://img.shields.io/badge/XGBoost_SMOTE-22C55E?style=for-the-badge&logo=python&logoColor=white)](https://xgboost.readthedocs.io)

An end-to-end Machine Learning web application deployed on **Vercel** detecting credit card fraud in real-time. Designed to solve severe **0.17% class imbalance** on 284,807 transactions using synthetic oversampling (SMOTE) and eXtreme Gradient Boosting (XGBoost), achieving **~0.97 ROC-AUC** and **~92% Recall**.

👉 **Live Application**: [https://credit-card-fraud-detection-nfyz.vercel.app](https://credit-card-fraud-detection-nfyz.vercel.app)

---

## 🌟 Interactive Live Features

- 🎯 **Real-Time Fraud Simulator**: Test preset transactions or customize PCA parameters (`V1` to `V28`) and transaction amounts to view live risk scores (`0% - 100%`) with color-coded risk gauges (**LOW**, **MEDIUM**, **HIGH RISK**).
- 🔍 **SHAP Feature Attributions**: Isolates top fraud-driving features (e.g., `V14`, `V12`, `V10`) to explain decision logic behind flagged transactions.
- 📊 **8 Resampling Algorithms Benchmark**: Interactive Recharts dashboards comparing **SMOTE**, **ADASYN**, **TomekLinks**, **NearMiss**, **Random Oversampling/Undersampling**, **SMOTEENN**, and **SMOTETomek**.
- 📁 **Batch CSV Inspector**: Drag-and-drop batch scanning engine with summary risk distribution charts and downloadable CSV audit reports.

---

## 🏗️ Technical Architecture

```
┌──────────────────────────────────────────────────────────┐
│              Next.js Web Frontend (Vercel)               │
│  - Dark Glassmorphism UI (Tailwind CSS + Lucide Icons)   │
│  - Real-Time Risk Score Gauge & SHAP Attributions        │
│  - Interactive Resampling Benchmark Charts (Recharts)    │
│  - Drag-and-Drop Batch CSV Fraud Inspector               │
└────────────────────────────┬─────────────────────────────┘
                             │ REST API (/api/*)
                             ▼
┌──────────────────────────────────────────────────────────┐
│                 Python FastAPI / ML Engine               │
│  - Pre-trained XGBoost + SMOTE Fraud Classifier          │
│  - Real-time Fraud Probability & Feature Importance      │
│  - Resampling Benchmarks & Batch Processing Engine       │
└──────────────────────────────────────────────────────────┘
```

---

## 📄 Resume Bullet Points (Ready to Copy)

### Option A: Machine Learning / Data Science Role
> **Credit Card Fraud Detection & Risk Analytics Engine** | *Python, Next.js, XGBoost, SMOTE, SHAP, FastAPI, Vercel*  
> [ 🌐 **Live Demo App**](https://credit-card-fraud-detection-nfyz.vercel.app) | [ 📁 **GitHub Repository**](https://github.com/sparsh-27/credit-card-fraud-detection)
> - Engineered an end-to-end fraud detection system on **284K+ credit transactions** with severe **0.17% class imbalance**, achieving **~0.97 ROC-AUC** and **~92% Recall**.
> - Benchmarked **8 resampling techniques** (SMOTE, ADASYN, TomekLinks, NearMiss) to resolve minority class oversight and minimize costly False Negatives.
> - Developed a full-stack Next.js web application deployed on **Vercel** with real-time risk gauges, SHAP feature attributions, and batch CSV scanning.

### Option B: Full-Stack / Software Engineering Role
> **Real-Time Financial Risk Analytics Web App** | *Next.js 14, TypeScript, Tailwind CSS, FastAPI, XGBoost, Vercel*  
> [ 🌐 **Live Demo App**](https://credit-card-fraud-detection-nfyz.vercel.app) | [ 📁 **GitHub Repository**](https://github.com/sparsh-27/credit-card-fraud-detection)
> - Built a responsive glassmorphism dark-mode dashboard deployed on **Vercel** powering real-time ML fraud inference and interactive data visualizations (Recharts).
> - Integrated Python FastAPI REST microservice delivering **~12ms inference latency** for single & batch transaction evaluations.
> - Implemented interactive batch CSV processing engine with client-side report generation and risk classification distribution.

---

## 💻 Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
