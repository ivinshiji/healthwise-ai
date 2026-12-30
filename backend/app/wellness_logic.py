"""
wellness_logic.py
------------------
Transparent, explainable, rule-based wellness calculations:
- BMI and BMI category
- Wellness score (0-100)
- Rule-based recommendation generation

All logic here is intentionally simple and documented so that every number
shown to the user can be traced back to a clear rule. This module does NOT
diagnose disease and does NOT prescribe medication/treatment.
"""

from typing import Dict, List


# ---------------------------------------------------------------------------
# BMI
# ---------------------------------------------------------------------------

def calculate_bmi(weight_kg: float, height_cm: float) -> float:
    """BMI = weight(kg) / height(m)^2"""
    height_m = height_cm / 100.0
    if height_m <= 0:
        raise ValueError("Height must be greater than zero.")
    bmi = weight_kg / (height_m ** 2)
    return round(bmi, 1)


def bmi_category(bmi: float) -> str:
    """Standard WHO-style BMI banding, labelled in general-wellness language."""
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Healthy range"
    elif bmi < 30:
        return "Overweight"
    else:
        return "High range"


# ---------------------------------------------------------------------------
# Wellness score (0-100)
# ---------------------------------------------------------------------------

def calculate_wellness_score(profile: Dict) -> int:
    """
    Builds a 0-100 wellness score from five weighted components:
      - Physical activity   (0-25)
      - Sleep duration      (0-20)
      - Hydration            (0-20)
      - BMI range            (0-20)
      - Diet & lifestyle concerns (0-15)

    Higher = generally healthier lifestyle indicators. This is a simple
    composite score for educational/motivational purposes only, not a
    clinical health metric.
    """
    score = 0

    # --- Physical activity (0-25) ---
    activity_points = {
        "sedentary": 5,
        "light": 12,
        "moderate": 20,
        "active": 25,
        "very_active": 25,
    }
    score += activity_points.get(profile["activity_level"], 10)

    # --- Sleep duration (0-20) ---
    sleep_hours = profile["sleep_hours"]
    if 7 <= sleep_hours <= 9:
        score += 20
    elif 6 <= sleep_hours < 7 or 9 < sleep_hours <= 10:
        score += 14
    elif 5 <= sleep_hours < 6:
        score += 8
    else:
        score += 3

    # --- Hydration (0-20) ---
    water_l = profile["water_intake_liters"]
    if water_l >= 2.5:
        score += 20
    elif water_l >= 2.0:
        score += 16
    elif water_l >= 1.5:
        score += 11
    elif water_l >= 1.0:
        score += 6
    else:
        score += 2

    # --- BMI range (0-20) ---
    bmi = calculate_bmi(profile["weight_kg"], profile["height_cm"])
    category = bmi_category(bmi)
    bmi_points = {
        "Healthy range": 20,
        "Overweight": 12,
        "Underweight": 12,
        "High range": 6,
    }
    score += bmi_points.get(category, 10)

    # --- Diet & lifestyle concerns (0-15) ---
    # Start at 15 and subtract 3 points per reported lifestyle concern
    # (low activity, poor sleep, stress, unhealthy eating), floor at 0.
    concerns = profile.get("lifestyle_concerns", []) or []
    concern_penalty = min(len(concerns) * 3, 15)
    score += max(0, 15 - concern_penalty)

    return int(round(min(max(score, 0), 100)))


def lifestyle_risk_level(score: int, concerns: List[str]) -> str:
    """
    Rule-based risk banding used as a transparent baseline; the ML model
    provides a second, data-driven opinion (see ml_model.py). The final
    risk shown to the user combines both (see main.py).
    """
    concern_count = len(concerns or [])
    if score >= 75 and concern_count <= 1:
        return "Low"
    elif score >= 50:
        return "Moderate"
    else:
        return "High"


# ---------------------------------------------------------------------------
# Rule-based recommendation engine
# ---------------------------------------------------------------------------

