/* ============================================================
   GLOBAL UTILITIES — loaded on every page
   ============================================================ */

/* ---------- safe storage (falls back to memory if blocked) ---------- */
const memStore = {};
const safeStorage = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return memStore[k] ?? null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){ memStore[k]=v; } }
};

/* ---------- theme (dark / light) ---------- */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-toggle i').forEach(i=>{
    i.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });
  document.querySelectorAll('.theme-toggle-switch').forEach(el=>{ el.checked = theme === 'dark'; });
  safeStorage.set('sf-theme', theme);
  window.dispatchEvent(new CustomEvent('sf-theme-change', {detail:{theme}}));
}
function initTheme(){
  const saved = safeStorage.get('sf-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  document.querySelectorAll('.theme-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  });
  document.querySelectorAll('.theme-toggle-switch').forEach(sw=>{
    sw.addEventListener('change', ()=> applyTheme(sw.checked ? 'dark':'light'));
  });
}

/* ---------- mobile drawer (public nav) ---------- */
function initMobileNav(){
  const burger = document.querySelector('.nav-burger');
  const drawer = document.querySelector('.mobile-drawer');
  if(!burger || !drawer) return;
  const close = ()=> drawer.classList.remove('active');
  burger.addEventListener('click', ()=> drawer.classList.add('active'));
  drawer.querySelector('.scrim')?.addEventListener('click', close);
  drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click', close));
}

/* ---------- navbar scroll state ---------- */
function initScrollNav(){
  const nav = document.querySelector('.pub-nav');
  if(!nav) return;
  const onScroll = ()=> nav.classList.toggle('scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});
}

/* ---------- animated counters ---------- */
function initCounters(){
  const els = document.querySelectorAll('[data-counter]');
  if(!els.length) return;
  const format = (val, decimals)=> decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-IN');
  const animate = (el)=>{
    const target = parseFloat(el.dataset.counter);
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const dur = 1400; const start = performance.now();
    const step = (now)=>{
      const p = Math.min((now-start)/dur, 1);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = format(target*eased, decimals) + (el.dataset.suffix||'');
      if(p<1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ animate(e.target); io.unobserve(e.target); } });
  }, {threshold:.4});
  els.forEach(el=>io.observe(el));
}

/* ---------- FAQ accordion ---------- */
function initFAQ(){
  document.querySelectorAll('.faq-item').forEach(item=>{
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q?.addEventListener('click', ()=>{
      const isOpen = item.classList.contains('open');
      item.closest('.faq-list')?.querySelectorAll('.faq-item').forEach(other=>{
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if(!isOpen){ item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });
}

/* ---------- toasts ---------- */
const TOAST_STYLES = {
  success:{icon:'fa-circle-check', bg:'var(--secondary-100)', color:'#047857'},
  error:{icon:'fa-circle-exclamation', bg:'var(--red-100)', color:'#B91C1C'},
  info:{icon:'fa-circle-info', bg:'var(--primary-100)', color:'#1D4ED8'},
  warning:{icon:'fa-triangle-exclamation', bg:'var(--amber-100)', color:'#B45309'}
};
function toast(title, msg='', type='info'){
  let stack = document.getElementById('toast-stack');
  if(!stack){ stack = document.createElement('div'); stack.id='toast-stack'; document.body.appendChild(stack); }
  const s = TOAST_STYLES[type] || TOAST_STYLES.info;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<div class="toast-icon" style="background:${s.bg};color:${s.color}"><i class="fa-solid ${s.icon}"></i></div>
    <div><div class="toast-title">${title}</div>${msg?`<div class="toast-msg">${msg}</div>`:''}</div>`;
  stack.appendChild(el);
  setTimeout(()=>{ el.classList.add('leaving'); setTimeout(()=>el.remove(), 240); }, 3800);
}
window.toast = toast;

/* ---------- modals ---------- */
function openModal(id){ document.getElementById(id)?.classList.add('active'); }
function closeModal(id){ document.getElementById(id)?.classList.remove('active'); }
window.openModal = openModal; window.closeModal = closeModal;
function initModals(){
  document.querySelectorAll('[data-open-modal]').forEach(btn=>{
    btn.addEventListener('click', ()=> openModal(btn.dataset.openModal));
  });
  document.querySelectorAll('.modal-overlay').forEach(ov=>{
    ov.addEventListener('click', (e)=>{ if(e.target === ov) ov.classList.remove('active'); });
    ov.querySelectorAll('[data-close-modal]').forEach(b=> b.addEventListener('click', ()=> ov.classList.remove('active')));
  });
}

/* ---------- dropdowns (notifications / profile) ---------- */
function initDropdowns(){
  const dds = document.querySelectorAll('.dropdown');
  document.addEventListener('click', (e)=>{
    dds.forEach(dd=>{
      const trigger = dd.querySelector('.dropdown-trigger');
      if(trigger && trigger.contains(e.target)){
        const willOpen = !dd.classList.contains('open');
        dds.forEach(o=>o.classList.remove('open'));
        if(willOpen) dd.classList.add('open');
      } else if(!dd.contains(e.target)){
        dd.classList.remove('open');
      }
    });
  });
}

/* ---------- contact form (home page) ---------- */
function initContactForm(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<span class="spinner"></span> Sending…';
    btn.disabled = true;
    setTimeout(()=>{
      btn.innerHTML = original; btn.disabled = false;
      form.reset();
      toast('Message sent', "We'll get back to you within one business day.", 'success');
    }, 1100);
  });
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  initMobileNav();
  initScrollNav();
  initCounters();
  initFAQ();
  initModals();
  initDropdowns();
  initContactForm();
  if(window.AOS) AOS.init({ duration:650, once:true, offset:60, easing:'ease-out-cubic' });
});
