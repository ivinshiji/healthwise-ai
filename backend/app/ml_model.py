"""
ml_model.py
-----------
Loads the trained scikit-learn model (trained on a synthetic/demo dataset,
see backend/ml/train_model.py) and exposes a predict_risk() helper used
alongside the transparent rule-based risk level in wellness_logic.py.

This is a DEMONSTRATION of a hybrid rule-based + ML approach. The ML
prediction is informational and always shown alongside — never instead of —
the explainable rule-based logic.
"""

import os
import joblib

_MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "ml", "model.pkl")
_bundle = None


def _load_bundle():
    global _bundle
    if _bundle is None:
        if not os.path.exists(_MODEL_PATH):
            raise FileNotFoundError(
                "ML model not found. Run `python backend/ml/train_model.py` first."
            )
        _bundle = joblib.load(_MODEL_PATH)
    return _bundle


def predict_risk(age: int, bmi: float, activity_level: str, sleep_hours: float,
                  water_intake_liters: float, num_lifestyle_concerns: int) -> dict:
    """
    Returns: {"ml_risk_label": "Low"|"Moderate"|"High", "confidence": float}
    """
    bundle = _load_bundle()
    model = bundle["model"]
    encoder = bundle["encoder"]

    activity_score_map = {"sedentary": 0, "light": 1, "moderate": 2, "active": 3, "very_active": 4}
    activity_score = activity_score_map.get(activity_level, 2)

    features = [[age, bmi, activity_score, sleep_hours, water_intake_liters, num_lifestyle_concerns]]
    pred_encoded = model.predict(features)[0]
    pred_label = encoder.inverse_transform([pred_encoded])[0]
    proba = model.predict_proba(features)[0]
    confidence = float(round(max(proba), 2))

    return {"ml_risk_label": pred_label, "confidence": confidence}
