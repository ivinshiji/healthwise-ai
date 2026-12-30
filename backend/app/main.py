"""
main.py
-------
FastAPI application entrypoint for HealthWise AI.

Endpoints:
    GET  /api/health               - API status check
    POST /api/analyze-profile      - full wellness analysis (BMI, score, risk, recommendations)
    GET  /api/demo-profiles        - sample demo profiles
    POST /api/save-demo-profile    - optionally persist a demo profile to SQLite
    POST /api/generate-report      - generate a downloadable PDF wellness report

Safety: /api/analyze-profile always runs the emergency symptom check FIRST.
If a warning sign is detected, normal analysis is skipped entirely.
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from sqlalchemy.orm import Session

from . import models, wellness_logic, safety_check, ml_model, demo_data, pdf_report
from .database import engine, get_db, Base
from .db_models import DemoProfile

# Create tables on startup (SQLite file created if it doesn't exist)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="HealthWise AI API",
    description="Educational general-wellness recommendation API. Not a medical device.",
    version="1.0.0",
)

# Allow the Vite dev server (and typical local ports) to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DISCLAIMER = (
    "This application provides general wellness information only. It is not a "
    "medical diagnosis, treatment plan, or substitute for professional medical advice."
)


def run_full_analysis(profile: models.WellnessProfileRequest) -> dict:
    """Shared analysis pipeline used by /analyze-profile and /generate-report."""
    profile_dict = profile.model_dump()

    bmi = wellness_logic.calculate_bmi(profile.weight_kg, profile.height_cm)
    bmi_cat = wellness_logic.bmi_category(bmi)
    score = wellness_logic.calculate_wellness_score(profile_dict)
    rule_risk = wellness_logic.lifestyle_risk_level(score, profile.lifestyle_concerns)

    ml_result = ml_model.predict_risk(
        age=profile.age,
        bmi=bmi,
        activity_level=profile.activity_level,
        sleep_hours=profile.sleep_hours,
        water_intake_liters=profile.water_intake_liters,
        num_lifestyle_concerns=len(profile.lifestyle_concerns),
    )

    # Combine rule-based + ML opinions: if they disagree, prefer the higher-risk
    # (more cautious) label. This keeps the system conservative/safe.
    risk_order = {"Low": 0, "Moderate": 1, "High": 2}
    final_risk = max([rule_risk, ml_result["ml_risk_label"]], key=lambda r: risk_order[r])

    recommendations = wellness_logic.generate_recommendations(profile_dict, bmi, bmi_cat)

    return {
        "is_emergency": False,
        "name": profile.name,
        "bmi": bmi,
        "bmi_category": bmi_cat,
        "wellness_score": score,
        "rule_based_risk": rule_risk,
        "ml_predicted_risk": ml_result["ml_risk_label"],
        "ml_confidence": ml_result["confidence"],
        "final_risk_level": final_risk,
        "recommendations": recommendations,
        "disclaimer": DISCLAIMER,
    }


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "HealthWise AI API", "version": "1.0.0"}


@app.post("/api/analyze-profile")
def analyze_profile(profile: models.WellnessProfileRequest):
    # --- SAFETY GATE: always check for emergency symptoms first ---
    emergency = safety_check.check_for_emergency(profile.symptom_description or "")
    if emergency["is_emergency"]:
        return {
            "is_emergency": True,
            "matched_categories": emergency["matched_categories"],
            "message": safety_check.EMERGENCY_MESSAGE,
        }

    try:
        result = run_full_analysis(profile)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@app.get("/api/demo-profiles")
def get_demo_profiles():
    return {"profiles": demo_data.DEMO_PROFILES}


@app.post("/api/save-demo-profile")
def save_demo_profile(profile: models.SaveDemoProfileRequest, db: Session = Depends(get_db)):
    """
    Only called when the user explicitly clicks "Save Demo Profile" on the frontend.
    Nothing is saved automatically elsewhere in the app.
    """
    emergency = safety_check.check_for_emergency(profile.symptom_description or "")
    if emergency["is_emergency"]:
        raise HTTPException(
            status_code=400,
            detail="This profile cannot be saved because it contains a possible emergency symptom.",
        )

    try:
        analysis = run_full_analysis(profile)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Could not analyze profile: {str(e)}")

    db_profile = DemoProfile(
        name=profile.name,
        age=profile.age,
        gender=profile.gender,
        height_cm=profile.height_cm,
        weight_kg=profile.weight_kg,
        activity_level=profile.activity_level,
        sleep_hours=profile.sleep_hours,
        water_intake_liters=profile.water_intake_liters,
        diet_preference=profile.diet_preference,
        wellness_goal=profile.wellness_goal,
        lifestyle_concerns=profile.lifestyle_concerns,
        allergies=profile.allergies,
        bmi=analysis["bmi"],
        bmi_category=analysis["bmi_category"],
        wellness_score=analysis["wellness_score"],
        risk_level=analysis["final_risk_level"],
    )
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)

    return {"message": "Demo profile saved successfully.", "id": db_profile.id}


@app.post("/api/generate-report")
def generate_report(profile: models.WellnessProfileRequest):
    emergency = safety_check.check_for_emergency(profile.symptom_description or "")
    if emergency["is_emergency"]:
        raise HTTPException(
            status_code=400,
            detail="A report cannot be generated because a possible emergency symptom was detected. "
                   "Please seek urgent medical guidance instead.",
        )

    try:
        analysis = run_full_analysis(profile)
        pdf_bytes = pdf_report.build_pdf_report(profile.model_dump(), analysis)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Report generation failed: {str(e)}")

    filename = f"healthwise_report_{profile.name.replace(' ', '_')}.pdf"
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )
