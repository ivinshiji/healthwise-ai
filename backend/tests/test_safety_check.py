import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app.safety_check import check_for_emergency


def test_no_emergency_for_empty_text():
    result = check_for_emergency("")
    assert result["is_emergency"] is False


def test_no_emergency_for_normal_text():
    result = check_for_emergency("I feel a bit tired lately and want to sleep better.")
    assert result["is_emergency"] is False


def test_detects_chest_pain():
    result = check_for_emergency("I've had chest pain since this morning")
    assert result["is_emergency"] is True
    assert "Chest pain" in result["matched_categories"]


def test_detects_difficulty_breathing():
    result = check_for_emergency("I am having difficulty breathing right now")
    assert result["is_emergency"] is True
    assert "Difficulty breathing" in result["matched_categories"]


def test_detects_severe_bleeding():
    result = check_for_emergency("There is severe bleeding from the cut")
    assert result["is_emergency"] is True
    assert "Severe bleeding" in result["matched_categories"]


def test_detects_fainting():
    result = check_for_emergency("My friend just fainted")
    assert result["is_emergency"] is True
    assert "Fainting or unconsciousness" in result["matched_categories"]


def test_detects_stroke_symptoms():
    result = check_for_emergency("Sudden weakness in one side of my body and slurred speech")
    assert result["is_emergency"] is True
    assert "Stroke-related symptoms" in result["matched_categories"]


def test_detects_allergic_reaction():
    result = check_for_emergency("My throat is closing up and it's a severe allergic reaction")
    assert result["is_emergency"] is True
    assert "Severe allergic reaction" in result["matched_categories"]


def test_detects_suicidal_thoughts():
    result = check_for_emergency("I have been having suicidal thoughts lately")
    assert result["is_emergency"] is True
    assert "Suicidal thoughts or self-harm" in result["matched_categories"]


def test_case_insensitivity():
    result = check_for_emergency("CHEST PAIN and can't breathe")
    assert result["is_emergency"] is True


def test_multiple_categories_matched():
    result = check_for_emergency("chest pain and difficulty breathing")
    assert len(result["matched_categories"]) >= 2
