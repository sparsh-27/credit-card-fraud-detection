import os
import json
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import precision_score, recall_score, f1_score, roc_auc_score
from imblearn.over_sampling import RandomOverSampler, SMOTE, ADASYN
from imblearn.under_sampling import RandomUnderSampler, NearMiss, TomekLinks
from imblearn.combine import SMOTEENN, SMOTETomek

def main():
    print("--- Credit Card Fraud Detection Model Trainer & Exporter ---")
    os.makedirs("model_artifacts", exist_ok=True)
    
    filepath = "creditcard.csv"
    if not os.path.exists(filepath):
        raise FileNotFoundError(f"Dataset {filepath} not found!")

    print(f"Loading dataset from {filepath}...")
    df = pd.read_csv(filepath)
    print(f"Dataset loaded successfully with shape: {df.shape}")

    # Scale Time and Amount
    scaler_amount = StandardScaler()
    scaler_time = StandardScaler()

    df['scaled_amount'] = scaler_amount.fit_transform(df[['Amount']])
    df['scaled_time'] = scaler_time.fit_transform(df[['Time']])

    # Save scalers
    joblib.dump(scaler_amount, "model_artifacts/scaler_amount.joblib")
    joblib.dump(scaler_time, "model_artifacts/scaler_time.joblib")

    # Feature columns
    feature_cols = [c for c in df.columns if c not in ['Time', 'Amount', 'Class']]
    X = df[feature_cols]
    y = df['Class']

    fraud_rate = float(y.value_counts(normalize=True).get(1, 0) * 100)
    print(f"Class imbalance: {fraud_rate:.3f}% fraud transactions ({y.sum()} fraud / {len(y)} total)")

    # Stratified Train-Test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # 1. Benchmark 8 Resampling Techniques
    print("\nBenchmarking 8 Resampling Techniques...")
    samplers = {
        'Random Oversampling': RandomOverSampler(random_state=42),
        'Undersampling': RandomUnderSampler(random_state=42),
        'NearMiss': NearMiss(),
        'TomekLinks': TomekLinks(),
        'SMOTE': SMOTE(random_state=42),
        'ADASYN': ADASYN(random_state=42),
        'SMOTEENN': SMOTEENN(random_state=42),
        'SMOTETomek': SMOTETomek(random_state=42)
    }

    benchmark_results = []

    for name, sampler in samplers.items():
        print(f"  -> Testing {name}...")
        try:
            X_res, y_res = sampler.fit_resample(X_train, y_train)
            clf = LogisticRegression(max_iter=1000, random_state=42)
            clf.fit(X_res, y_res)
            y_pred = clf.predict(X_test)
            y_proba = clf.predict_proba(X_test)[:, 1]

            prec = float(precision_score(y_test, y_pred, zero_division=0))
            rec = float(recall_score(y_test, y_pred, zero_division=0))
            f1 = float(f1_score(y_test, y_pred, zero_division=0))
            auc = float(roc_auc_score(y_test, y_proba))

            benchmark_results.append({
                'method': name,
                'precision': round(prec, 4),
                'recall': round(rec, 4),
                'f1_score': round(f1, 4),
                'roc_auc': round(auc, 4)
            })
        except Exception as e:
            print(f"     Error in {name}: {e}")

    with open("model_artifacts/benchmark_results.json", "w") as f:
        json.dump(benchmark_results, f, indent=2)
    print("Saved benchmark results to 'model_artifacts/benchmark_results.json'")

    # 2. Train Primary Production Model (SMOTE + XGBoost)
    print("\nTraining primary model: SMOTE + XGBoost...")
    smote = SMOTE(random_state=42)
    X_train_smote, y_train_smote = smote.fit_resample(X_train, y_train)

    xgb = XGBClassifier(
        n_estimators=100,
        max_depth=5,
        learning_rate=0.1,
        random_state=42,
        eval_metric='logloss',
        use_label_encoder=False
    )
    xgb.fit(X_train_smote, y_train_smote)

    y_pred_xgb = xgb.predict(X_test)
    y_proba_xgb = xgb.predict_proba(X_test)[:, 1]

    xgb_prec = float(precision_score(y_test, y_pred_xgb))
    xgb_rec = float(recall_score(y_test, y_pred_xgb))
    xgb_f1 = float(f1_score(y_test, y_pred_xgb))
    xgb_auc = float(roc_auc_score(y_test, y_proba_xgb))

    print(f"XGBoost Model Performance: Precision={xgb_prec:.4f}, Recall={xgb_rec:.4f}, F1={xgb_f1:.4f}, ROC-AUC={xgb_auc:.4f}")

    # Save model
    joblib.dump(xgb, "model_artifacts/model.joblib")
    print("Saved XGBoost model to 'model_artifacts/model.joblib'")

    # 3. Extract Feature Importances
    importances = xgb.feature_importances_
    feat_imp = []
    for col, imp in sorted(zip(feature_cols, importances), key=lambda x: x[1], reverse=True):
        feat_imp.append({
            'feature': col,
            'importance': round(float(imp), 4)
        })

    with open("model_artifacts/feature_importance.json", "w") as f:
        json.dump(feat_imp, f, indent=2)
    print("Saved feature importances to 'model_artifacts/feature_importance.json'")

    # 4. Generate Preset Transactions for UI Simulator
    print("\nGenerating UI Preset Transactions...")
    test_df = X_test.copy()
    test_df['Class'] = y_test
    test_df['Proba'] = y_proba_xgb

    normal_samples = test_df[test_df['Class'] == 0].sort_values(by='Proba', ascending=True)
    fraud_samples = test_df[test_df['Class'] == 1].sort_values(by='Proba', ascending=False)
    borderline_samples = test_df[test_df['Class'] == 0].sort_values(by='Proba', ascending=False)

    def row_to_dict(row, raw_amount, raw_time, title, description):
        d = {col: float(row[col]) for col in feature_cols}
        d['raw_amount'] = float(raw_amount)
        d['raw_time'] = float(raw_time)
        d['title'] = title
        d['description'] = description
        return d

    def get_raw_val(scaled_val, mean, var):
        return round(float(scaled_val * np.sqrt(var) + mean), 2)

    amount_mean, amount_var = scaler_amount.mean_[0], scaler_amount.var_[0]
    time_mean, time_var = scaler_time.mean_[0], scaler_time.var_[0]

    presets = []

    if len(normal_samples) > 0:
        row_n = normal_samples.iloc[0]
        raw_amt = get_raw_val(row_n['scaled_amount'], amount_mean, amount_var)
        raw_t = get_raw_val(row_n['scaled_time'], time_mean, time_var)
        presets.append(row_to_dict(row_n, raw_amt, raw_t, "Legitimate Grocery Purchase", "Low amount transaction with normal principal component signals."))

    if len(borderline_samples) > 0:
        row_b = borderline_samples.iloc[0]
        raw_amt = get_raw_val(row_b['scaled_amount'], amount_mean, amount_var)
        raw_t = get_raw_val(row_b['scaled_time'], time_mean, time_var)
        presets.append(row_to_dict(row_b, raw_amt, raw_t, "Borderline High-Value Transaction", "Elevated transaction amount requiring secondary verification."))

    if len(fraud_samples) > 0:
        row_f1 = fraud_samples.iloc[0]
        raw_amt1 = get_raw_val(row_f1['scaled_amount'], amount_mean, amount_var)
        raw_t1 = get_raw_val(row_f1['scaled_time'], time_mean, time_var)
        presets.append(row_to_dict(row_f1, raw_amt1, raw_t1, "Suspicious Late-Night Transfer", "High-risk signals across principal components V14, V12, V10."))

    if len(fraud_samples) > 1:
        row_f2 = fraud_samples.iloc[1]
        raw_amt2 = get_raw_val(row_f2['scaled_amount'], amount_mean, amount_var)
        raw_t2 = get_raw_val(row_f2['scaled_time'], time_mean, time_var)
        presets.append(row_to_dict(row_f2, raw_amt2, raw_t2, "Confirmed Stolen Card Fraud", "Extreme anomalous deviation in V17, V4, and V11."))

    with open("model_artifacts/sample_transactions.json", "w") as f:
        json.dump(presets, f, indent=2)
    print("Saved preset transactions to 'model_artifacts/sample_transactions.json'")

    # 5. Generate Sample Batch CSV for Demo Upload
    print("\nGenerating sample batch CSV for UI testing...")
    sample_batch = df.sample(n=100, random_state=42).copy()
    sample_batch['Amount'] = scaler_amount.inverse_transform(sample_batch[['scaled_amount']]).round(2)
    sample_batch['Time'] = scaler_time.inverse_transform(sample_batch[['scaled_time']]).round(0)
    
    export_cols = ['Time', 'Amount'] + [f'V{i}' for i in range(1, 29)] + ['Class']
    sample_batch[export_cols].to_csv("model_artifacts/sample_batch.csv", index=False)
    print("Saved sample batch CSV to 'model_artifacts/sample_batch.csv'")

    print("\n✅ All model artifacts trained and exported successfully!")

if __name__ == "__main__":
    main()
