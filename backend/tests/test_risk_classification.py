import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app.wellness_logic import lifestyle_risk_level
from app import ml_model


def test_rule_based_low_risk():
    assert lifestyle_risk_level(score=85, concerns=[]) == "Low"


def test_rule_based_moderate_risk():
    assert lifestyle_risk_level(score=60, concerns=["stress"]) == "Moderate"


def test_rule_based_high_risk():
    assert lifestyle_risk_level(score=30, concerns=["low_activity", "poor_sleep"]) == "High"


def test_rule_based_low_score_but_many_concerns_not_low():
    # High score but 2+ concerns should not be Low
    result = lifestyle_risk_level(score=76, concerns=["stress", "poor_sleep"])
    assert result != "Low"


def test_ml_model_predicts_valid_label():
    result = ml_model.predict_risk(
        age=30, bmi=22.5, activity_level="moderate",
        sleep_hours=8, water_intake_liters=2.5, num_lifestyle_concerns=0,
    )
    assert result["ml_risk_label"] in ("Low", "Moderate", "High")
    assert 0 <= result["confidence"] <= 1


def test_ml_model_high_risk_profile():
    result = ml_model.predict_risk(
        age=55, bmi=34, activity_level="sedentary",
        sleep_hours=4.5, water_intake_liters=0.8, num_lifestyle_concerns=4,
    )
    assert result["ml_risk_label"] in ("High", "Moderate")
