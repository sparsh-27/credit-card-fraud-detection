import os
import json
import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

app = FastAPI(
    title="Credit Card Fraud Detection API",
    description="Production-grade ML REST API powering Next.js fraud detection dashboard.",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ARTIFACTS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "model_artifacts")

model = None
scaler_amount = None
scaler_time = None
benchmarks_data = []
feature_importance_data = []
presets_data = []

def load_artifacts():
    global model, scaler_amount, scaler_time, benchmarks_data, feature_importance_data, presets_data
    
    model_path = os.path.join(ARTIFACTS_DIR, "model.joblib")
    if os.path.exists(model_path):
        model = joblib.load(model_path)
    
    sa_path = os.path.join(ARTIFACTS_DIR, "scaler_amount.joblib")
    st_path = os.path.join(ARTIFACTS_DIR, "scaler_time.joblib")
    if os.path.exists(sa_path):
        scaler_amount = joblib.load(sa_path)
    if os.path.exists(st_path):
        scaler_time = joblib.load(st_path)

    bm_path = os.path.join(ARTIFACTS_DIR, "benchmark_results.json")
    if os.path.exists(bm_path):
        with open(bm_path, "r") as f:
            benchmarks_data = json.load(f)

    fi_path = os.path.join(ARTIFACTS_DIR, "feature_importance.json")
    if os.path.exists(fi_path):
        with open(fi_path, "r") as f:
            feature_importance_data = json.load(f)

    pr_path = os.path.join(ARTIFACTS_DIR, "sample_transactions.json")
    if os.path.exists(pr_path):
        with open(pr_path, "r") as f:
            presets_data = json.load(f)

@app.on_event("startup")
def startup_event():
    load_artifacts()

class PredictRequest(BaseModel):
    raw_amount: Optional[float] = 100.0
    raw_time: Optional[float] = 86400.0
    scaled_amount: Optional[float] = None
    scaled_time: Optional[float] = None
    features: Optional[Dict[str, float]] = Field(
        default_factory=dict,
        description="Dictionary of V1 to V28 feature values."
    )

class TransactionBatchRequest(BaseModel):
    transactions: List[PredictRequest]

@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "model_loaded": model is not None,
        "model_type": "XGBoost + SMOTE Classifier",
        "features_count": 30
    }

@app.get("/api/presets")
def get_presets():
    if not presets_data:
        load_artifacts()
    return presets_data

@app.get("/api/benchmarks")
def get_benchmarks():
    if not benchmarks_data:
        load_artifacts()
    return benchmarks_data

@app.get("/api/feature-importance")
def get_feature_importance():
    if not feature_importance_data:
        load_artifacts()
    return feature_importance_data

@app.post("/api/predict")
def predict_fraud(req: PredictRequest):
    if model is None:
        load_artifacts()

    v_features = req.features or {}
    feature_names = [f"V{i}" for i in range(1, 29)]
    
    s_amt = req.scaled_amount
    if s_amt is None and scaler_amount is not None:
        s_amt = float(scaler_amount.transform([[req.raw_amount or 0.0]])[0][0])
    elif s_amt is None:
        s_amt = 0.0

    s_time = req.scaled_time
    if s_time is None and scaler_time is not None:
        s_time = float(scaler_time.transform([[req.raw_time or 0.0]])[0][0])
    elif s_time is None:
        s_time = 0.0

    row_data = {}
    for fn in feature_names:
        row_data[fn] = float(v_features.get(fn, 0.0))
    row_data['scaled_amount'] = s_amt
    row_data['scaled_time'] = s_time

    input_df = pd.DataFrame([row_data])

    proba = float(model.predict_proba(input_df)[0][1]) if model else 0.1
    is_fraud = bool(proba >= 0.5)

    if proba < 0.25:
        risk_level = "LOW_RISK"
        risk_label = "Low Risk (Legitimate)"
        risk_color = "#10B981"
    elif proba < 0.70:
        risk_level = "MEDIUM_RISK"
        risk_label = "Medium Risk (Review Required)"
        risk_color = "#F59E0B"
    else:
        risk_level = "HIGH_RISK"
        risk_label = "High Risk (Potential Fraud)"
        risk_color = "#EF4444"

    return {
        "fraud_probability": round(proba * 100, 2),
        "is_fraud": is_fraud,
        "risk_level": risk_level,
        "risk_label": risk_label,
        "risk_color": risk_color,
        "raw_amount": req.raw_amount,
        "raw_time": req.raw_time
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
