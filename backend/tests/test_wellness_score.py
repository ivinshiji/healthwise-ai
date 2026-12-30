import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app.wellness_logic import calculate_wellness_score


def make_profile(**overrides):
    base = {
        "activity_level": "moderate",
        "sleep_hours": 8,
        "water_intake_liters": 2.5,
        "weight_kg": 65,
        "height_cm": 170,
        "diet_preference": "vegetarian",
        "lifestyle_concerns": [],
    }
    base.update(overrides)
    return base


def test_high_score_for_healthy_profile():
    profile = make_profile()
    score = calculate_wellness_score(profile)
    assert 80 <= score <= 100


def test_low_score_for_poor_profile():
    profile = make_profile(
        activity_level="sedentary", sleep_hours=4, water_intake_liters=0.5,
        weight_kg=110, height_cm=165,
        lifestyle_concerns=["low_activity", "poor_sleep", "stress", "unhealthy_eating"],
    )
    score = calculate_wellness_score(profile)
    assert score < 40


def test_score_within_bounds():
    for concerns in ([], ["low_activity"], ["low_activity", "poor_sleep", "stress", "unhealthy_eating"]):
        profile = make_profile(lifestyle_concerns=concerns)
        score = calculate_wellness_score(profile)
        assert 0 <= score <= 100


def test_more_concerns_lowers_score():
    profile_few = make_profile(lifestyle_concerns=[])
    profile_many = make_profile(lifestyle_concerns=["low_activity", "poor_sleep", "stress", "unhealthy_eating"])
    assert calculate_wellness_score(profile_few) > calculate_wellness_score(profile_many)
