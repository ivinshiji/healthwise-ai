"""
db_models.py
------------
SQLAlchemy ORM model for optionally-saved demo profiles. This table is only
written to when the user clicks "Save Demo Profile" on the frontend — never
automatically.
"""

from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from sqlalchemy.sql import func
from .database import Base


class DemoProfile(Base):
    __tablename__ = "demo_profiles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    age = Column(Integer)
    gender = Column(String)
    height_cm = Column(Float)
    weight_kg = Column(Float)
    activity_level = Column(String)
    sleep_hours = Column(Float)
    water_intake_liters = Column(Float)
    diet_preference = Column(String)
    wellness_goal = Column(String)
    lifestyle_concerns = Column(JSON)
    allergies = Column(String, nullable=True)
    bmi = Column(Float)
    bmi_category = Column(String)
    wellness_score = Column(Integer)
    risk_level = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
