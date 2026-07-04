"""
REST API blueprint — JSON endpoints for the Smart Factory AI platform.

All endpoints are read-only sample data for the hackathon demo, mirroring
what a real deployment would serve from MySQL. Mount at /api in app.py.
"""
import random
from datetime import datetime
from flask import Blueprint, jsonify, request

import sample_data as data

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.get("/production")
def api_production():
    return jsonify({"summary": data.PRODUCTION_SUMMARY, "daily_reports": data.DAILY_REPORTS})


@api_bp.get("/machines")
def api_machines():
    return jsonify({"machines": data.MACHINES, "predictive_alerts": data.PREDICTIVE_ALERTS})


@api_bp.get("/inventory")
def api_inventory():
    return jsonify({
        "items": data.INVENTORY,
        "suppliers": data.SUPPLIERS,
        "purchase_orders": data.PURCHASE_ORDERS,
    })


@api_bp.get("/employees")
def api_employees():
    return jsonify({
        "employees": data.EMPLOYEES,
        "leave_requests": data.LEAVE_REQUESTS,
        "salary_overview": data.SALARY_OVERVIEW,
    })


@api_bp.get("/analytics")
def api_analytics():
    return jsonify({
        "kpi": data.KPI,
        "quality_inspections": data.QUALITY_INSPECTIONS,
    })


@api_bp.get("/reports")
def api_reports():
    period = request.args.get("period", "daily")
    return jsonify({"period": period, "reports": data.DAILY_REPORTS})


@api_bp.post("/quality/inspect")
def api_quality_inspect():
    """Simulated AI defect-detection inference endpoint.

    In production this would run a trained CV model against the uploaded
    image. Here it returns a plausible, randomized pass/fail result so the
    front end (and any external client) can integrate against a stable
    contract from day one.
    """
    score = round(random.uniform(70, 99.5), 1)
    passed = score >= 80
    defects = ["Surface crack", "Dimensional deviation", "Discoloration", "Edge burr"]
    return jsonify({
        "inspection_id": f"QI-{random.randint(4000,4999)}",
        "timestamp": datetime.utcnow().isoformat(),
        "score": score,
        "result": "pass" if passed else "fail",
        "defect": None if passed else random.choice(defects),
    })


@api_bp.post("/ai/assistant")
def api_ai_assistant():
    """Simple rule-based AI assistant reply (keyword matched)."""
    message = (request.json or {}).get("message", "").lower()
    responses = [
        (["machine", "fail", "predict"], "Hydraulic Press B1 shows a high probability of bearing failure within 48-72 hours based on current vibration trends."),
        (["inventory", "stock", "material"], "3 items are below reorder point, including Ball Bearings 6204 which is critically low at 38 pcs."),
        (["quality", "defect", "reject"], "Quality score today is averaging 89.4%. Line 2 has a higher rejection rate than usual."),
        (["production", "output", "forecast"], "Forecasted output for tomorrow is approximately 8,650 units, +2.7% vs today."),
        (["power", "energy"], "Power usage peaked Thursday at 460 kWh, mainly from Injection Molder D1."),
    ]
    reply = next((r for keys, r in responses if any(k in message for k in keys)), "I can help with machine health, inventory, quality trends, or production forecasts — what would you like to check?")
    return jsonify({"reply": reply})
