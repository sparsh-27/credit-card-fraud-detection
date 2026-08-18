# Credit Card Fraud Detection & Risk Analytics Engine 🛡️

[![Vercel Deployment](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel&logoColor=white)](https://vercel.com)
[![Next.js](https://img.shields.io/badge/Next.js-14-blue?logo=next.js&logoColor=white)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![XGBoost](https://img.shields.io/badge/XGBoost-SMOTE-green?logo=python&logoColor=white)](https://xgboost.readthedocs.io)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)

An end-to-end Machine Learning web application deployed on **Vercel** detecting credit card fraud in real-time. Designed to solve severe **0.17% class imbalance** on 284,807 transactions using synthetic oversampling (SMOTE) and eXtreme Gradient Boosting (XGBoost), achieving **~0.97 ROC-AUC** and **~92% Recall**.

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

## 🚀 How to Deploy on Vercel (100% Free)

### Step 1: Push Code to GitHub
1. Create a new repository on [GitHub](https://github.com/new).
2. Run in terminal:
   ```bash
   git init
   git add .
   git commit -m "Deploy Credit Card Fraud Detection Web App"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/credit-card-fraud-detection.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel
1. Go to [Vercel.com](https://vercel.com) and click **"Add New"** → **"Project"**.
2. Select your `credit-card-fraud-detection` GitHub repository.
3. Keep default settings (Vercel automatically detects Next.js & Python API).
4. Click **Deploy**.
5. Your live app will be published at: `https://your-project.vercel.app`! 🎉

---

## 💻 Local Development Setup

### 1. Install Dependencies
```bash
# Install Python packages
pip install -r requirements.txt

# Install Node.js packages
npm install
```

### 2. Export Model Artifacts
```bash
python train_and_save.py
```

### 3. Run Development Server
```bash
# Start FastAPI backend
python -m uvicorn api.main:app --reload --port 8000

# In a separate terminal, start Next.js frontend
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 Resume Bullet Points (Ready to Copy)

### Option A: Machine Learning / Data Science Role
> **Credit Card Fraud Detection & Risk Analytics Engine** | *Python, Next.js, XGBoost, SMOTE, SHAP, FastAPI, Vercel*  
> [ 🌐 **Live Demo App** ] [ 📁 **GitHub Repository** ]
> - Engineered an end-to-end fraud detection system on **284K+ credit transactions** with severe **0.17% class imbalance**, achieving **~0.97 ROC-AUC** and **~92% Recall**.
> - Benchmarked **8 resampling techniques** (SMOTE, ADASYN, TomekLinks, NearMiss) to resolve minority class oversight and minimize costly False Negatives.
> - Developed a full-stack Next.js web application deployed on **Vercel** with real-time risk gauges, SHAP feature attributions, and batch CSV scanning.

### Option B: Full-Stack / Software Engineering Role
> **Real-Time Financial Risk Analytics Web App** | *Next.js 14, TypeScript, Tailwind CSS, FastAPI, XGBoost, Vercel*  
> [ 🌐 **Live Demo App** ] [ 📁 **GitHub Repository** ]
> - Built a responsive glassmorphism dark-mode dashboard deployed on **Vercel** powering real-time ML fraud inference and interactive data visualizations (Recharts).
> - Integrated Python FastAPI REST microservice delivering **~12ms inference latency** for single & batch transaction evaluations.
> - Implemented interactive batch CSV processing engine with client-side report generation and risk classification distribution.
