"""
Smart Factory AI — Flask application entry point.

Run with:
    cd backend
    pip install -r requirements.txt
    python app.py

Then open http://localhost:5000
Demo logins: admin/admin123, manager/manager123, employee/employee123
"""
import os
from datetime import datetime
from functools import wraps

from flask import Flask, render_template, request, redirect, url_for, session

import sample_data as data
from config import Config
from routes.api import api_bp

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)

app = Flask(
    __name__,
    template_folder=os.path.join(PROJECT_ROOT, "templates"),
    static_folder=os.path.join(PROJECT_ROOT, "static"),
)
app.config.from_object(Config)
app.register_blueprint(api_bp)


# ---------------------------------------------------------------
# Auth helpers
# ---------------------------------------------------------------
def login_required(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        if not session.get("username"):
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapped


# ---------------------------------------------------------------
# Public pages
# ---------------------------------------------------------------
@app.route("/")
def home():
    return render_template("home.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username", "").strip().lower()
        # allow logging in with either the demo username or its @smartfactory.ai email
        username = username.split("@")[0]
        password = request.form.get("password", "")
        user = data.DEMO_USERS.get(username)
        if user and user["password"] == password:
            session["username"] = username
            session["name"] = user["name"]
            session["role"] = user["role"]
            return redirect(url_for("dashboard"))
        return redirect(url_for("login", error=1))
    return render_template("login.html", error=request.args.get("error"))


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


# ---------------------------------------------------------------
# Authenticated dashboard pages
# ---------------------------------------------------------------
@app.route("/dashboard")
@login_required
def dashboard():
    return render_template(
        "dashboard.html",
        active="dashboard",
        kpi=data.KPI,
        alerts=data.ALERTS,
        activities=data.ACTIVITIES,
        today=datetime.now().strftime("%d %b %Y"),
    )


@app.route("/production")
@login_required
def production():
    return render_template(
        "production.html",
        active="production",
        prod=data.PRODUCTION_SUMMARY,
        reports=data.DAILY_REPORTS,
    )


@app.route("/machines")
@login_required
def machines():
    return render_template(
        "machines.html",
        active="machines",
        machines=data.MACHINES,
        predictive=data.PREDICTIVE_ALERTS,
    )


@app.route("/quality")
@login_required
def quality():
    return render_template(
        "quality.html",
        active="quality",
        inspections=data.QUALITY_INSPECTIONS,
    )


@app.route("/inventory")
@login_required
def inventory():
    low_count = sum(1 for i in data.INVENTORY if i["status"] in ("low", "critical"))
    return render_template(
        "inventory.html",
        active="inventory",
        inventory=data.INVENTORY,
        suppliers=data.SUPPLIERS,
        purchase_orders=data.PURCHASE_ORDERS,
        low_count=low_count,
    )


@app.route("/employees")
@login_required
def employees():
    return render_template(
        "employees.html",
        active="employees",
        employees=data.EMPLOYEES,
        leave_requests=data.LEAVE_REQUESTS,
        salary=data.SALARY_OVERVIEW,
    )


@app.route("/analytics")
@login_required
def analytics():
    return render_template("analytics.html", active="analytics")


@app.route("/reports")
@login_required
def reports():
    return render_template("reports.html", active="reports", reports=data.DAILY_REPORTS)


@app.route("/settings")
@login_required
def settings():
    return render_template("settings.html", active="settings")


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
