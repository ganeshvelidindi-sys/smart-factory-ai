/* ============================================================
   CHART.JS FACTORIES — theme-aware, reused across pages
   ============================================================ */
const CHARTS = [];

function cssVar(name){ return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
function chartColors(){
  return {
    primary: cssVar('--primary') || '#2563EB',
    secondary: cssVar('--secondary') || '#10B981',
    amber: cssVar('--amber') || '#F59E0B',
    red: cssVar('--red') || '#EF4444',
    text: cssVar('--text-muted') || '#64748B',
    grid: cssVar('--border') || '#E4E9F2',
    font: "Inter, sans-serif"
  };
}
function baseOptions(extra={}){
  const c = chartColors();
  Chart.defaults.font.family = c.font;
  Chart.defaults.color = c.text;
  return Object.assign({
    responsive:true,
    maintainAspectRatio:false,
    interaction:{ mode:'index', intersect:false },
    plugins:{
      legend:{ display:false, labels:{ usePointStyle:true, boxWidth:8, color:c.text } },
      tooltip:{
        backgroundColor: document.documentElement.getAttribute('data-theme')==='dark' ? '#111A2E' : '#0F172A',
        titleFont:{weight:'600', size:12}, bodyFont:{size:12}, padding:11, cornerRadius:8, displayColors:true, boxPadding:4
      }
    },
    scales:{
      x:{ grid:{ display:false }, ticks:{ color:c.text, font:{size:11} } },
      y:{ grid:{ color:c.grid }, ticks:{ color:c.text, font:{size:11} }, border:{display:false} }
    }
  }, extra);
}
function registerChart(chart, rebuildFn){ CHARTS.push({chart, rebuildFn}); return chart; }
window.addEventListener('sf-theme-change', ()=>{
  CHARTS.forEach(entry=>{ entry.chart.destroy(); });
  CHARTS.length = 0;
  window.__rebuildCharts && window.__rebuildCharts();
});

/* ---------- Production: Target vs Actual (line) ---------- */
function renderProductionTrend(canvasId){
  const d = SF_DATA.productionTrend, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const grad = ctx.getContext('2d').createLinearGradient(0,0,0,240);
  grad.addColorStop(0, c.primary+'33'); grad.addColorStop(1, c.primary+'00');
  const chart = new Chart(ctx, {
    type:'line',
    data:{ labels:d.labels, datasets:[
      { label:'Target', data:d.target, borderColor:c.grid, borderDash:[5,5], borderWidth:2, pointRadius:0, tension:.35 },
      { label:'Actual', data:d.actual, borderColor:c.primary, backgroundColor:grad, borderWidth:2.5, pointRadius:3, pointBackgroundColor:c.primary, fill:true, tension:.35 }
    ]},
    options: baseOptions({ plugins:{ legend:{ display:true, position:'top', align:'end' } } })
  });
  registerChart(chart, ()=>renderProductionTrend(canvasId));
}

/* ---------- Machine status donut ---------- */
function renderMachineStatusDonut(canvasId){
  const d = SF_DATA.machineStatusSummary, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'doughnut',
    data:{ labels:['Running','Idle','Maintenance','Stopped'], datasets:[{
      data:[d.running,d.idle,d.maintenance,d.stopped],
      backgroundColor:[c.secondary,c.primary,c.amber,c.red],
      borderWidth:0, hoverOffset:6
    }]},
    options:{ responsive:true, maintainAspectRatio:false, cutout:'72%',
      plugins:{ legend:{ display:true, position:'bottom', labels:{usePointStyle:true, boxWidth:8, padding:16, color:c.text} } } }
  });
  registerChart(chart, ()=>renderMachineStatusDonut(canvasId));
}

