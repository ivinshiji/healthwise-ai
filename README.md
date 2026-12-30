# HealthWise AI – Personalized General Wellness Recommendation System

A full-stack, educational college project that generates **personalized general-wellness
recommendations** from lifestyle information using a hybrid **rule-based + machine learning**
approach.

> ⚠️ **This is an educational prototype.** It does **not** diagnose diseases, prescribe
> medication, or replace a doctor. See [Limitations](#limitations) and the in-app disclaimer.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [Folder Structure](#folder-structure)
6. [Setup Instructions](#setup-instructions)
7. [API Endpoint Documentation](#api-endpoint-documentation)
8. [Dataset Explanation](#dataset-explanation)
9. [Running Tests](#running-tests)
10. [Screenshots](#screenshots)
11. [Privacy](#privacy)
12. [Limitations](#limitations)
13. [Future Enhancements](#future-enhancements)

---

## Project Overview

HealthWise AI collects a short lifestyle profile (age, activity level, sleep, hydration, diet,
goals, and lifestyle concerns) through a friendly multi-step form, then:

1. **Safety-checks** any optional symptom text for emergency warning signs.
2. Calculates **BMI**, a **0–100 wellness score**, and a **lifestyle risk level** using
   transparent, explainable rules.
3. Cross-checks the risk level with a **scikit-learn classifier** trained on a synthetic
   demo dataset, for a hybrid rule-based + ML approach.
4. Generates **conservative, explainable recommendations** (never medication or diagnosis)
   across Nutrition, Physical Activity, Sleep, Hydration, Stress Management, Healthy Habits,
   and "When to Consult a Healthcare Professional."
5. Displays everything on a polished, responsive **dashboard**, with a **downloadable PDF report**.

---

## Features

- 🧭 Multi-step wellness intake form with friendly, real-time validation
- 🚨 Emergency symptom safety gate (chest pain, breathing difficulty, severe bleeding,
  fainting, stroke symptoms, severe allergic reaction, suicidal ideation/self-harm)
- 📊 BMI calculator + category, 0–100 wellness score gauge, Low/Moderate/High risk badge
- 🤖 Hybrid recommendation engine: transparent rules **+** a RandomForest ML model
- 💡 Explainable recommendation cards ("Why this was suggested" on every item)
- 📈 Weekly wellness-progress chart (demo data), daily habit checklist
- 💧😴🏃 Interactive water, sleep, and exercise trackers
- 📄 One-click downloadable PDF wellness report
- 🗂️ 12 ready-made demo profiles to explore the app instantly
- 🔒 No login. Nothing is saved unless the user explicitly clicks "Save Demo Profile"
- 📱 Fully responsive (mobile / tablet / desktop)
- ✅ Unit-tested core logic (BMI, wellness score, risk classification, emergency detection)

---

## Technology Stack

| Layer         | Technology                                  |
|---------------|----------------------------------------------|
| Frontend      | React 18, Vite, Tailwind CSS, Recharts, Axios |
| Backend       | Python 3.10+, FastAPI, Uvicorn, Pydantic      |
| Database      | SQLite (via SQLAlchemy)                       |
| AI / ML       | scikit-learn (RandomForestClassifier), pandas, numpy |
| PDF Reports   | ReportLab                                     |
| Testing       | pytest                                        |

---

## System Architecture

```
┌─────────────────────────┐        HTTP (JSON)        ┌──────────────────────────────┐
│   React + Vite Frontend  │  ───────────────────────▶ │        FastAPI Backend        │
│  (Tailwind, Recharts)    │  ◀─────────────────────── │                                │
│                           │                            │  ┌──────────────────────────┐ │
│  - Landing page           │                            │  │ safety_check.py          │ │
│  - Multi-step form        │                            │  │ (emergency keyword scan) │ │
│  - Dashboard + trackers    │                            │  └──────────────────────────┘ │
│  - PDF download            │                            │  ┌──────────────────────────┐ │
└─────────────────────────┘                            │  │ wellness_logic.py         │ │
                                                          │  │ (BMI, score, rule recs)   │ │
                                                          │  └──────────────────────────┘ │
                                                          │  ┌──────────────────────────┐ │
                                                          │  │ ml_model.py               │ │
                                                          │  │ (scikit-learn prediction) │ │
                                                          │  └──────────────────────────┘ │
                                                          │  ┌──────────────────────────┐ │
                                                          │  │ pdf_report.py (ReportLab) │ │
                                                          │  └──────────────────────────┘ │
                                                          │  ┌──────────────────────────┐ │
                                                          │  │ SQLite (demo profiles)    │ │
                                                          │  └──────────────────────────┘ │
                                                          └──────────────────────────────┘
```

**Request flow for `/api/analyze-profile`:**

`Frontend form submit → Pydantic validation → Emergency symptom check → (if emergency: stop and
return urgent message) → BMI + wellness score + rule-based risk → ML model risk prediction →
combine (higher risk wins) → generate recommendations → return JSON → Dashboard renders`

---

## Folder Structure

```
healthwise-ai/
├── README.md
├── .gitignore
├── backend/
│   ├── requirements.txt
│   ├── run.sh                     # convenience script: uvicorn app.main:app --reload
│   ├── app/
│   │   ├── main.py                # FastAPI app + all endpoints
│   │   ├── models.py              # Pydantic request/response schemas + validation
│   │   ├── database.py            # SQLAlchemy engine/session (SQLite)
│   │   ├── db_models.py           # DemoProfile ORM table
│   │   ├── wellness_logic.py      # BMI, wellness score, rule-based recommendations
│   │   ├── safety_check.py        # Emergency symptom keyword detection
│   │   ├── ml_model.py            # Loads model.pkl, exposes predict_risk()
│   │   ├── pdf_report.py          # ReportLab PDF report builder
│   │   └── demo_data.py           # 12 sample wellness profiles
│   ├── ml/
│   │   ├── train_model.py         # Generates synthetic dataset + trains RandomForest
│   │   ├── dataset.csv            # Generated synthetic training data (1200 rows)
│   │   └── model.pkl              # Trained model + encoder + feature list
│   └── tests/
│       ├── test_bmi.py
│       ├── test_wellness_score.py
│       ├── test_risk_classification.py
│       └── test_safety_check.py
└── frontend/
    ├── package.json
    ├── vite.config.js             # dev server + /api proxy to backend
    ├── tailwind.config.js         # calm blue/green/white theme
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx                # view-based routing (landing/form/dashboard/emergency)
        ├── api.js                 # axios client for all API calls
        ├── index.css
        └── components/
            ├── LandingPage.jsx
            ├── WellnessForm.jsx       # multi-step form orchestrator
            ├── steps/
            │   ├── StepBasicInfo.jsx
            │   ├── StepLifestyle.jsx
            │   ├── StepGoals.jsx
            │   └── StepSymptoms.jsx
            ├── DemoProfilePicker.jsx
            ├── EmergencyAlert.jsx
            ├── Dashboard.jsx
            ├── BMICard.jsx
            ├── WellnessGauge.jsx
            ├── RiskBadge.jsx
            ├── RecommendationCard.jsx
            ├── ProgressChart.jsx
            ├── HabitChecklist.jsx
            ├── WaterTracker.jsx
            ├── SleepTracker.jsx
            ├── ExerciseTracker.jsx
            └── Disclaimer.jsx
```

---

## Setup Instructions

### Prerequisites

- Python 3.10+
- Node.js 18+ and npm
- (optional) a virtual environment tool such as `venv`

### 1. Backend Setup

```bash
cd backend

# (recommended) create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# install dependencies
pip install -r requirements.txt

# train the ML model (generates ml/dataset.csv and ml/model.pkl)
# NOTE: this repo already ships with a pre-trained model.pkl, so this
# step is only needed if you want to regenerate it.
python ml/train_model.py

# run the API server (http://127.0.0.1:8000)
uvicorn app.main:app --reload --port 8000
# or: bash run.sh
```

Visit `http://127.0.0.1:8000/docs` for interactive Swagger API docs.

### 2. Frontend Setup

In a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

Visit `http://127.0.0.1:5173`. The Vite dev server proxies all `/api/*` calls to
`http://127.0.0.1:8000` (configured in `vite.config.js`), so make sure the backend is running.

### 3. Production Build (optional)

```bash
cd frontend
npm run build      # outputs static files to frontend/dist
npm run preview    # preview the production build locally
```

---

## API Endpoint Documentation

Base URL (dev): `http://127.0.0.1:8000`

### `GET /api/health`
Returns API status.
```json
{ "status": "ok", "service": "HealthWise AI API", "version": "1.0.0" }
```

### `POST /api/analyze-profile`
Runs the full safety check + wellness analysis pipeline.

**Request body:** `WellnessProfileRequest` (see `backend/app/models.py`), e.g.:
```json
{
  "name": "Priya Sharma", "age": 25, "gender": "female",
  "height_cm": 162, "weight_kg": 58, "activity_level": "moderate",
  "sleep_hours": 7, "water_intake_liters": 2.2,
  "diet_preference": "vegetarian", "wellness_goal": "better_fitness",
  "lifestyle_concerns": [], "allergies": "", "symptom_description": ""
}
```

**Response (normal case):**
```json
{
  "is_emergency": false,
  "name": "Priya Sharma",
  "bmi": 22.1,
  "bmi_category": "Healthy range",
  "wellness_score": 91,
  "rule_based_risk": "Low",
  "ml_predicted_risk": "Low",
  "ml_confidence": 0.88,
  "final_risk_level": "Low",
  "recommendations": [ { "category": "...", "suggestion": "...", "why": "...", "priority": "Low" } ],
  "disclaimer": "This application provides general wellness information only. ..."
}
```

**Response (emergency case)** — returned instead, with normal analysis skipped:
```json
{
  "is_emergency": true,
  "matched_categories": ["Chest pain", "Difficulty breathing"],
  "message": "This description may indicate a medical emergency. ..."
}
```

### `GET /api/demo-profiles`
Returns the 12 built-in sample profiles.
```json
{ "profiles": [ { "name": "...", "age": 24, "...": "..." }, ... ] }
```

### `POST /api/save-demo-profile`
Same request body as `/api/analyze-profile`. Persists the profile (plus its computed
BMI/score/risk) to the local SQLite database. **Only called when the user explicitly clicks
"Save Demo Profile."**
```json
{ "message": "Demo profile saved successfully.", "id": 1 }
```

### `POST /api/generate-report`
Same request body as `/api/analyze-profile`. Returns a downloadable PDF
(`Content-Type: application/pdf`) summarizing BMI, wellness score, risk level, and all
recommendations with their "why" explanations and the disclaimer.

---

## Dataset Explanation

`backend/ml/train_model.py` generates a **clearly labelled synthetic/demo dataset**
(`dataset.csv`, 1,200 rows) because no reliable, appropriately-licensed public lifestyle-risk
dataset was used for this educational project.

- Features: `age`, `bmi`, `activity_level_score` (0–4), `sleep_hours`, `water_intake_liters`,
  `num_lifestyle_concerns`.
- The synthetic risk label (`Low` / `Moderate` / `High`) is generated from a weighted formula
  that mirrors the same general-wellness logic used in `wellness_logic.py`, plus random noise,
  so the ML model learns a smoothed / generalized version of the rule-based approach.
- A `RandomForestClassifier` (150 trees, max depth 6) is trained on an 80/20 split.
- **This dataset and model are NOT clinically validated real-world data.** They exist purely
  to demonstrate a hybrid rule-based + ML architecture for an educational project.

To regenerate: `python backend/ml/train_model.py` (overwrites `dataset.csv` and `model.pkl`).

---

## Running Tests

```bash
cd backend
pytest tests/ -v
```

Covers:
- `test_bmi.py` – BMI calculation and category boundaries
- `test_wellness_score.py` – wellness score bounds and sensitivity to lifestyle concerns
- `test_risk_classification.py` – rule-based risk banding + ML model predictions
- `test_safety_check.py` – emergency keyword detection across all warning-sign categories

---

## Screenshots

Run the app locally (see [Setup Instructions](#setup-instructions)) to see the landing page,
multi-step wellness form, dashboard, emergency alert, and PDF report in action.

---

## Privacy

- **No login or authentication** is required anywhere in the app.
- Personal information is **not stored** unless the user explicitly clicks **"Save Demo
  Profile"** on the dashboard.
- Only demo data is stored locally in a SQLite file (`backend/healthwise_demo.db`), which is
  created automatically and can be deleted at any time.
- This is a **student prototype**, not a production healthcare system — treat all data
  accordingly.

---

## Limitations

- This is an **educational prototype**, not a certified medical device or clinical tool.
- The wellness score, risk level, and recommendations are based on simplified general
  wellness heuristics and a synthetic-data ML model — **not clinically validated**.
- The emergency symptom check uses simple keyword/pattern matching and **cannot reliably
  detect all possible emergencies** — it is a safety net, not a substitute for professional
  judgment.
- No medications, dosages, supplements, or strict diet plans are ever suggested or should be
  inferred from this app.
- The app does not currently support multi-session historical tracking (the weekly progress
  chart uses demo data for illustration).

---

## Future Enhancements

- Optional historical tracking of saved demo profiles over time (with explicit consent)
- Expanded/validated lifestyle datasets and more sophisticated ML models
- Localization / multi-language support
- Export recommendations to calendar reminders
- Integration with wearable step/sleep data (with clear consent and privacy controls)
- Accessibility audit (screen reader / keyboard navigation improvements)
