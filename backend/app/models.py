"""
models.py
---------
Pydantic schemas used for request validation and response shaping.
Validation messages are written to be clear and user-friendly, since the
frontend surfaces them directly in the multi-step form.
"""

from pydantic import BaseModel, Field, field_validator
from typing import List, Optional, Literal


ActivityLevel = Literal["sedentary", "light", "moderate", "active", "very_active"]
DietPreference = Literal["vegetarian", "non_vegetarian", "vegan", "other"]
WellnessGoal = Literal[
    "weight_management", "better_fitness", "better_sleep",
    "stress_management", "healthy_lifestyle"
]
LifestyleConcern = Literal["low_activity", "poor_sleep", "stress", "unhealthy_eating"]
Gender = Literal["male", "female", "other", "prefer_not_to_say"]


class WellnessProfileRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=80)
    age: int = Field(..., ge=13, le=110, description="Age must be between 13 and 110.")
    gender: Gender
    height_cm: float = Field(..., ge=100, le=250, description="Height must be between 100-250 cm.")
    weight_kg: float = Field(..., ge=25, le=300, description="Weight must be between 25-300 kg.")
    activity_level: ActivityLevel
    sleep_hours: float = Field(..., ge=0, le=24, description="Sleep hours must be between 0-24.")
    water_intake_liters: float = Field(..., ge=0, le=15, description="Water intake must be between 0-15 liters.")
    diet_preference: DietPreference
    wellness_goal: WellnessGoal
    lifestyle_concerns: List[LifestyleConcern] = []
    allergies: Optional[str] = Field(None, max_length=300)
    symptom_description: Optional[str] = Field(None, max_length=1000)

    @field_validator("name")
    @classmethod
    def name_not_blank(cls, v):
        if not v.strip():
            raise ValueError("Please enter your name.")
        return v.strip()


class Recommendation(BaseModel):
    category: str
    suggestion: str
    why: str
    priority: Literal["High", "Medium", "Low"]


class EmergencyResponse(BaseModel):
    is_emergency: Literal[True] = True
    matched_categories: List[str]
    message: str


class AnalysisResponse(BaseModel):
    is_emergency: Literal[False] = False
    name: str
    bmi: float
    bmi_category: str
    wellness_score: int
    rule_based_risk: str
    ml_predicted_risk: str
    ml_confidence: float
    final_risk_level: str
    recommendations: List[Recommendation]
    disclaimer: str


class SaveDemoProfileRequest(WellnessProfileRequest):
    pass


class ReportRequest(BaseModel):
    profile: WellnessProfileRequest
    analysis: AnalysisResponse
