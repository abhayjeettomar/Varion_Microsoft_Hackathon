import joblib
import pandas as pd
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import json

def evaluate_model(model_path):
    print(f"Evaluating model from {model_path}...")
    try:
        model = joblib.load(model_path)
    except Exception as e:
        print(f"Failed to load model: {e}")
        return None
    
    df_test = pd.DataFrame({
        'protocol_type': ['tcp', 'icmp'],
        'service': ['http', 'ftp'],
        'flag': ['SF', 'REJ'],
        'src_bytes': [150, 40],
        'dst_bytes': [6000, 0],
        'label': ['Normal', 'Probe']
    })
    
    X_test = df_test.drop('label', axis=1)
    y_test = df_test['label']
    y_pred = model.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average='macro', zero_division=0)
    rec = recall_score(y_test, y_pred, average='macro', zero_division=0)
    f1 = f1_score(y_test, y_pred, average='macro', zero_division=0)
    
    metrics = {"accuracy": acc, "precision": prec, "recall": rec, "f1_score": f1}
    print(f"Metrics: {json.dumps(metrics, indent=2)}")
    return metrics

if __name__ == "__main__":
    evaluate_model("artifacts/nids_model.joblib")
