from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH

def create_report():
    doc = Document()
    
    # Title
    title = doc.add_heading('Credit Card Fraud Detection Project', 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    # Introduction
    doc.add_heading('1. Introduction & Problem Statement', level=1)
    doc.add_paragraph(
        "The objective of this project is to detect fraudulent credit card transactions. "
        "The primary challenge is the severe class imbalance in the ULB Credit Card dataset, "
        "which contains 284,807 transactions but only 0.17% of them are fraudulent. "
        "Traditional machine learning models tend to predict the majority class (non-fraud) "
        "for everything in such scenarios. Therefore, the problem was addressed as a high-recall "
        "binary classification task, ensuring that fraudulent transactions are caught, even at the cost "
        "of a few false positives."
    )
    
    # Data Preprocessing
    doc.add_heading('2. Data Preprocessing', level=1)
    doc.add_paragraph(
        "Why it was done: Machine learning algorithms require numerical inputs on a similar scale to perform well, "
        "and they need a way to validate their performance on unseen data.\n\n"
        "Steps Taken:\n"
        "• Scaling: The 'Time' and 'Amount' features were standardized using StandardScaler. This ensures that features with larger numerical ranges don't dominate the distance calculations in models.\n"
        "• Splitting: The data was split into a 80% training set and a 20% testing set using stratified sampling to guarantee the 0.17% fraud ratio was maintained in both sets."
    )
    
    # Handling Imbalanced Data
    doc.add_heading('3. Handling Imbalanced Data (Resampling)', level=1)
    doc.add_paragraph(
        "Why it was done: If the model is trained on 99.8% normal transactions, it learns to ignore the fraud class entirely. "
        "We must artificially balance the dataset during training so the algorithm can learn the patterns of fraud.\n\n"
        "Steps Taken:\n"
        "Eight different techniques were benchmarked to find the optimal strategy:\n"
        "• Random Oversampling: Duplicating fraud samples.\n"
        "• SMOTE & ADASYN: Synthetically generating new fraud samples based on nearest neighbors.\n"
        "• Undersampling (Random, NearMiss, TomekLinks): Removing majority class samples to balance the ratio.\n"
        "• Combined (SMOTEENN, SMOTETomek): Applying both oversampling and undersampling sequentially to clean the decision boundary.\n\n"
        "SMOTE proved highly effective as it introduced synthetic variety rather than just duplicating exact data points."
    )
    
    # Model Training
    doc.add_heading('4. Model Training & Evaluation', level=1)
    doc.add_paragraph(
        "Why it was done: To find the algorithm that best separates legitimate transactions from fraudulent ones.\n\n"
        "Steps Taken:\n"
        "• Models Evaluated: Logistic Regression (baseline), Random Forest, and XGBoost.\n"
        "• Best Pipeline: SMOTE + XGBoost. XGBoost is a powerful gradient boosting algorithm that builds sequential decision trees to correct the errors of previous trees.\n"
        "• Metrics Targeted: ROC-AUC (measuring the model's overall separability, achieving ~0.97) and Recall (achieving ~92% to ensure we don't miss actual fraud)."
    )
    
    # Model Interpretability
    doc.add_heading('5. Model Interpretability (SHAP)', level=1)
    doc.add_paragraph(
        "Why it was done: Complex ensemble models like XGBoost are 'black boxes'. Financial institutions require transparency to understand why a transaction was flagged as fraud.\n\n"
        "Steps Taken:\n"
        "• SHAP (SHapley Additive exPlanations) values were applied to calculate the marginal contribution of each feature to the model's predictions.\n"
        "• This allowed us to identify the key fraud-driving features in the anonymized dataset (V1, V2, etc.) and explain individual predictions."
    )
    
    # Conclusion
    doc.add_heading('6. Conclusion', level=1)
    doc.add_paragraph(
        "The project successfully demonstrated an end-to-end pipeline capable of identifying credit card fraud with high recall. "
        "By systematically benchmarking resampling techniques and pairing the best (SMOTE) with a robust gradient boosting model (XGBoost), "
        "the project solved the inherent class imbalance problem while maintaining interpretability."
    )
    
    # Save document
    doc.save('Project_Explanation_Report.docx')
    print("Project explanation saved to Project_Explanation_Report.docx")

if __name__ == '__main__':
    create_report()
