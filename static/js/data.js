/* ============================================================
   SAMPLE DATA — mirrors backend/sample_data.py
   In production this is replaced by calls to /api/* endpoints.
   ============================================================ */
window.SF_DATA = {

  kpis: {
    todayProduction: { value: 8420, unit:"units", delta: 6.4, up:true },
    monthlyProduction: { value: 214300, unit:"units", delta: 3.1, up:true },
    machinesRunning: { value: 34, total: 40, delta: -2.0, up:false },
    activeWorkers: { value: 186, total: 210, delta: 1.8, up:true },
    inventoryValue: { value: 4.82, unit:"Cr", delta: 2.2, up:true },
    openAlerts: { value: 7, delta: -12.5, up:false }
  },

  productionTrend: {
    labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    target:[7800,7800,7800,7800,7800,6000,4000],
    actual:[7620,8010,7930,8420,8290,5710,3980]
  },

  machineStatusSummary: { running: 34, idle: 4, maintenance: 2, stopped: 0 },

  machines: [
    { id:"MCH-101", name:"CNC Lathe A1", line:"Line 1 — Machining", status:"running", health:92, temp:61, vibration:2.1, power:14.2 },
    { id:"MCH-102", name:"CNC Lathe A2", line:"Line 1 — Machining", status:"running", health:88, temp:64, vibration:2.4, power:13.9 },
    { id:"MCH-103", name:"Hydraulic Press B1", line:"Line 2 — Forming", status:"maintenance", health:54, temp:79, vibration:5.8, power:0.0 },
    { id:"MCH-104", name:"Robotic Welder C1", line:"Line 3 — Assembly", status:"running", health:96, temp:58, vibration:1.6, power:9.4 },
    { id:"MCH-105", name:"Injection Molder D1", line:"Line 2 — Forming", status:"running", health:81, temp:71, vibration:3.2, power:21.6 },
    { id:"MCH-106", name:"Conveyor Line E1", line:"Line 4 — Packaging", status:"idle", health:97, temp:38, vibration:0.4, power:1.1 },
    { id:"MCH-107", name:"CNC Mill A3", line:"Line 1 — Machining", status:"running", health:74, temp:69, vibration:3.9, power:15.1 },
    { id:"MCH-108", name:"Paint Booth F1", line:"Line 5 — Finishing", status:"stopped", health:41, temp:33, vibration:0.0, power:0.0 },
    { id:"MCH-109", name:"Robotic Arm C2", line:"Line 3 — Assembly", status:"running", health:90, temp:57, vibration:1.9, power:8.7 }
  ],

  predictiveAlerts: [
    { machine:"Hydraulic Press B1", id:"MCH-103", risk:"High", msg:"Bearing vibration trending 34% above baseline — failure predicted within 48–72 hrs.", eta:"2 days" },
    { machine:"Paint Booth F1", id:"MCH-108", risk:"High", msg:"Compressor pressure irregular, 3 stalls this week — inspect valve assembly.", eta:"Immediate" },
    { machine:"CNC Mill A3", id:"MCH-107", risk:"Medium", msg:"Spindle temperature drifting upward over last 6 shifts.", eta:"7 days" },
    { machine:"Injection Molder D1", id:"MCH-105", risk:"Low", msg:"Scheduled preventive maintenance due soon.", eta:"14 days" }
  ],

  productionOrders: {
    total: 480, completed: 402, pending: 61, rejected: 17, efficiency: 91.4
  },

  dailyProductionReports: [
    { date:"2026-06-28", shift:"A", target:2600, actual:2540, rejects:22, efficiency:97.7 },
    { date:"2026-06-28", shift:"B", target:2600, actual:2610, rejects:14, efficiency:100.4 },
    { date:"2026-06-29", shift:"A", target:2600, actual:2390, rejects:31, efficiency:91.9 },
    { date:"2026-06-29", shift:"B", target:2600, actual:2580, rejects:18, efficiency:99.2 },
    { date:"2026-06-30", shift:"A", target:2600, actual:2611, rejects:9, efficiency:100.4 },
    { date:"2026-06-30", shift:"B", target:2600, actual:2470, rejects:26, efficiency:95.0 }
  ],

  qualityInspections: [
    { id:"QI-3391", product:"Gear Housing GX-12", date:"2026-07-03 14:22", score:97.2, result:"pass" },
    { id:"QI-3390", product:"Bracket Assembly BR-7", date:"2026-07-03 13:58", score:64.5, result:"fail", defect:"Surface crack detected" },
    { id:"QI-3389", product:"Piston Ring PR-45", date:"2026-07-03 13:41", score:99.1, result:"pass" },
    { id:"QI-3388", product:"Valve Cover VC-9", date:"2026-07-03 12:17", score:88.4, result:"pass" },
    { id:"QI-3387", product:"Gear Housing GX-12", date:"2026-07-03 11:52", score:52.0, result:"fail", defect:"Dimensional deviation" },
    { id:"QI-3386", product:"Bracket Assembly BR-7", date:"2026-07-03 11:20", score:95.6, result:"pass" }
  ],

  inventory: [
    { sku:"RM-1001", name:"Cold Rolled Steel Sheet", category:"Raw Metal", stock:1240, unit:"kg", reorder:800, status:"ok" },
    { sku:"RM-1002", name:"Aluminium Alloy Rod 6061", category:"Raw Metal", stock:210, unit:"kg", reorder:500, status:"low" },
    { sku:"RM-1003", name:"Industrial Lubricant Oil", category:"Consumable", stock:64, unit:"L", reorder:100, status:"low" },
    { sku:"RM-1004", name:"Polymer Resin Granules", category:"Raw Material", stock:3400, unit:"kg", reorder:1200, status:"ok" },
    { sku:"RM-1005", name:"Welding Electrodes", category:"Consumable", stock:920, unit:"pcs", reorder:400, status:"ok" },
    { sku:"RM-1006", name:"Ball Bearings 6204", category:"Component", stock:38, unit:"pcs", reorder:250, status:"critical" },
    { sku:"RM-1007", name:"Copper Wiring Coil", category:"Raw Material", stock:560, unit:"m", reorder:300, status:"ok" }
  ],

  suppliers: [
    { name:"Bharat Steel Traders", category:"Raw Metal", rating:4.6, leadTime:"3 days", status:"active" },
    { name:"Prakash Polymers Pvt Ltd", category:"Raw Material", rating:4.2, leadTime:"5 days", status:"active" },
    { name:"Shree Bearings Co.", category:"Component", rating:3.9, leadTime:"7 days", status:"delayed" },
    { name:"Om Industrial Supplies", category:"Consumable", rating:4.7, leadTime:"2 days", status:"active" }
  ],

  purchaseOrders: [
    { id:"PO-2201", supplier:"Shree Bearings Co.", item:"Ball Bearings 6204", qty:500, status:"pending", eta:"2026-07-08" },
    { id:"PO-2200", supplier:"Bharat Steel Traders", item:"Cold Rolled Steel Sheet", qty:2000, status:"in-transit", eta:"2026-07-06" },
    { id:"PO-2199", supplier:"Om Industrial Supplies", item:"Industrial Lubricant Oil", qty:200, status:"delivered", eta:"2026-07-02" },
    { id:"PO-2198", supplier:"Prakash Polymers Pvt Ltd", item:"Polymer Resin Granules", qty:1500, status:"delivered", eta:"2026-06-29" }
  ],

  employees: [
    { id:"EMP-101", name:"Ramesh Kulkarni", dept:"Machining", shift:"A (6AM–2PM)", status:"present", performance:94 },
    { id:"EMP-102", name:"Sunita Patil", dept:"Assembly", shift:"B (2PM–10PM)", status:"present", performance:88 },
    { id:"EMP-103", name:"Vikram Shah", dept:"Quality", shift:"A (6AM–2PM)", status:"leave", performance:91 },
    { id:"EMP-104", name:"Anjali Deshmukh", dept:"Packaging", shift:"C (10PM–6AM)", status:"present", performance:79 },
    { id:"EMP-105", name:"Manoj Verma", dept:"Machining", shift:"B (2PM–10PM)", status:"absent", performance:65 },
    { id:"EMP-106", name:"Priya Nair", dept:"Assembly", shift:"A (6AM–2PM)", status:"present", performance:97 }
  ],

  departments: { labels:["Machining","Assembly","Quality","Packaging","Maintenance"], values:[52,48,20,34,16] },

  leaveRequests: [
    { emp:"Vikram Shah", type:"Sick Leave", from:"2026-07-03", to:"2026-07-05", status:"approved" },
    { emp:"Manoj Verma", type:"Casual Leave", from:"2026-07-06", to:"2026-07-06", status:"pending" },
    { emp:"Anjali Deshmukh", type:"Earned Leave", from:"2026-07-10", to:"2026-07-14", status:"pending" }
  ],

  salaryOverview: [
    { dept:"Machining", headcount:52, avgSalary:28500, totalCost:1482000 },
    { dept:"Assembly", headcount:48, avgSalary:26200, totalCost:1257600 },
    { dept:"Quality", headcount:20, avgSalary:31200, totalCost:624000 },
    { dept:"Packaging", headcount:34, avgSalary:22800, totalCost:775200 },
    { dept:"Maintenance", headcount:16, avgSalary:33500, totalCost:536000 }
  ],

  analytics: {
    powerConsumption: { labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], values:[412,438,405,460,451,320,210] },
    qualityTrend: { labels:["Jan","Feb","Mar","Apr","May","Jun"], values:[94.1,95.0,93.8,96.2,95.7,96.9] },
    profitTrend: { labels:["Jan","Feb","Mar","Apr","May","Jun"], revenue:[38,41,39,45,47,52], cost:[29,31,30,33,34,36] },
    productionByLine: { labels:["Line 1","Line 2","Line 3","Line 4","Line 5"], values:[3200,2650,2980,1870,1420] }
  },

  alerts: [
    { level:"critical", title:"Machine failure risk — Hydraulic Press B1", time:"12 min ago", icon:"fa-triangle-exclamation" },
    { level:"warning", title:"Low stock — Ball Bearings 6204 (38 pcs left)", time:"48 min ago", icon:"fa-box" },
    { level:"warning", title:"Quality rejection rate up 4.2% on Line 2", time:"1 hr ago", icon:"fa-chart-line" },
    { level:"info", title:"Purchase order PO-2200 shipped", time:"3 hrs ago", icon:"fa-truck" },
    { level:"critical", title:"Paint Booth F1 stopped unexpectedly", time:"5 hrs ago", icon:"fa-power-off" }
  ],

  activities: [
    { user:"Ramesh Kulkarni", action:"marked Production Order #4821 as complete", time:"6 min ago", icon:"fa-check", color:"green" },
    { user:"System AI", action:"flagged predictive maintenance alert for MCH-103", time:"12 min ago", icon:"fa-robot", color:"blue" },
    { user:"Vikram Shah", action:"logged quality inspection QI-3391 — Pass (97.2%)", time:"25 min ago", icon:"fa-magnifying-glass", color:"green" },
    { user:"Sunita Patil", action:"updated shift schedule for Assembly — Line 3", time:"1 hr ago", icon:"fa-users", color:"amber" },
    { user:"System", action:"generated Daily Production Report — 30 Jun 2026", time:"2 hrs ago", icon:"fa-file", color:"blue" }
  ],

  notifications: [
    { title:"Predictive alert: Hydraulic Press B1", sub:"High failure risk detected by AI model", time:"12m", icon:"fa-brain", color:"red" },
    { title:"Low stock alert", sub:"Ball Bearings 6204 below reorder point", time:"48m", icon:"fa-box", color:"amber" },
    { title:"Report ready", sub:"Weekly production report generated", time:"2h", icon:"fa-file-lines", color:"blue" },
    { title:"New employee onboarded", sub:"Priya Nair added to Assembly — Line 1", time:"5h", icon:"fa-user-plus", color:"green" }
  ]
};
