"""
train_model.py
---------------
Generates a CLEARLY LABELLED SYNTHETIC/DEMO dataset of lifestyle features and
trains a simple scikit-learn classifier (RandomForest) to predict a lifestyle
risk category: Low / Moderate / High.

IMPORTANT: This dataset is synthetically generated using simple, documented
rules plus random noise. It is NOT real patient data and has NOT been
clinically validated. It exists purely to demonstrate a hybrid rule-based +
ML approach for an educational project.

Run with:  python train_model.py
Outputs:
    dataset.csv   - the synthetic training data
    model.pkl     - the trained classifier + label encoder + feature list
"""

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report
import joblib
import os

RANDOM_SEED = 42
np.random.seed(RANDOM_SEED)

N_SAMPLES = 1200

ACTIVITY_LEVELS = ["sedentary", "light", "moderate", "active", "very_active"]
ACTIVITY_SCORE_MAP = {"sedentary": 0, "light": 1, "moderate": 2, "active": 3, "very_active": 4}


def generate_synthetic_dataset(n=N_SAMPLES) -> pd.DataFrame:
    """
    Creates synthetic lifestyle records. Risk label is derived from a
    weighted, rule-based formula plus random noise, so the model learns
    a smoothed / generalized version of the same logic used in
    wellness_logic.py (demonstrating the hybrid approach transparently).
    """
    rows = []
    for _ in range(n):
        age = np.random.randint(18, 70)
        height_cm = np.random.normal(165, 10)
        height_cm = float(np.clip(height_cm, 145, 200))
        weight_kg = np.random.normal(70, 15)
        weight_kg = float(np.clip(weight_kg, 40, 130))
        bmi = weight_kg / ((height_cm / 100) ** 2)

        activity_level = np.random.choice(ACTIVITY_LEVELS, p=[0.2, 0.25, 0.3, 0.15, 0.1])
        sleep_hours = float(np.clip(np.random.normal(6.8, 1.4), 3, 11))
        water_l = float(np.clip(np.random.normal(2.0, 0.7), 0.3, 4.5))
        n_concerns = np.random.choice([0, 1, 2, 3, 4], p=[0.25, 0.3, 0.25, 0.15, 0.05])

        # --- weighted synthetic risk score (0-100), mirrors rule-based logic ---
        score = 0
        score += ACTIVITY_SCORE_MAP[activity_level] * 6  # 0-24
        score += 20 if 7 <= sleep_hours <= 9 else (10 if 6 <= sleep_hours < 7 else 2)
        score += 20 if water_l >= 2.0 else (10 if water_l >= 1.0 else 2)
        if 18.5 <= bmi < 25:
            score += 20
        elif bmi < 18.5 or (25 <= bmi < 30):
            score += 10
        else:
            score += 3
        score += max(0, 15 - n_concerns * 4)
        score += np.random.normal(0, 6)  # noise
        score = float(np.clip(score, 0, 100))

        if score >= 70:
            risk = "Low"
        elif score >= 45:
            risk = "Moderate"
        else:
            risk = "High"

        rows.append({
            "age": age,
            "bmi": round(bmi, 1),
            "activity_level_score": ACTIVITY_SCORE_MAP[activity_level],
            "sleep_hours": round(sleep_hours, 1),
            "water_intake_liters": round(water_l, 2),
            "num_lifestyle_concerns": n_concerns,
            "risk_label": risk,
        })

    return pd.DataFrame(rows)


def train_and_save():
    df = generate_synthetic_dataset()
    dataset_path = os.path.join(os.path.dirname(__file__), "dataset.csv")
    df.to_csv(dataset_path, index=False)
    print(f"Synthetic dataset saved to {dataset_path} ({len(df)} rows)")

    feature_cols = [
        "age", "bmi", "activity_level_score", "sleep_hours",
        "water_intake_liters", "num_lifestyle_concerns",
    ]
    X = df[feature_cols]
    y = df["risk_label"]

    encoder = LabelEncoder()
    y_encoded = encoder.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y_encoded, test_size=0.2, random_state=RANDOM_SEED, stratify=y_encoded
    )

    clf = RandomForestClassifier(n_estimators=150, max_depth=6, random_state=RANDOM_SEED)
    clf.fit(X_train, y_train)

    y_pred = clf.predict(X_test)
    print("\nClassification report (on held-out synthetic test data):")
    print(classification_report(y_test, y_pred, target_names=encoder.classes_))

    model_path = os.path.join(os.path.dirname(__file__), "model.pkl")
    joblib.dump({
        "model": clf,
        "encoder": encoder,
        "feature_cols": feature_cols,
    }, model_path)
    print(f"\nModel saved to {model_path}")


if __name__ == "__main__":
    train_and_save()
