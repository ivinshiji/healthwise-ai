import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app.wellness_logic import calculate_bmi, bmi_category


def test_bmi_healthy_range():
    bmi = calculate_bmi(weight_kg=68, height_cm=170)
    assert bmi == 23.5


def test_bmi_underweight():
    bmi = calculate_bmi(weight_kg=45, height_cm=170)
    assert bmi_category(bmi) == "Underweight"


def test_bmi_overweight():
    bmi = calculate_bmi(weight_kg=80, height_cm=170)
    assert bmi_category(bmi) == "Overweight"


def test_bmi_high_range():
    bmi = calculate_bmi(weight_kg=100, height_cm=165)
    assert bmi_category(bmi) == "High range"


def test_bmi_healthy_category_boundaries():
    assert bmi_category(18.5) == "Healthy range"
    assert bmi_category(24.9) == "Healthy range"
    assert bmi_category(18.4) == "Underweight"
    assert bmi_category(25.0) == "Overweight"


def test_bmi_zero_height_raises():
    import pytest
    with pytest.raises(ValueError):
        calculate_bmi(weight_kg=70, height_cm=0)
