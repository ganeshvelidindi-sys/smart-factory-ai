# 🏭 Smart Factory AI — Industry 4.0 & 5.0 Platform

A full-stack smart factory management platform built for the **MSME Hackathon — Industry 4.0 & 5.0**. It helps small and mid-sized manufacturers digitize production monitoring, machine health, AI quality inspection, inventory, workforce management, analytics and reporting — all in one dashboard.

---

## ⚡ Quick Start (zero setup required)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Open **http://localhost:5000** in your browser.

**Demo logins** (shown on the login screen too):

| Role      | Username   | Password     |
|-----------|------------|--------------|
| Admin     | `admin`    | `admin123`   |
| Manager   | `manager`  | `manager123` |
| Employee  | `employee` | `employee123`|

The app runs entirely on realistic **in-memory sample data** (`backend/sample_data.py`) — no database installation needed to demo it. A full MySQL schema is included for production use (see below).

---

## ✨ Features

- **Home** — hero, live "factory pulse" visualization, features, Industry 4.0 vs 5.0 breakdown, benefits, how-it-works, testimonials, pricing, FAQ, contact form
- **Login** — Admin / Manager / Employee roles, forgot-password modal, remember me
- **Dashboard** — KPI cards, production chart, machine status donut, live alerts, recent activity
- **Production Monitoring** — orders, target vs actual chart, daily/shift reports
- **Machine Monitoring** — per-machine health rings, temperature/vibration/power, AI predictive maintenance alerts
- **Quality Inspection** — upload a product image and run a simulated AI defect-detection scan (pass/fail + score)
- **Inventory** — stock levels with reorder alerts, suppliers, purchase orders
- **Employee Management** — attendance, shifts, department chart, leave requests, salary overview
- **Analytics** — quality trend, power consumption, revenue vs cost, output by line
- **Reports** — period filters, real **Excel export** (via SheetJS) and **PDF export** (via browser print)
- **Settings** — profile, notifications, dark/light theme, language, security
- **AI Assistant widget** — floating chat available on every dashboard page, answers questions about machine health, inventory, quality and forecasts
- **Dark / Light mode**, fully responsive (mobile / tablet / desktop), glassmorphism + card-based UI

---

## 🗂 Folder Structure

```
smart-factory-ai/
├── backend/                 # Flask application
│   ├── app.py                # Routes, session auth, app entry point
│   ├── config.py             # App config (secret key, optional MySQL URI)
│   ├── models.py             # SQLAlchemy models (for production MySQL use)
│   ├── sample_data.py         # In-memory demo data (drives the app by default)
│   ├── requirements.txt
│   └── routes/
│       └── api.py            # REST API blueprint (/api/*)
├── templates/                # Jinja2 templates (server-rendered HTML)
│   ├── base_dashboard.html    # Shared sidebar/topbar/AI-assistant shell
│   ├── home.html / login.html
│   └── dashboard.html, production.html, machines.html, quality.html,
│       inventory.html, employees.html, analytics.html, reports.html, settings.html
├── static/
│   ├── css/                  # style.css (design system), home.css, dashboard.css, auth.css
│   ├── js/                   # data.js (sample data mirror), main.js, dashboard.js, charts.js
│   └── assets/               # drop real logo/photos here if desired
└── database/
    └── schema.sql            # Full MySQL schema + seed data for production use
```

---

## 🧱 Tech Stack

**Frontend:** HTML5, CSS3 (custom design system, no framework lock-in), vanilla JavaScript, Chart.js, Font Awesome 6, AOS scroll animations, SheetJS (Excel export)
**Backend:** Python 3, Flask, Jinja2 templating, session-based auth
**Database:** MySQL (schema provided) — demo runs on in-memory sample data
**AI features:** Simulated predictive-maintenance and defect-detection logic with a stable API contract (`/api/quality/inspect`, `/api/ai/assistant`), ready to be swapped for real trained models

---

## 🔌 REST API

All endpoints return JSON and are mounted at `/api`:

| Method | Endpoint                | Description                          |
|--------|--------------------------|---------------------------------------|
| GET    | `/api/production`        | Production summary + daily reports    |
| GET    | `/api/machines`          | Machine list + predictive alerts      |
| GET    | `/api/inventory`         | Stock, suppliers, purchase orders     |
| GET    | `/api/employees`         | Employees, leave requests, salary     |
| GET    | `/api/analytics`         | KPIs + quality inspection history     |
| GET    | `/api/reports?period=`   | Reports for a given period            |
| POST   | `/api/quality/inspect`   | Simulated AI defect-detection result  |
| POST   | `/api/ai/assistant`      | AI assistant reply (`{"message": "..."}`)|

---

## 🗄 Connecting Real MySQL (optional, for production)

1. Create the database and tables:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
2. Set environment variables (or edit `backend/config.py`):
   ```bash
   export USE_DATABASE=true
   export MYSQL_USER=root
   export MYSQL_PASSWORD=yourpassword
   export MYSQL_HOST=localhost
   export MYSQL_DB=smart_factory_ai
   ```
3. Wire up `backend/models.py` (SQLAlchemy models are already defined) inside `app.py` routes in place of `sample_data.py` calls, and hash passwords with `werkzeug.security.generate_password_hash` instead of the plaintext demo values.

---

## 📱 Responsive Design

Every page adapts across mobile, tablet and desktop breakpoints — collapsible sidebar, mobile drawer navigation, stacking grids, and a touch-friendly AI assistant panel.

Built for the **MSME Industry 4.0 & 5.0 Hackathon**. 🚀