def generate_recommendations(profile: Dict, bmi: float, bmi_cat: str) -> List[Dict]:
    """
    Produces a list of recommendation objects:
        {
            "category": str,
            "suggestion": str,
            "why": str,
            "priority": "High" | "Medium" | "Low"
        }

    Rules are conservative and general-wellness oriented only. No medication,
    dosages, or diagnoses are ever included.
    """
    recs: List[Dict] = []
    concerns = set(profile.get("lifestyle_concerns", []) or [])
    goal = profile.get("wellness_goal")

    # --- Sleep ---
    sleep_hours = profile["sleep_hours"]
    if sleep_hours < 7:
        recs.append({
            "category": "Sleep Improvement",
            "suggestion": "Aim for a consistent sleep and wake time, and build a "
                           "relaxing wind-down routine to gradually work toward 7-9 hours of sleep.",
            "why": f"You reported around {sleep_hours} hours of sleep, which is below the "
                   "commonly recommended 7-9 hours for adults.",
            "priority": "High" if sleep_hours < 6 else "Medium",
        })
    elif sleep_hours > 9:
        recs.append({
            "category": "Sleep Improvement",
            "suggestion": "Keep a steady sleep schedule and consider whether daytime "
                           "energy levels or sleep quality need attention.",
            "why": f"You reported around {sleep_hours} hours of sleep, more than the typical range.",
            "priority": "Low",
        })
    else:
        recs.append({
            "category": "Sleep Improvement",
            "suggestion": "Keep maintaining your current healthy sleep routine.",
            "why": "Your reported sleep duration falls within the commonly recommended 7-9 hour range.",
            "priority": "Low",
        })

    # --- Hydration ---
    water_l = profile["water_intake_liters"]
    if water_l < 2.0:
        recs.append({
            "category": "Hydration",
            "suggestion": "Gradually increase daily water intake, for example by keeping a "
                           "water bottle nearby and sipping regularly through the day.",
            "why": f"Your reported intake of about {water_l} L/day is below a commonly "
                   "suggested general target of roughly 2-3 L/day for adults.",
            "priority": "Medium" if water_l >= 1.0 else "High",
        })
    else:
        recs.append({
            "category": "Hydration",
            "suggestion": "Continue your current hydration habits.",
            "why": f"Your reported intake of about {water_l} L/day is in a generally healthy range.",
            "priority": "Low",
        })

    # --- Physical activity ---
    low_activity_levels = {"sedentary", "light"}
    if profile["activity_level"] in low_activity_levels or "low_activity" in concerns:
        recs.append({
            "category": "Physical Activity",
            "suggestion": "Start with safe, beginner-friendly movement such as a daily "
                           "10-15 minute walk or gentle stretching, and slowly increase duration.",
            "why": "Your reported activity level suggests there may be room to build more "
                   "movement into your day.",
            "priority": "High" if profile["activity_level"] == "sedentary" else "Medium",
        })
    else:
        recs.append({
            "category": "Physical Activity",
            "suggestion": "Keep up your current activity routine, and consider adding variety "
                           "such as light strength or flexibility work.",
            "why": "Your reported activity level already reflects an active lifestyle.",
            "priority": "Low",
        })

    # --- Nutrition (BMI-linked, always conservative) ---
    if bmi_cat in ("Overweight", "High range"):
        recs.append({
            "category": "Nutrition",
            "suggestion": "Focus on balanced, whole-food meals with plenty of vegetables, "
                           "adequate protein, and mindful portion sizes. For a personalized "
                           "plan, consult a registered dietitian or doctor.",
            "why": f"Your calculated BMI of {bmi} falls in the '{bmi_cat}' range, which is "
                   "commonly associated with general lifestyle guidance around nutrition.",
            "priority": "Medium",
        })
    elif bmi_cat == "Underweight":
        recs.append({
            "category": "Nutrition",
            "suggestion": "Consider nutrient-dense meals and regular eating patterns. A "
                           "healthcare professional or dietitian can help build a suitable plan.",
            "why": f"Your calculated BMI of {bmi} falls in the '{bmi_cat}' range.",
            "priority": "Medium",
        })
    else:
        recs.append({
            "category": "Nutrition",
            "suggestion": "Continue eating a balanced diet with a variety of whole foods.",
            "why": f"Your calculated BMI of {bmi} is within the healthy range.",
            "priority": "Low",
        })

    if "unhealthy_eating" in concerns:
        recs.append({
            "category": "Nutrition",
            "suggestion": "Try planning meals ahead and incorporating more whole foods, "
                           "fruits, and vegetables gradually rather than all at once.",
            "why": "You indicated unhealthy eating as a current lifestyle concern.",
            "priority": "Medium",
        })

    # --- Stress management ---
    if "stress" in concerns or goal == "stress_management":
        recs.append({
            "category": "Stress Management",
            "suggestion": "Try short daily relaxation practices such as deep breathing, "
                           "journaling, or a brief walk outdoors to help manage stress.",
            "why": "You indicated stress as a current concern or wellness goal.",
            "priority": "Medium",
        })

    # --- Healthy habits (general) ---
    recs.append({
        "category": "Healthy Habits",
        "suggestion": "Build small, sustainable habits one at a time — consistency matters "
                       "more than intensity.",
        "why": "Sustainable habit-building is one of the most reliable general-wellness strategies.",
        "priority": "Low",
    })

    # --- When to consult a healthcare professional ---
    consult_reasons = []
    if bmi_cat in ("Overweight", "High range", "Underweight"):
        consult_reasons.append("your BMI is outside the typical healthy range")
    if len(concerns) >= 3:
        consult_reasons.append("you reported multiple lifestyle concerns")
    if profile.get("symptom_description", "").strip():
        consult_reasons.append("you mentioned symptoms you'd like guidance on")

    if consult_reasons:
        recs.append({
            "category": "When to Consult a Healthcare Professional",
            "suggestion": "Consider scheduling a check-up with a doctor or qualified "
                           "healthcare professional for personalized guidance.",
            "why": "This is suggested because " + "; ".join(consult_reasons) + ".",
            "priority": "Medium",
        })
    else:
        recs.append({
            "category": "When to Consult a Healthcare Professional",
            "suggestion": "No urgent concerns were detected, but routine check-ups are "
                           "always a good general-wellness practice.",
            "why": "General preventive care is recommended for everyone regardless of current status.",
            "priority": "Low",
        })

    return recs
