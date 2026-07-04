/* ============================================================
   DASHBOARD SHELL BEHAVIOR
   ============================================================ */

/* ---------- sidebar collapse (desktop) + drawer (mobile) ---------- */
function initSidebar(){
  const body = document.body;
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const mobileBtn = document.getElementById('sidebar-mobile-btn');
  const overlay = document.getElementById('sb-overlay');

  const savedCollapsed = safeStorage.get('sf-sidebar-collapsed');
  if(savedCollapsed === '1' && window.innerWidth > 900) body.classList.add('sidebar-collapsed');

  collapseBtn?.addEventListener('click', ()=>{
    body.classList.toggle('sidebar-collapsed');
    safeStorage.set('sf-sidebar-collapsed', body.classList.contains('sidebar-collapsed') ? '1':'0');
  });
  mobileBtn?.addEventListener('click', ()=>{
    body.classList.add('sidebar-open');
    overlay?.classList.add('active');
  });
  overlay?.addEventListener('click', ()=>{
    body.classList.remove('sidebar-open');
    overlay.classList.remove('active');
  });
}

/* ---------- populate notification dropdown from sample data ---------- */
function renderNotifications(){
  const list = document.getElementById('notif-list');
  if(!list || !window.SF_DATA) return;
  const colorMap = { red:'var(--red-100)', amber:'var(--amber-100)', blue:'var(--primary-100)', green:'var(--secondary-100)' };
  const textMap = { red:'#B91C1C', amber:'#B45309', blue:'#1D4ED8', green:'#047857' };
  list.innerHTML = window.SF_DATA.notifications.map(n=>`
    <a class="dd-item" href="#">
      <div class="dd-ico" style="background:${colorMap[n.color]};color:${textMap[n.color]}"><i class="fa-solid ${n.icon}"></i></div>
      <div>
        <div class="dd-title">${n.title}</div>
        <div class="dd-sub">${n.sub}</div>
        <div class="dd-time">${n.time} ago</div>
      </div>
    </a>`).join('');
  const badge = document.getElementById('notif-count');
  if(badge) badge.textContent = window.SF_DATA.notifications.length;
}

/* ============================================================
   AI ASSISTANT WIDGET
   ============================================================ */
const AI_RESPONSES = [
  { keys:['machine','fail','failure','predict'], reply:"Based on current vibration and temperature trends, <b>Hydraulic Press B1</b> has a high probability of bearing failure within 48–72 hours. I'd recommend scheduling maintenance today to avoid unplanned downtime." },
  { keys:['inventory','stock','material'], reply:"3 items are below reorder point: Aluminium Alloy Rod (210kg), Industrial Lubricant Oil (64L), and Ball Bearings 6204 (38 pcs — critical). I can draft purchase orders for these if you'd like." },
  { keys:['quality','defect','reject'], reply:"Quality score today is averaging 89.4%. Line 2 is showing a higher rejection rate (4.2% above baseline) — mostly surface-crack defects on Bracket Assembly BR-7. Want me to flag this line for inspection?" },
  { keys:['production','output','forecast'], reply:"Forecasted output for tomorrow is <b>8,650 units</b> (+2.7% vs today), assuming current line efficiency holds. Line 1 and Line 3 are trending above target." },
  { keys:['power','energy','consumption'], reply:"Power usage this week peaked on Thursday at 460 kWh. Injection Molder D1 is your highest energy consumer — consider shifting non-critical loads to Line 4's off-peak hours." },
  { keys:['employee','worker','attendance','staff'], reply:"Attendance today is 186/210 (88.6%). Manoj Verma is marked absent and Vikram Shah is on approved sick leave through July 5." },
  { keys:['hello','hi','hey'], reply:"Hello! I'm your factory AI assistant. I can help with machine health, production forecasts, inventory, quality trends, or staffing — what would you like to check?" }
];
function aiReplyFor(msg){
  const lower = msg.toLowerCase();
  const found = AI_RESPONSES.find(r => r.keys.some(k=>lower.includes(k)));
  return found ? found.reply : "I've noted that. For a demo response try asking about <b>machine health</b>, <b>inventory</b>, <b>quality</b>, <b>production forecast</b>, <b>power usage</b>, or <b>attendance</b>.";
}
function addAIMessage(text, who='bot'){
  const wrap = document.getElementById('ai-msgs');
  if(!wrap) return;
  const el = document.createElement('div');
  el.className = 'ai-msg ' + who;
  el.innerHTML = text;
  wrap.appendChild(el);
  wrap.scrollTop = wrap.scrollHeight;
}
function initAIAssistant(){
  const fab = document.getElementById('ai-fab');
  const panel = document.getElementById('ai-panel');
  const closeBtn = document.getElementById('ai-close');
  const input = document.getElementById('ai-input');
  const sendBtn = document.getElementById('ai-send');
  if(!fab || !panel) return;

  fab.addEventListener('click', ()=> panel.classList.toggle('active'));
  closeBtn?.addEventListener('click', ()=> panel.classList.remove('active'));

  const send = ()=>{
    const val = input.value.trim();
    if(!val) return;
    addAIMessage(val, 'user');
    input.value = '';
    const wrap = document.getElementById('ai-msgs');
    const typing = document.createElement('div');
    typing.className = 'ai-msg bot';
    typing.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    wrap.appendChild(typing); wrap.scrollTop = wrap.scrollHeight;
    setTimeout(()=>{
      typing.remove();
      addAIMessage(aiReplyFor(val), 'bot');
    }, 700 + Math.random()*500);
  };
  sendBtn?.addEventListener('click', send);
  input?.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') send(); });
  document.querySelectorAll('.ai-suggest button').forEach(btn=>{
    btn.addEventListener('click', ()=>{ input.value = btn.textContent; send(); });
  });
}

/* ---------- logout ---------- */
function initLogout(){
  document.querySelectorAll('[data-logout]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      toast('Signed out', 'Redirecting to login…', 'info');
      setTimeout(()=> window.location.href = btn.dataset.logout || '/login', 700);
    });
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  initSidebar();
  renderNotifications();
  initAIAssistant();
  initLogout();
});
