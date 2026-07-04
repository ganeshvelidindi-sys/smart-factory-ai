-- ============================================================
-- SMART FACTORY AI — MySQL Schema
-- ============================================================
-- This is the production schema referenced by backend/models.py.
-- The demo app itself runs on in-memory sample data (backend/sample_data.py)
-- so it works with zero setup. To use real MySQL:
--
--   mysql -u root -p < database/schema.sql
--   (then set USE_DATABASE=true in backend/config.py or via env var)
-- ============================================================

CREATE DATABASE IF NOT EXISTS smart_factory_ai
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smart_factory_ai;

-- ---------- users ----------
CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(120) NOT NULL,
  role          VARCHAR(30) NOT NULL,          -- Administrator / Manager / Employee
  email         VARCHAR(120),
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- machines ----------
CREATE TABLE IF NOT EXISTS machines (
  id          VARCHAR(20) PRIMARY KEY,          -- e.g. MCH-101
  name        VARCHAR(120) NOT NULL,
  line        VARCHAR(120),
  status      VARCHAR(20) DEFAULT 'running',    -- running/idle/maintenance/stopped
  health      INT DEFAULT 100,
  temperature FLOAT,
  vibration   FLOAT,
  power_kw    FLOAT,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- production records ----------
CREATE TABLE IF NOT EXISTS production_records (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  record_date DATE NOT NULL,
  shift       VARCHAR(5) NOT NULL,
  target      INT NOT NULL,
  actual      INT NOT NULL,
  rejects     INT DEFAULT 0,
  efficiency  FLOAT
) ENGINE=InnoDB;

-- ---------- inventory ----------
CREATE TABLE IF NOT EXISTS inventory_items (
  sku           VARCHAR(20) PRIMARY KEY,
  name          VARCHAR(150) NOT NULL,
  category      VARCHAR(60),
  stock         FLOAT DEFAULT 0,
  unit          VARCHAR(10),
  reorder_point FLOAT DEFAULT 0,
  status        VARCHAR(20) DEFAULT 'ok'        -- ok/low/critical
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS suppliers (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(150) NOT NULL,
  category      VARCHAR(60),
  rating        FLOAT DEFAULT 5.0,
  lead_time_days INT,
  status        VARCHAR(20) DEFAULT 'active'
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS purchase_orders (
  id           VARCHAR(20) PRIMARY KEY,          -- e.g. PO-2201
  supplier_id  INT,
  item         VARCHAR(150),
  quantity     INT,
  status       VARCHAR(20) DEFAULT 'pending',    -- pending/in-transit/delivered
  eta          DATE,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
) ENGINE=InnoDB;

-- ---------- employees ----------
CREATE TABLE IF NOT EXISTS employees (
  id          VARCHAR(20) PRIMARY KEY,           -- e.g. EMP-101
  name        VARCHAR(120) NOT NULL,
  department  VARCHAR(60),
  shift       VARCHAR(40),
  status      VARCHAR(20) DEFAULT 'present',     -- present/absent/leave
  performance INT DEFAULT 80
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS leave_requests (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  employee_id VARCHAR(20),
  leave_type  VARCHAR(40),
  from_date   DATE,
  to_date     DATE,
  status      VARCHAR(20) DEFAULT 'pending',      -- pending/approved/rejected
  FOREIGN KEY (employee_id) REFERENCES employees(id)
) ENGINE=InnoDB;

-- ---------- quality inspections ----------
CREATE TABLE IF NOT EXISTS quality_inspections (
  id           VARCHAR(20) PRIMARY KEY,           -- e.g. QI-3391
  product      VARCHAR(150),
  inspected_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  score        FLOAT,
  result       VARCHAR(10),                       -- pass/fail
  defect       VARCHAR(150)
) ENGINE=InnoDB;

-- ============================================================
-- SAMPLE SEED DATA
-- ============================================================

INSERT INTO users (username, password_hash, name, role, email) VALUES
('admin', 'admin123', 'Admin User', 'Administrator', 'admin@smartfactory.ai'),
('manager', 'manager123', 'Priya Sharma', 'Manager', 'manager@smartfactory.ai'),
('employee', 'employee123', 'Ramesh Kulkarni', 'Employee', 'employee@smartfactory.ai')
ON DUPLICATE KEY UPDATE username=username;
-- NOTE: passwords above are plain text placeholders for the demo only.
-- In production, hash passwords (e.g. with werkzeug.security.generate_password_hash)
-- before inserting, and update backend/app.py to check_password_hash on login.

INSERT INTO machines (id, name, line, status, health, temperature, vibration, power_kw) VALUES
('MCH-101','CNC Lathe A1','Line 1 — Machining','running',92,61,2.1,14.2),
('MCH-102','CNC Lathe A2','Line 1 — Machining','running',88,64,2.4,13.9),
('MCH-103','Hydraulic Press B1','Line 2 — Forming','maintenance',54,79,5.8,0.0),
('MCH-104','Robotic Welder C1','Line 3 — Assembly','running',96,58,1.6,9.4),
('MCH-105','Injection Molder D1','Line 2 — Forming','running',81,71,3.2,21.6),
('MCH-106','Conveyor Line E1','Line 4 — Packaging','idle',97,38,0.4,1.1),
('MCH-107','CNC Mill A3','Line 1 — Machining','running',74,69,3.9,15.1),
('MCH-108','Paint Booth F1','Line 5 — Finishing','stopped',41,33,0.0,0.0),
('MCH-109','Robotic Arm C2','Line 3 — Assembly','running',90,57,1.9,8.7)
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO production_records (record_date, shift, target, actual, rejects, efficiency) VALUES
('2026-06-28','A',2600,2540,22,97.7),
('2026-06-28','B',2600,2610,14,100.4),
('2026-06-29','A',2600,2390,31,91.9),
('2026-06-29','B',2600,2580,18,99.2),
('2026-06-30','A',2600,2611,9,100.4),
('2026-06-30','B',2600,2470,26,95.0);

INSERT INTO inventory_items (sku, name, category, stock, unit, reorder_point, status) VALUES
('RM-1001','Cold Rolled Steel Sheet','Raw Metal',1240,'kg',800,'ok'),
('RM-1002','Aluminium Alloy Rod 6061','Raw Metal',210,'kg',500,'low'),
('RM-1003','Industrial Lubricant Oil','Consumable',64,'L',100,'low'),
('RM-1004','Polymer Resin Granules','Raw Material',3400,'kg',1200,'ok'),
('RM-1005','Welding Electrodes','Consumable',920,'pcs',400,'ok'),
('RM-1006','Ball Bearings 6204','Component',38,'pcs',250,'critical'),
('RM-1007','Copper Wiring Coil','Raw Material',560,'m',300,'ok')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO suppliers (name, category, rating, lead_time_days, status) VALUES
('Bharat Steel Traders','Raw Metal',4.6,3,'active'),
('Prakash Polymers Pvt Ltd','Raw Material',4.2,5,'active'),
('Shree Bearings Co.','Component',3.9,7,'delayed'),
('Om Industrial Supplies','Consumable',4.7,2,'active');

INSERT INTO purchase_orders (id, supplier_id, item, quantity, status, eta) VALUES
('PO-2201',3,'Ball Bearings 6204',500,'pending','2026-07-08'),
('PO-2200',1,'Cold Rolled Steel Sheet',2000,'in-transit','2026-07-06'),
('PO-2199',4,'Industrial Lubricant Oil',200,'delivered','2026-07-02'),
('PO-2198',2,'Polymer Resin Granules',1500,'delivered','2026-06-29')
ON DUPLICATE KEY UPDATE item=VALUES(item);

INSERT INTO employees (id, name, department, shift, status, performance) VALUES
('EMP-101','Ramesh Kulkarni','Machining','A (6AM-2PM)','present',94),
('EMP-102','Sunita Patil','Assembly','B (2PM-10PM)','present',88),
('EMP-103','Vikram Shah','Quality','A (6AM-2PM)','leave',91),
('EMP-104','Anjali Deshmukh','Packaging','C (10PM-6AM)','present',79),
('EMP-105','Manoj Verma','Machining','B (2PM-10PM)','absent',65),
('EMP-106','Priya Nair','Assembly','A (6AM-2PM)','present',97)
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO leave_requests (employee_id, leave_type, from_date, to_date, status) VALUES
('EMP-103','Sick Leave','2026-07-03','2026-07-05','approved'),
('EMP-105','Casual Leave','2026-07-06','2026-07-06','pending'),
('EMP-104','Earned Leave','2026-07-10','2026-07-14','pending');

INSERT INTO quality_inspections (id, product, inspected_at, score, result, defect) VALUES
('QI-3391','Gear Housing GX-12','2026-07-03 14:22:00',97.2,'pass',NULL),
('QI-3390','Bracket Assembly BR-7','2026-07-03 13:58:00',64.5,'fail','Surface crack'),
('QI-3389','Piston Ring PR-45','2026-07-03 13:41:00',99.1,'pass',NULL),
('QI-3388','Valve Cover VC-9','2026-07-03 12:17:00',88.4,'pass',NULL),
('QI-3387','Gear Housing GX-12','2026-07-03 11:52:00',52.0,'fail','Dimensional deviation'),
('QI-3386','Bracket Assembly BR-7','2026-07-03 11:20:00',95.6,'pass',NULL)
ON DUPLICATE KEY UPDATE product=VALUES(product);
