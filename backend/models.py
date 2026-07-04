"""
SQLAlchemy models — reference schema for production (MySQL) use.

These mirror database/schema.sql. The demo app does NOT require these to
run (it uses sample_data.py instead), but they're ready to use once you
set USE_DATABASE=True in config.py and run the schema against MySQL.

    from flask_sqlalchemy import SQLAlchemy
    db = SQLAlchemy()
    # in app.py: db.init_app(app)
"""

from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class User(db.Model):
    __tablename__ = "users"
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    name = db.Column(db.String(120), nullable=False)
    role = db.Column(db.String(30), nullable=False)  # Administrator / Manager / Employee
    email = db.Column(db.String(120))
    created_at = db.Column(db.DateTime, server_default=db.func.now())


class Machine(db.Model):
    __tablename__ = "machines"
    id = db.Column(db.String(20), primary_key=True)  # e.g. MCH-101
    name = db.Column(db.String(120), nullable=False)
    line = db.Column(db.String(120))
    status = db.Column(db.String(20), default="running")  # running/idle/maintenance/stopped
    health = db.Column(db.Integer, default=100)
    temperature = db.Column(db.Float)
    vibration = db.Column(db.Float)
    power_kw = db.Column(db.Float)
    updated_at = db.Column(db.DateTime, server_default=db.func.now(), onupdate=db.func.now())


class ProductionRecord(db.Model):
    __tablename__ = "production_records"
    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.Date, nullable=False)
    shift = db.Column(db.String(5), nullable=False)
    target = db.Column(db.Integer, nullable=False)
    actual = db.Column(db.Integer, nullable=False)
    rejects = db.Column(db.Integer, default=0)
    efficiency = db.Column(db.Float)


class InventoryItem(db.Model):
    __tablename__ = "inventory_items"
    sku = db.Column(db.String(20), primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    category = db.Column(db.String(60))
    stock = db.Column(db.Float, default=0)
    unit = db.Column(db.String(10))
    reorder_point = db.Column(db.Float, default=0)
    status = db.Column(db.String(20), default="ok")  # ok/low/critical


class Supplier(db.Model):
    __tablename__ = "suppliers"
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    category = db.Column(db.String(60))
    rating = db.Column(db.Float, default=5.0)
    lead_time_days = db.Column(db.Integer)
    status = db.Column(db.String(20), default="active")


class PurchaseOrder(db.Model):
    __tablename__ = "purchase_orders"
    id = db.Column(db.String(20), primary_key=True)  # e.g. PO-2201
    supplier_id = db.Column(db.Integer, db.ForeignKey("suppliers.id"))
    item = db.Column(db.String(150))
    quantity = db.Column(db.Integer)
    status = db.Column(db.String(20), default="pending")  # pending/in-transit/delivered
    eta = db.Column(db.Date)
    supplier = db.relationship("Supplier")


class Employee(db.Model):
    __tablename__ = "employees"
    id = db.Column(db.String(20), primary_key=True)  # e.g. EMP-101
    name = db.Column(db.String(120), nullable=False)
    department = db.Column(db.String(60))
    shift = db.Column(db.String(40))
    status = db.Column(db.String(20), default="present")  # present/absent/leave
    performance = db.Column(db.Integer, default=80)


class QualityInspection(db.Model):
    __tablename__ = "quality_inspections"
    id = db.Column(db.String(20), primary_key=True)  # e.g. QI-3391
    product = db.Column(db.String(150))
    inspected_at = db.Column(db.DateTime, server_default=db.func.now())
    score = db.Column(db.Float)
    result = db.Column(db.String(10))  # pass/fail
    defect = db.Column(db.String(150), nullable=True)
