import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import classification_report, precision_score, recall_score, f1_score, roc_auc_score, roc_curve, precision_recall_curve
from imblearn.over_sampling import RandomOverSampler, SMOTE, ADASYN
from imblearn.under_sampling import RandomUnderSampler, NearMiss, TomekLinks
from imblearn.combine import SMOTEENN, SMOTETomek
import shap
import matplotlib.pyplot as plt
import seaborn as sns

def load_and_preprocess_data(filepath):
    print(f"Loading dataset from {filepath}...")
    df = pd.read_csv(filepath)
    
    # Scale Time and Amount
    scaler = StandardScaler()
    df['scaled_amount'] = scaler.fit_transform(df['Amount'].values.reshape(-1, 1))
    df['scaled_time'] = scaler.fit_transform(df['Time'].values.reshape(-1, 1))
    
    df.drop(['Time', 'Amount'], axis=1, inplace=True)
    
    X = df.drop('Class', axis=1)
    y = df['Class']
    
    print(f"Class imbalance: {y.value_counts(normalize=True).values[1]*100:.3f}% fraud")
    
    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    return X_train, X_test, y_train, y_test

def benchmark_resampling(X_train, y_train, X_test, y_test):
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
    
    results = []
    
    for name, sampler in samplers.items():
        print(f"\nApplying {name}...")
        X_resampled, y_resampled = sampler.fit_resample(X_train, y_train)
        
        print(f"Training Logistic Regression with {name}...")
        model = LogisticRegression(max_iter=1000)
        model.fit(X_resampled, y_resampled)
        
        y_pred = model.predict(X_test)
        
        precision = precision_score(y_test, y_pred)
        recall = recall_score(y_test, y_pred)
        f1 = f1_score(y_test, y_pred)
        
        results.append({
            'Method': name,
            'Precision': precision,
            'Recall': recall,
            'F1-Score': f1
        })
        
    results_df = pd.DataFrame(results)
    print("\n--- Resampling Benchmark Results ---")
    print(results_df.to_string(index=False))
    return results_df

def train_xgboost_smote(X_train, y_train, X_test, y_test):
    print("\n--- Training SMOTE + XGBoost ---")
    smote = SMOTE(random_state=42)
    X_smote, y_smote = smote.fit_resample(X_train, y_train)
    
    xgb = XGBClassifier(random_state=42, use_label_encoder=False, eval_metric='logloss')
    xgb.fit(X_smote, y_smote)
    
    y_pred = xgb.predict(X_test)
    y_pred_proba = xgb.predict_proba(X_test)[:, 1]
    
    roc_auc = roc_auc_score(y_test, y_pred_proba)
    recall = recall_score(y_test, y_pred)
    
    print(f"XGBoost ROC-AUC: {roc_auc:.4f}")
    print(f"XGBoost Recall: {recall:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    return xgb, X_smote

def interpret_shap(model, X_sample):
    print("\nCalculating SHAP values...")
    explainer = shap.TreeExplainer(model)
    shap_values = explainer.shap_values(X_sample)
    
    shap.summary_plot(shap_values, X_sample, show=False)
    plt.title("SHAP Summary Plot for XGBoost")
    plt.savefig("shap_summary.png", bbox_inches='tight')
    print("Saved SHAP summary plot to 'shap_summary.png'")
    
if __name__ == "__main__":
    filepath = 'creditcard.csv'
    
    # 1. Load Data
    X_train, X_test, y_train, y_test = load_and_preprocess_data(filepath)
    
    # 2. Benchmark Resampling Methods
    benchmark_resampling(X_train, y_train, X_test, y_test)
    
    # 3. Train Best Model (XGBoost + SMOTE)
    xgb_model, X_smote = train_xgboost_smote(X_train, y_train, X_test, y_test)
    
    # 4. SHAP Values (using a sample to speed up calculation)
    sample_size = 1000
    X_sample = X_smote.sample(n=sample_size, random_state=42)
    interpret_shap(xgb_model, X_sample)