/* ---------- Weekly bar (generic target/actual bar, used in Production page) ---------- */
function renderTargetActualBar(canvasId){
  const d = SF_DATA.productionTrend, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'bar',
    data:{ labels:d.labels, datasets:[
      { label:'Target', data:d.target, backgroundColor:c.grid, borderRadius:6, barPercentage:.55 },
      { label:'Actual', data:d.actual, backgroundColor:c.primary, borderRadius:6, barPercentage:.55 }
    ]},
    options: baseOptions({ plugins:{ legend:{ display:true, position:'top', align:'end' } } })
  });
  registerChart(chart, ()=>renderTargetActualBar(canvasId));
}

/* ---------- Department headcount (Employees page) ---------- */
function renderDepartmentChart(canvasId){
  const d = SF_DATA.departments, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'bar',
    data:{ labels:d.labels, datasets:[{ data:d.values, backgroundColor:[c.primary,c.secondary,c.amber,'#8B5CF6','#EC4899'], borderRadius:8, barPercentage:.55 }]},
    options: baseOptions({ indexAxis:'y', scales:{ x:{grid:{color:c.grid}, ticks:{color:c.text}}, y:{grid:{display:false}, ticks:{color:c.text}} } })
  });
  registerChart(chart, ()=>renderDepartmentChart(canvasId));
}

/* ---------- Analytics: Quality trend (line) ---------- */
function renderQualityTrend(canvasId){
  const d = SF_DATA.analytics.qualityTrend, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'line',
    data:{ labels:d.labels, datasets:[{ label:'Quality Score %', data:d.values, borderColor:c.secondary, backgroundColor:c.secondary+'22', fill:true, tension:.4, pointBackgroundColor:c.secondary, borderWidth:2.5 }]},
    options: baseOptions()
  });
  registerChart(chart, ()=>renderQualityTrend(canvasId));
}

/* ---------- Analytics: Power consumption ---------- */
function renderPowerChart(canvasId){
  const d = SF_DATA.analytics.powerConsumption, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'bar',
    data:{ labels:d.labels, datasets:[{ label:'kWh', data:d.values, backgroundColor:c.amber, borderRadius:6, barPercentage:.5 }]},
    options: baseOptions()
  });
  registerChart(chart, ()=>renderPowerChart(canvasId));
}

/* ---------- Analytics: Profit vs cost ---------- */
function renderProfitChart(canvasId){
  const d = SF_DATA.analytics.profitTrend, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'line',
    data:{ labels:d.labels, datasets:[
      { label:'Revenue (₹L)', data:d.revenue, borderColor:c.primary, backgroundColor:c.primary+'20', fill:true, tension:.35, borderWidth:2.5, pointBackgroundColor:c.primary },
      { label:'Cost (₹L)', data:d.cost, borderColor:c.red, backgroundColor:'transparent', tension:.35, borderWidth:2, pointBackgroundColor:c.red, borderDash:[4,4] }
    ]},
    options: baseOptions({ plugins:{ legend:{ display:true, position:'top', align:'end' } } })
  });
  registerChart(chart, ()=>renderProfitChart(canvasId));
}

/* ---------- Analytics: Production by line (polar/bar) ---------- */
function renderLineOutputChart(canvasId){
  const d = SF_DATA.analytics.productionByLine, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'bar',
    data:{ labels:d.labels, datasets:[{ data:d.values, backgroundColor:[c.primary,c.secondary,c.amber,'#8B5CF6','#EC4899'], borderRadius:8, barPercentage:.55 }]},
    options: baseOptions()
  });
  registerChart(chart, ()=>renderLineOutputChart(canvasId));
}

/* ---------- Reports: generic period chart ---------- */
function renderReportsChart(canvasId){
  const d = SF_DATA.productionTrend, c = chartColors();
  const ctx = document.getElementById(canvasId); if(!ctx) return;
  const chart = new Chart(ctx, {
    type:'bar',
    data:{ labels:d.labels, datasets:[{ label:'Units Produced', data:d.actual, backgroundColor:c.primary, borderRadius:6, barPercentage:.5 }]},
    options: baseOptions()
  });
  registerChart(chart, ()=>renderReportsChart(canvasId));
}
