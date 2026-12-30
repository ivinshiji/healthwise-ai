"""
safety_check.py
----------------
Scans free-text symptom descriptions for keywords/phrases that indicate a
possible medical emergency. This is a SAFETY GATE, not a diagnostic tool.

If any warning sign is detected, the calling code must skip all wellness
analysis/recommendations and instead show an urgent-care message.

The keyword approach is intentionally simple, transparent, and conservative
(it is designed to over-trigger rather than under-trigger) since this is an
educational prototype, not a clinical triage system.
"""

import re
from typing import List, Dict

# Each emergency category maps to a set of keyword/phrase patterns.
# Patterns are matched case-insensitively against the raw symptom text.
EMERGENCY_PATTERNS: Dict[str, List[str]] = {
    "Chest pain": [
        r"chest pain", r"chest tight", r"chest pressure", r"crushing pain in.*chest"
    ],
    "Difficulty breathing": [
        r"difficulty breathing", r"can'?t breathe", r"cannot breathe",
        r"shortness of breath", r"struggling to breathe", r"gasping for air"
    ],
    "Severe bleeding": [
        r"severe bleeding", r"bleeding heavily", r"won'?t stop bleeding",
        r"blood.{0,15}(won'?t stop|not stopping)", r"heavy blood loss"
    ],
    "Fainting or unconsciousness": [
        r"fainted", r"fainting", r"passed out", r"lost consciousness",
        r"unconscious", r"unresponsive", r"blacked out"
    ],
    "Stroke-related symptoms": [
        r"face.{0,10}droop", r"slurred speech", r"sudden numbness",
        r"sudden weakness.{0,15}(one side|arm|leg|face)",
        r"can'?t speak properly", r"sudden confusion", r"sudden vision loss"
    ],
    "Severe allergic reaction": [
        r"anaphylaxis", r"throat.{0,15}(closing|swelling)", r"swelling of (face|lips|tongue)",
        r"severe allergic reaction", r"can'?t swallow", r"hives.{0,15}(and|with).{0,15}breathing"
    ],
    "Suicidal thoughts or self-harm": [
        r"suicid", r"self[\s-]?harm", r"want to die", r"kill myself",
        r"end my life", r"hurting myself", r"harm myself"
    ],
}


def check_for_emergency(symptom_text: str) -> Dict:
    """
    Inspects the given symptom text for emergency warning signs.

    Returns a dict:
        {
            "is_emergency": bool,
            "matched_categories": [list of category names triggered]
        }
    """
    if not symptom_text or not symptom_text.strip():
        return {"is_emergency": False, "matched_categories": []}

    text = symptom_text.lower()
    matched: List[str] = []

    for category, patterns in EMERGENCY_PATTERNS.items():
        for pattern in patterns:
            if re.search(pattern, text):
                matched.append(category)
                break  # no need to check other patterns in this category

    return {
        "is_emergency": len(matched) > 0,
        "matched_categories": matched,
    }


EMERGENCY_MESSAGE = (
    "This description may indicate a medical emergency. HealthWise AI cannot "
    "assess emergencies. Please contact your local emergency services (e.g. 108/112/911) "
    "or a qualified medical professional immediately."
)
