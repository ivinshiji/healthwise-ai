"""
pdf_report.py
-------------
Generates a downloadable PDF wellness report using ReportLab, given a
user's profile and analysis result. The report is a plain-language summary
for personal/educational use and always includes the disclaimer.
"""

import io
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)

DISCLAIMER_TEXT = (
    "This application provides general wellness information only. It is not a "
    "medical diagnosis, treatment plan, or substitute for professional medical advice."
)


def build_pdf_report(profile: dict, analysis: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer, pagesize=A4,
        topMargin=20 * mm, bottomMargin=20 * mm, leftMargin=18 * mm, rightMargin=18 * mm,
    )
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "TitleBlue", parent=styles["Title"], textColor=colors.HexColor("#1E6091")
    )
    heading_style = ParagraphStyle(
        "HeadingGreen", parent=styles["Heading2"], textColor=colors.HexColor("#2E8B57"),
        spaceBefore=12, spaceAfter=6,
    )
    normal = styles["Normal"]
    small_italic = ParagraphStyle("SmallItalic", parent=styles["Italic"], fontSize=9)

    elements = []
    elements.append(Paragraph("HealthWise AI – Personal Wellness Report", title_style))
    elements.append(Spacer(1, 6))
    elements.append(Paragraph(f"Prepared for: {profile.get('name', 'User')}", normal))
    elements.append(Spacer(1, 10))
    elements.append(HRFlowable(width="100%", color=colors.HexColor("#CCE3F0")))
    elements.append(Spacer(1, 10))

    # --- Summary table ---
    elements.append(Paragraph("Wellness Summary", heading_style))
    summary_data = [
        ["BMI", f"{analysis['bmi']} ({analysis['bmi_category']})"],
        ["Wellness Score", f"{analysis['wellness_score']} / 100"],
        ["Lifestyle Risk Level", analysis['final_risk_level']],
    ]
    table = Table(summary_data, colWidths=[180, 260])
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#F0F7FB")),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#B8D8E8")),
        ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
        ("PADDING", (0, 0), (-1, -1), 6),
    ]))
    elements.append(table)
    elements.append(Spacer(1, 10))

    # --- Recommendations ---
    elements.append(Paragraph("Personalized Recommendations", heading_style))
    for rec in analysis.get("recommendations", []):
        elements.append(Paragraph(
            f"<b>{rec['category']}</b> — Priority: {rec['priority']}", normal
        ))
        elements.append(Paragraph(f"Suggestion: {rec['suggestion']}", normal))
        elements.append(Paragraph(f"<i>Why this was suggested:</i> {rec['why']}", small_italic))
        elements.append(Spacer(1, 8))

    elements.append(Spacer(1, 6))
    elements.append(HRFlowable(width="100%", color=colors.HexColor("#CCE3F0")))
    elements.append(Spacer(1, 8))
    elements.append(Paragraph("Disclaimer", heading_style))
    elements.append(Paragraph(DISCLAIMER_TEXT, small_italic))
    elements.append(Spacer(1, 4))
    elements.append(Paragraph(
        "Privacy note: This is a student prototype. This report was generated on-demand "
        "and no personal data is stored unless you explicitly chose to save a demo profile.",
        small_italic
    ))

    doc.build(elements)
    buffer.seek(0)
    return buffer.read()
