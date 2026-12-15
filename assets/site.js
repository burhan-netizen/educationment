/* EducationMent shared site script. Every block checks its elements exist, so one file serves every page. */
const ROOT = (document.currentScript && document.currentScript.dataset.root) || '';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// phones, tablets and touch screens get a lighter experience: native scrolling, still backgrounds
const lite = matchMedia('(max-width: 900px), (pointer: coarse)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
if (reduced) document.documentElement.classList.add('reduced');
if (lite) document.documentElement.classList.add('lite');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
function toast(msg){ const t=$('#toast'); if(!t) return; t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),3600); }
window.toast = toast;
const loadScript = src => new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=rej; document.head.append(s); });

/* canvases only redraw while on screen, so scrolling stays smooth */
const onScreen = new WeakMap();
const visIO = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>onScreen.set(e.target,e.isIntersecting)),{rootMargin:'120px'}) : null;
const watch = el => { if(visIO){ onScreen.set(el,false); visIO.observe(el); } };
const hidden = el => onScreen.get(el)===false;

/* ---------- deadline date picker ---------- */
(function(){
  const inputs=$$('input[type=date]'); if(!inputs.length) return;
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const WD=['Mo','Tu','We','Th','Fr','Sa','Su'];
  const today=()=>{ const d=new Date(); d.setHours(0,0,0,0); return d; };
  const iso=d=>`${d.getFullYear()}${'-'}${String(d.getMonth()+1).padStart(2,'0')}${'-'}${String(d.getDate()).padStart(2,'0')}`;
  const fmt=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  let pop=null, active=null, view=null;
  inputs.forEach(inp=>{
    inp.type='text'; inp.readOnly=true; inp.classList.add('dp-input');
    inp.placeholder='Choose a start date'; inp.setAttribute('inputmode','none'); inp.autocomplete='off';
    inp.setAttribute('aria-haspopup','dialog');
    inp.addEventListener('click',()=>open(inp));
    inp.addEventListener('keydown',e=>{ if(['Enter',' ','ArrowDown'].includes(e.key)){ e.preventDefault(); open(inp); } });
    const f=inp.form; if(f) f.addEventListener('reset',()=>{ delete inp.dataset.iso; });
  });
  function open(inp){
    active=inp;
    const sel=inp.dataset.iso ? new Date(inp.dataset.iso+'T00:00') : today();
    view=new Date(sel.getFullYear(), sel.getMonth(), 1);
    if(!pop){
      pop=document.createElement('div'); pop.className='dp'; pop.setAttribute('role','dialog'); pop.setAttribute('aria-label','Choose a start date');
      document.body.append(pop); pop.addEventListener('click',onClick);
    }
    render(); pop.classList.add('show'); place();
    const focusBtn=$('.dp-grid button.sel',pop)||$('.dp-grid button.today',pop)||$('.dp-grid button:not([disabled])',pop);
    if(focusBtn) focusBtn.focus({preventScroll:true});
  }
  function place(){
    if(!active) return;
    const r=active.getBoundingClientRect(), pw=pop.offsetWidth, ph=pop.offsetHeight;
    let left=Math.min(Math.max(12,r.left), innerWidth-pw-12), top=r.bottom+8;
    if(top+ph>innerHeight-12 && r.top-ph-8>12) top=r.top-ph-8;
    pop.style.left=left+'px'; pop.style.top=Math.max(12,top)+'px';
  }
  function render(){
    const t=today(), y=view.getFullYear(), m=view.getMonth();
    const lead=(new Date(y,m,1).getDay()+6)%7, days=new Date(y,m+1,0).getDate(), sel=active.dataset.iso||'';
    let cells=''; for(let i=0;i<lead;i++) cells+='<span></span>';
    for(let d=1; d<=days; d++){
      const dt=new Date(y,m,d), id=iso(dt), past=dt<t;
      cells+=`<button type="button" data-iso="${id}"${past?' disabled':''} class="${id===sel?'sel':''}${dt.getTime()===t.getTime()?' today':''}" aria-label="${fmt(dt)}">${d}</button>`;
    }
    const canPrev=new Date(y,m,1)>new Date(t.getFullYear(),t.getMonth(),1);
    pop.innerHTML=`<div class="dp-head"><button type="button" class="dp-nav" data-nav="-1"${canPrev?'':' disabled'} aria-label="Previous month">‹</button><b>${MONTHS[m]} ${y}</b><button type="button" class="dp-nav" data-nav="1" aria-label="Next month">›</button></div>
      <div class="dp-wd">${WD.map(w=>`<span>${w}</span>`).join('')}</div><div class="dp-grid">${cells}</div>
      <div class="dp-quick">${[['In 3 days',3],['In 1 week',7],['In 2 weeks',14],['In 1 month',30]].map(([l,n])=>`<button type="button" data-add="${n}">${l}</button>`).join('')}</div>`;
  }
  function pick(d){ active.dataset.iso=iso(d); active.value=fmt(d); active.dispatchEvent(new Event('input',{bubbles:true})); close(); active.focus({preventScroll:true}); }
  function onClick(e){
    const b=e.target.closest('button'); if(!b || b.disabled) return;
    if(b.dataset.nav){ view.setMonth(view.getMonth()+ +b.dataset.nav); render(); place(); return; }
    if(b.dataset.iso){ pick(new Date(b.dataset.iso+'T00:00')); return; }
    if(b.dataset.add){ const d=today(); d.setDate(d.getDate()+ +b.dataset.add); pick(d); }
  }
  function close(){ if(pop) pop.classList.remove('show'); }
  document.addEventListener('pointerdown',e=>{ if(pop && pop.classList.contains('show') && !pop.contains(e.target) && e.target!==active) close(); });
  addEventListener('keydown',e=>{ if(e.key==='Escape' && pop && pop.classList.contains('show')){ close(); active && active.focus(); } });
  addEventListener('scroll',()=>{ if(pop && pop.classList.contains('show')) place(); },{passive:true});
  addEventListener('resize',()=>{ if(pop && pop.classList.contains('show')) place(); });
})();

/* ---------- form validation ---------- */
const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function setErr(el,msg){
  const wrap=el.closest('.field, .cf-grid > div')||el.parentElement;
  let m=wrap.querySelector('.f-err');
  if(msg){
    el.classList.add('invalid'); el.setAttribute('aria-invalid','true');
    if(!m){ m=document.createElement('small'); m.className='f-err'; m.id=(el.id||('fld'+Math.random().toString(36).slice(2,8)))+'-err'; m.setAttribute('role','alert'); wrap.append(m); }
    m.textContent=msg; el.setAttribute('aria-describedby',m.id);
  } else {
    el.classList.remove('invalid'); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); if(m) m.remove();
  }
}
function validate(f){
  const bad=[];
  const chk=(el,msg)=>{ if(!el) return; setErr(el,msg); if(msg) bad.push(el); };
  const name=$('#c-name',f), contact=$('[name=contact], #f-wa, #c-contact',f), date=$('.dp-input',f), words=$('input[type=number]',f);
  if(name) chk(name, name.value.trim().length<2 ? 'Please enter your name.' : '');
  if(contact){
    const v=contact.value.trim(), digits=v.replace(/\D/g,'');
    chk(contact, !v ? 'Add your WhatsApp number or email so we can reply.'
      : /@/.test(v) ? (EMAIL_RE.test(v) ? '' : 'That email address looks incomplete.')
      : (/^[+()\d\s.]+$/.test(v) && digits.length>=8 && digits.length<=15) ? '' : 'Enter a WhatsApp number with country code, or an email.');
  }
  // WhatsApp and email are separate fields; one of them is enough
  const wa=$('input[name=whatsapp]',f), em=$('input[name=email]',f);
  const wv=wa?wa.value.trim():'', ev=em?em.value.trim():'';
  if(wa&&em&&!wv&&!ev){ chk(wa,'Add your WhatsApp number or your email, so we can reply.'); chk(em,''); }
  else {
    if(wa){ const d=wv.replace(/\D/g,''); chk(wa, !wv ? (em?'':'Add your WhatsApp number.') : (/^[+()\d\s.-]+$/.test(wv) && d.length>=8 && d.length<=15) ? '' : 'Enter your WhatsApp number with country code, e.g. +44 7700 900123.'); }
    if(em){ chk(em, !ev ? (wa?'':'Add your email address.') : EMAIL_RE.test(ev) ? '' : 'That email address looks incomplete.'); }
  }
  // the start date is optional
  if(words && words.value) chk(words, (+words.value<1 || +words.value>200000) ? 'Enter a word count between 1 and 200,000.' : '');
  if(bad.length) bad[0].focus();
  return !bad.length;
}

/* ---------- quote forms: emailed via Web3Forms, with WhatsApp or email as a fallback ---------- */
// web3key: Web3Forms access key; every quote request is emailed to the inbox automatically
// sheet: Google Apps Script web app URL (see build/leads-apps-script.gs). Leave empty until it is set up.
// When set, every lead is also saved to the Google Sheet and the free tools can email results to students.
const CONTACT = { wa:'918849724179', email:'educationment.in@gmail.com', web3key:'f97c0d3a-3ec3-4cf6-b778-f1fac45570f7', sheet:'' };
/* send a lead to the Google Sheet (fire and forget; Apps Script needs a simple text/plain POST) */
const toSheet=data=>{ if(!CONTACT.sheet) return Promise.resolve(); return fetch(CONTACT.sheet,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)}).catch(()=>{}); };
function formSummary(f){
  const lines=[];
  $$('input, select, textarea',f).forEach(el=>{
    if(el.name==='botcheck' || el.type==='checkbox' || el.type==='hidden') return;
    if(el.type==='file'){ if(el.files && el.files.length) lines.push(`Files: I have ${el.files.length} file(s) to share`); return; }
    const v=(el.value||'').trim(); if(!v) return;
    const lab=(el.id && $(`label[for="${el.id}"]`,f)) || (el.closest('.field, .cf-grid > div') || el.parentElement).querySelector('label');
    lines.push(`${lab ? lab.textContent.replace(/\s*\(optional\)/i,'').trim() : el.name || 'Detail'}: ${v}`);
  });
  const tab=$('.tabs button.on',f); if(tab) lines.unshift(`Type: ${tab.textContent.trim()}`);
  return lines;
}
function sendModal(lines, mode='choose'){
  let m=$('#sendModal');
  if(!m){
    document.body.insertAdjacentHTML('beforeend',`<div class="send-modal" id="sendModal" role="dialog" aria-modal="true" aria-labelledby="smTitle">
      <div class="sm-card"><button class="sm-x" aria-label="Close">×</button>
        <span class="eyebrow">Almost there</span><h3 id="smTitle">How would you like to send your request?</h3>
        <p>Your details are ready. Choose WhatsApp for the fastest reply, or email if you prefer.</p>
        <pre class="sm-sum"></pre>
        <div class="sm-btns"><a class="btn btn-primary sm-wa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>Send on WhatsApp</a><a class="btn btn-dark sm-mail"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>Send by email</a></div>
      </div></div>`);
    m=$('#sendModal');
    const close=()=>m.classList.remove('show');
    $('.sm-x',m).addEventListener('click',close);
    m.addEventListener('click',e=>{ if(e.target===m) close(); });
    addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
    $$('.sm-btns a',m).forEach(a=>a.addEventListener('click',()=>setTimeout(close,300)));
  }
  const mentor=lines.some(l=>/^Applying to teach: /.test(l));
  const body=[mentor?'Hi EducationMent, I\'d like to apply to become a mentor.':'Hi EducationMent, I\'d like to book a free consultation.','',...lines].join('\n');
  const T={
    choose:['Almost there','How would you like to send your request?','Your details are ready. Choose WhatsApp for the fastest reply, or email if you prefer.'],
    sending:['One moment','Sending your request…','We are sending your details to our team.'],
    failed:['Not sent yet','We could not send this automatically.','Nothing has reached us yet. Please tap WhatsApp or email below to send the same details, and we will reply from there.'],
    sent:['Request received','Thank you, we have your details.','Our team will reply shortly to arrange the next step. Want an even faster reply? Continue on WhatsApp, and share any files there.'],
  }[mode];
  $('.eyebrow',m).textContent=T[0]; $('h3',m).textContent=T[1]; $('.sm-card>p',m).textContent=T[2];
  $('.sm-sum',m).textContent=lines.join('\n');
  $('.sm-btns',m).style.display = mode==='sending' ? 'none' : '';
  $('.sm-mail',m).style.display = mode==='sent' ? 'none' : '';
  $('.sm-btns',m).style.gridTemplateColumns = mode==='sent' ? '1fr' : '';
  $('.sm-wa',m).href=`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(body)}`;
  $('.sm-mail',m).href=`mailto:${CONTACT.email}?subject=${encodeURIComponent(mentor?'Mentor application':'Consultation request')}&body=${encodeURIComponent(body)}`;
  m.classList.add('show');
  if(mode!=='sending') setTimeout(()=>$('.sm-wa',m).focus(),50);
}
async function emailBrief(f, lines){
  const val=re=>{ const l=lines.find(x=>re.test(x)); return l ? l.split(': ').slice(1).join(': ') : ''; };
  const wa=val(/^(WhatsApp number|WhatsApp): /), email=val(/^(Email|Work email): /);
  const contact=[wa,email].filter(Boolean).join(' · ')||val(/^(WhatsApp or email|WhatsApp \/ Email|Work email or WhatsApp): /);
  const ptype=val(/^Partnership type: /);
  const payload={
    access_key:CONTACT.web3key,
    subject: val(/^Applying to teach: /) ? `New mentor application: ${val(/^Applying to teach: /)}${val(/^Role: /)?' · '+val(/^Role: /):''}` : ptype ? `New partner enquiry: ${ptype}${val(/^Organisation: /)?' · '+val(/^Organisation: /):''}` : `New consultation request: ${val(/^Service: /)||'Website enquiry'}${val(/^Subject: /)?' · '+val(/^Subject: /):''}`,
    from_name:'EducationMent website',
    name:val(/^Your name: /)||'Website visitor',
    contact, page:location.pathname,
    message:lines.join('\n'),
    botcheck:$('input[name=botcheck]',f)?.checked||false,
  };
  if(email) { payload.email=email; payload.replyto=email; } else if(/@/.test(contact)) payload.replyto=contact;
  toSheet({type:ptype?'Partner enquiry':val(/^Applying to teach: /)?'Mentor application':'Consultation request',name:payload.name,contact,email,whatsapp:wa,page:location.pathname,message:payload.message});
  const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok || !j.success) throw new Error(j.message||'send failed');
}
$$('form.quote, form.contact-form').forEach(f=>{
  f.noValidate=true;
  // hidden spam trap for bots; real visitors never see or tick it
  f.insertAdjacentHTML('beforeend','<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">');
  f.addEventListener('input',e=>{ if(e.target.classList && e.target.classList.contains('invalid')) setErr(e.target,''); });
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!validate(f)) return;
    const lines=formSummary(f);
    if(f.dataset.kind==='mentor' && !lines.some(l=>/^Applying to teach: /.test(l))) lines.unshift('Applying to teach: Not specified');
    if(!CONTACT.web3key){ sendModal(lines); return; }
    sendModal(lines,'sending');
    try{ await emailBrief(f,lines); sendModal(lines,'sent'); f.reset(); }
    catch(err){ sendModal(lines,'failed'); }
  });
});
/* ---------- lead magnets: topic finder, free kits, email-my-results ---------- */
const leadVal=(f)=>{
  const bad=[]; const chk=(el,msg)=>{ setErr(el,msg); if(msg) bad.push(el); };
  $$('[name]',f).forEach(el=>{
    if(el.type==='checkbox'||el.type==='hidden'||el.name==='botcheck') return;
    const v=el.value.trim(), kind=el.dataset.kind, req=el.required;
    if(req && !v){ chk(el, el.dataset.msg||'Please fill this in.'); return; }
    if(v && kind==='email') return chk(el, EMAIL_RE.test(v)?'':'That email address looks incomplete.');
    if(v && kind==='phone'){ const d=v.replace(/\D/g,''); return chk(el, (/^[+()\d\s.-]+$/.test(v)&&d.length>=8&&d.length<=15)?'':'Enter your WhatsApp number with country code, e.g. +91 98765 43210.'); }
    chk(el,'');
  });
  if(bad.length) bad[0].focus();
  return !bad.length;
};
const leadData=f=>{ const o={}; $('[name]',f).forEach(el=>{ if(el.name==='botcheck'||el.type==='hidden') return; if(el.type==='checkbox'){ if(el.checked) o[el.name]=el.value||'yes'; else if(!(el.name in o)) o[el.name]='no'; } else if(el.value.trim()) o[el.name]=el.value.trim(); }); return o; };
const LABELS={name:'Name',email:'Email',whatsapp:'WhatsApp',country:'Country',level:'Level',university:'University',course:'Course or subject',interests:'Interests',deadline:'Deadline',project_type:'Needs a topic for',tips:'Wants study tips'};
async function sendLead(f,o,extra){
  const type=f.dataset.type||'Lead', lines=Object.entries(o).map(([k,v])=>`${LABELS[k]||k}: ${v}`);
  const payload={access_key:CONTACT.web3key,subject:`${f.dataset.subject||type}: ${o.name||'Website visitor'}`,from_name:'EducationMent website',name:o.name||'Website visitor',email:o.email||'',page:location.pathname,message:lines.join('\n'),botcheck:$('input[name=botcheck]',f)?.checked||false};
  if(o.email) payload.replyto=o.email;
  toSheet(Object.assign({type,page:location.pathname},o,extra||{}));
  const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)});
  const j=await r.json().catch(()=>({})); if(!r.ok||!j.success) throw new Error('send failed');
  return lines;
}
$$('form.lead-form').forEach(f=>{
  f.noValidate=true;
  f.insertAdjacentHTML('beforeend','<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">');
  const done=f.parentElement.querySelector('.lead-done'), key=f.dataset.unlock, err=$('.lead-err',f), btn=$('button[type=submit]',f);
  const show=()=>{ f.hidden=true; if(done) done.hidden=false; if(key) try{ localStorage.setItem(key,'1'); }catch(e){} };
  if(key) try{ if(localStorage.getItem(key)) show(); }catch(e){}
  f.addEventListener('input',e=>{ if(e.target.classList&&e.target.classList.contains('invalid')) setErr(e.target,''); });
  f.addEventListener('submit',async e=>{
    e.preventDefault(); if(!leadVal(f)) return;
    const o=leadData(f); btn.disabled=true; if(err) err.textContent='';
    try{ await sendLead(f,o,f.dataset.kits?{send_kits:f.dataset.kits}:null); show(); }
    catch(x){
      if(key){ show(); return; } // downloads still open if the email service is down
      btn.disabled=false;
      if(err) err.innerHTML=`We couldn't send that just now. <a href="https://wa.me/${CONTACT.wa}?text=${encodeURIComponent((f.dataset.subject||'Hi EducationMent')+'\n'+Object.entries(o).filter(([k])=>k!=='tips').map(([k,v])=>`${LABELS[k]||k}: ${v}`).join('\n'))}" target="_blank" rel="noopener">Send it on WhatsApp instead</a>.`;
    }
  });
});
/* email-my-results on the free tools: needs the Google Sheet script, which sends the email */
$$('.result-mail').forEach(box=>{
  if(!CONTACT.sheet) return; box.hidden=false;
  const f=$('form',box), done=$('.lead-done',box), err=$('.lead-err',f), btn=$('button[type=submit]',f);
  f.noValidate=true;
  f.addEventListener('input',e=>{ if(e.target.classList&&e.target.classList.contains('invalid')) setErr(e.target,''); });
  f.addEventListener('submit',async e=>{
    e.preventDefault(); if(!leadVal(f)) return;
    const text=$$(box.dataset.source).map(e=>e.innerText.trim()).filter(Boolean).join('\n\n').replace(/\n{3,}/g,'\n\n').slice(0,6000);
    const need=box.dataset.need; if(!text || (need && !$$(need).some(e=>e.innerText.trim()))){ err.textContent='Fill in the tool above first, then send yourself the result.'; return; }
    const o=leadData(f); btn.disabled=true;
    try{ await sendLead(f,o,{email_result:{tool:box.dataset.tool,text}}); }catch(x){}
    f.hidden=true; done.hidden=false;
  });
});
$$('.cf-drop').forEach(d=>{ const inp=$('input[type=file]',d), b=$('b',d); if(inp) inp.addEventListener('change',()=>{ if(inp.files.length) b.textContent=`${inp.files.length} file(s) selected. You can share them in the chat.`; }); });

/* ---------- FAQ accordions ---------- */
$$('.qa').forEach((qa,n)=>{
  const a=$('.a',qa), btn=$('button',qa);
  a.id=a.id||`faq-a-${n}`; btn.setAttribute('aria-controls',a.id); btn.setAttribute('aria-expanded',qa.classList.contains('open'));
  if(qa.classList.contains('open')) a.style.height='auto';
  btn.addEventListener('click',()=>{
    const open=qa.classList.contains('open'), group=qa.parentElement;
    $$('.qa.open',group).forEach(o=>{ if(o!==qa){ const oa=$('.a',o); oa.style.height=oa.scrollHeight+'px'; requestAnimationFrame(()=>oa.style.height='0'); o.classList.remove('open'); $('button',o).setAttribute('aria-expanded','false'); }});
    if(open){ a.style.height=a.scrollHeight+'px'; requestAnimationFrame(()=>a.style.height='0'); qa.classList.remove('open'); }
    else { qa.classList.add('open'); a.style.height=a.scrollHeight+'px'; a.addEventListener('transitionend',()=>{ if(qa.classList.contains('open')) a.style.height='auto'; },{once:true}); }
    btn.setAttribute('aria-expanded',!open);
  });
});

/* ---------- quote tabs ---------- */
$$('.quote .tabs').forEach(tabs=>{
  const sel=$('select[name=service]',tabs.closest('form'));
  $$('button',tabs).forEach((b,i,all)=>{
    b.setAttribute('aria-pressed',b.classList.contains('on'));
    b.addEventListener('click',()=>{
      all.forEach(x=>{ x.classList.remove('on'); x.setAttribute('aria-pressed','false'); }); b.classList.add('on'); b.setAttribute('aria-pressed','true'); tabs.dataset.i=i;
      if(sel) sel.value = i ? (b.dataset.svc||sel.value) : (sel.dataset.default||b.dataset.svc||sel.value);
    });
  });
});

/* ---------- menus ---------- */
const burger=$('.burger'), mobileMenu=$('.mobile-menu');
const setMenu=open=>{ document.body.classList.toggle('menu-open',open); if(burger){ burger.setAttribute('aria-expanded',open); burger.setAttribute('aria-label',open?'Close menu':'Open menu'); } if(mobileMenu) mobileMenu.setAttribute('aria-hidden',!open); };
if(burger){ burger.setAttribute('aria-expanded','false'); burger.addEventListener('click',()=>setMenu(!document.body.classList.contains('menu-open'))); }
$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
$$('.has-mega').forEach(li=>{
  const top=$('a',li); if(top){ top.setAttribute('aria-haspopup','true'); top.setAttribute('aria-expanded','false'); }
  let t; const open=()=>{ clearTimeout(t); $$('.has-mega.open').forEach(o=>{ if(o!==li){ o.classList.remove('open'); $('a',o).setAttribute('aria-expanded','false'); } }); li.classList.add('open'); top && top.setAttribute('aria-expanded','true'); };
  const close=()=>{ t=setTimeout(()=>{ li.classList.remove('open'); top && top.setAttribute('aria-expanded','false'); },140); };
  // Hover opens/closes for a real mouse only. A finger also fires pointerenter/pointerleave, and the leave
  // on lift used to shut the menu straight away, so touch uses tap-to-open instead (see click below).
  li.addEventListener('pointerenter',e=>{ if(e.pointerType!=='touch') open(); }); li.addEventListener('pointerleave',e=>{ if(e.pointerType!=='touch') close(); });
  let touched=false, wasOpen=false; li.addEventListener('pointerdown',e=>{ touched=e.pointerType==='touch'; wasOpen=li.classList.contains('open'); });
  // First tap on the top link opens the menu instead of leaving the page; a second tap follows the link.
  top && top.addEventListener('click',e=>{ if(touched && !wasOpen){ e.preventDefault(); open(); } });
  li.addEventListener('focusin',open); li.addEventListener('focusout',e=>{ if(!li.contains(e.relatedTarget)){ li.classList.remove('open'); top && top.setAttribute('aria-expanded','false'); } });
});
// A tap outside an open menu closes it.
document.addEventListener('pointerdown',e=>{ $$('.has-mega.open').forEach(o=>{ if(!o.contains(e.target)){ o.classList.remove('open'); $('a',o).setAttribute('aria-expanded','false'); } }); });
addEventListener('keydown',e=>{ if(e.key==='Escape'){ $$('.has-mega.open').forEach(o=>o.classList.remove('open')); if(document.body.classList.contains('menu-open')) setMenu(false); } });

/* ---------- hero dot grid (animated on desktop, still on phones) ---------- */
$$('canvas.grid').forEach(c=>{
  const x=c.getContext('2d'); let w,h,dpr,mx=-999,my=-999,t=0;
  function size(){ dpr=Math.min(devicePixelRatio,lite?1.5:2); w=c.clientWidth; h=c.clientHeight; c.width=w*dpr; c.height=h*dpr; x.setTransform(dpr,0,0,dpr,0,0); }
  size(); addEventListener('resize',()=>{ size(); if(lite||reduced) draw(); });
  if(finePointer){
    c.parentElement.addEventListener('pointermove',e=>{ const r=c.getBoundingClientRect(); mx=e.clientX-r.left; my=e.clientY-r.top; });
    c.parentElement.addEventListener('pointerleave',()=>{mx=my=-999});
  }
  const G=34;
  watch(c);
  function draw(){
    if(hidden(c)){ requestAnimationFrame(draw); return; }
    x.clearRect(0,0,w,h); t+=0.006;
    for(let gx=G/2; gx<w; gx+=G) for(let gy=G/2; gy<h; gy+=G){
      const d=Math.hypot(gx-mx,gy-my), near=Math.max(0,1-d/220);
      const wave=(Math.sin(gx*0.012+t*2)+Math.cos(gy*0.014-t*1.6))*0.25+0.5;
      const a=0.06+wave*0.08+near*0.7;
      x.fillStyle=near>0.02?`rgba(255,155,78,${a})`:`rgba(160,190,240,${a})`;
      x.beginPath(); x.arc(gx,gy,1+near*1.6,0,6.283); x.fill();
    }
    if(!reduced && !lite) requestAnimationFrame(draw);
  }
  draw();
});

/* ---------- globe: loads its map code only when scrolled near ---------- */
(function(){
  const c=$('#globe'); if(!c) return;
  let started=false;
  const go=async()=>{
    if(started) return; started=true;
    try{
      if(!(window.d3 && d3.geoPath)){ await loadScript(ROOT+'assets/vendor/d3-array.min.js'); await loadScript(ROOT+'assets/vendor/d3-geo.min.js'); }
      if(!window.topojson) await loadScript(ROOT+'assets/vendor/topojson-client.min.js');
      initGlobe(c);
    }catch(e){ /* the regions list still works without the globe */ }
  };
  if('IntersectionObserver' in window){ const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); go(); } },{rootMargin:'600px'}); io.observe(c); }
  else go();
})();
async function initGlobe(c){
  const x=c.getContext('2d'); let S=0,dpr=1;
  function size(){ dpr=Math.min(devicePixelRatio,lite?1.5:2); S=c.clientWidth; c.width=S*dpr; c.height=S*dpr; x.setTransform(dpr,0,0,dpr,0,0); }
  size(); addEventListener('resize',size);
  const PLACES=[
    {name:'United Kingdom',ll:[-0.1,51.5],left:true},{name:'United States',ll:[-74,40.7]},{name:'Australia',ll:[151.2,-33.9],left:true},
    {name:'Dubai',ll:[55.3,25.2]},{name:'New Zealand',ll:[174.8,-36.8]},{name:'Canada',ll:[-79.4,43.7],left:true},
    {name:'Europe',ll:[13.4,52.5]},{name:'India',ll:[72.9,19.1]}];
  const HUB=PLACES[7].ll;
  const proj=d3.geoOrthographic().clipAngle(90).precision(0.4), path=d3.geoPath(proj,x), grat=d3.geoGraticule10();
  let land=null, dots=[];
  try{
    const topo=await fetch(ROOT+'assets/vendor/land-110m.json').then(r=>r.json());
    land=topojson.feature(topo,topo.objects.land);
    const mw=1080,mh=540,m=document.createElement('canvas'); m.width=mw; m.height=mh;
    const mc=m.getContext('2d',{willReadFrequently:true});
    const eq=d3.geoEquirectangular().scale(mw/(2*Math.PI)).translate([mw/2,mh/2]);
    mc.fillStyle='#000'; mc.beginPath(); d3.geoPath(eq,mc)(land); mc.fill();
    const data=mc.getImageData(0,0,mw,mh).data, step=lite?2.2:1.35;
    for(let lat=-58; lat<=84; lat+=step){
      const n=Math.max(1,Math.round(360*Math.cos(lat*Math.PI/180)/step));
      for(let i=0;i<n;i++){
        const lon=-180+(i+0.5)*360/n;
        const px=Math.min(mw-1,Math.floor((lon+180)/360*mw)), py=Math.min(mh-1,Math.floor((90-lat)/180*mh));
        if(data[(py*mw+px)*4+3]>100) dots.push([lon,lat]);
      }
    }
  }catch(e){}
  let lambda=-HUB[0]+40, phi=-18, target=null, dragging=false, lx=0, ly=0, hl=-1;
  c.addEventListener('pointerdown',e=>{dragging=true;target=null;lx=e.clientX;ly=e.clientY;c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{ if(!dragging) return; lambda+=(e.clientX-lx)*0.35; phi=Math.max(-60,Math.min(60,phi-(e.clientY-ly)*0.25)); lx=e.clientX; ly=e.clientY; });
  c.addEventListener('pointerup',()=>{dragging=false;});
  const aim=i=>{ hl=i; const p=PLACES[i].ll; target=[-p[0],Math.max(-45,Math.min(45,-p[1]))]; };
  $$('#regions .region').forEach(r=>{
    r.addEventListener('mouseenter',()=>aim(+r.dataset.i));
    r.addEventListener('mouseleave',()=>{ hl=-1; target=null; });
    r.addEventListener('click',()=>{ $$('#regions .region').forEach(o=>o.classList.toggle('hl',o===r)); aim(+r.dataset.i); });
  });
  const routes=PLACES.slice(0,7).map(p=>({p,interp:d3.geoInterpolate(HUB,p.ll)}));
  const t0=performance.now();
  watch(c);
  function frame(now){
    if(hidden(c)){ requestAnimationFrame(frame); return; }
    const t=(now-t0)/1000;
    if(target){ const dl=((target[0]-lambda+540)%360)-180; lambda+=dl*0.08; phi+=(target[1]-phi)*0.08; }
    else if(!dragging){ lambda+=0.09; phi+=(-18-phi)*0.01; }
    const R=S*0.43; proj.scale(R).translate([S/2,S/2]).rotate([lambda,phi]);
    const centre=[-lambda,-phi];
    x.clearRect(0,0,S,S);
    let g=x.createRadialGradient(S/2,S/2,R*0.92,S/2,S/2,R*1.22);
    g.addColorStop(0,'rgba(80,140,255,.28)'); g.addColorStop(1,'rgba(80,140,255,0)');
    x.fillStyle=g; x.beginPath(); x.arc(S/2,S/2,R*1.22,0,6.283); x.fill();
    g=x.createRadialGradient(S/2-R*0.35,S/2-R*0.4,R*0.1,S/2,S/2,R);
    g.addColorStop(0,'#1A3F86'); g.addColorStop(.55,'#0C2457'); g.addColorStop(1,'#061436');
    x.fillStyle=g; x.beginPath(); x.arc(S/2,S/2,R,0,6.283); x.fill();
    x.beginPath(); path(grat); x.strokeStyle='rgba(140,180,255,.08)'; x.lineWidth=1; x.stroke();
    if(land){
      x.beginPath(); path(land); x.fillStyle='rgba(90,140,230,.16)'; x.fill();
      x.strokeStyle='rgba(150,190,255,.22)'; x.lineWidth=.7; x.stroke();
      const ds=Math.max(1.1,R/260)*(lite?1.4:1);
      for(const d of dots){ const dist=d3.geoDistance(d,centre); if(dist>1.52) continue; const p=proj(d); x.fillStyle=`rgba(190,215,255,${0.25+Math.cos(dist)*0.6})`; x.fillRect(p[0]-ds/2,p[1]-ds/2,ds,ds); }
    }
    x.beginPath(); x.arc(S/2,S/2,R,0,6.283); x.strokeStyle='rgba(140,185,255,.35)'; x.lineWidth=1.2; x.stroke();
    x.lineCap='round';
    routes.forEach((r,i)=>{
      const on=hl===i||hl===7;
      x.beginPath(); path({type:'LineString',coordinates:[HUB,r.p.ll]});
      x.strokeStyle=on?'rgba(255,160,90,.95)':'rgba(245,124,31,.55)'; x.lineWidth=on?2.6:1.6;
      if(!lite){ x.shadowColor='rgba(245,124,31,.8)'; x.shadowBlur=on?14:6; }
      x.stroke(); x.shadowBlur=0;
      const pt=r.interp(((t*0.22)+i*0.17)%1);
      if(d3.geoDistance(pt,centre)<1.5){ const q=proj(pt); x.fillStyle='#FFE2CC'; x.beginPath(); x.arc(q[0],q[1],2.6,0,6.283); x.fill(); }
    });
    const font=getComputedStyle(document.documentElement).getPropertyValue('--sans');
    PLACES.forEach((p,i)=>{
      const dist=d3.geoDistance(p.ll,centre); if(dist>1.45) return;
      const q=proj(p.ll), big=hl===i, hub=i===7, a=Math.min(1,Math.cos(dist)*1.6), pulse=(t*0.8+i*0.21)%1;
      x.strokeStyle=`rgba(245,124,31,${(1-pulse)*0.7*a})`; x.lineWidth=1.5; x.beginPath(); x.arc(q[0],q[1],5+pulse*(big?26:16),0,6.283); x.stroke();
      x.fillStyle=hub?'#fff':'#F57C1F'; x.beginPath(); x.arc(q[0],q[1],big||hub?5.5:4,0,6.283); x.fill();
      x.strokeStyle='#050F27'; x.lineWidth=1.5; x.stroke();
      if(S<480 && !big) return;
      x.font=`700 ${big?14:12}px ${font}`;
      const label=hub?'India (HQ)':p.name, tw=x.measureText(label).width;
      const lxp=Math.max(8,Math.min(S-tw-10,p.left?q[0]-10-tw:q[0]+10)), lyp=Math.max(18,q[1]-10);
      x.fillStyle=`rgba(5,15,39,${0.75*a})`; x.beginPath(); x.roundRect(lxp-6,lyp-13,tw+12,20,6); x.fill();
      x.fillStyle=`rgba(255,255,255,${a})`; x.fillText(label,lxp,lyp+1);
    });
    if(!reduced) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- CTA flowing lines (still on phones) ---------- */
$$('canvas.cta-lines').forEach(c=>{
  const x=c.getContext('2d'); let w,h,dpr,t=0;
  function size(){ dpr=Math.min(devicePixelRatio,lite?1.5:2); w=c.clientWidth; h=c.clientHeight; c.width=w*dpr; c.height=h*dpr; x.setTransform(dpr,0,0,dpr,0,0); }
  size(); addEventListener('resize',()=>{ size(); if(lite||reduced) draw(); });
  watch(c);
  function draw(){
    if(hidden(c)){ requestAnimationFrame(draw); return; }
    t+=0.004; x.clearRect(0,0,w,h);
    for(let i=0;i<22;i++){
      x.beginPath();
      for(let px=0; px<=w; px+=12){ const y=h*0.5+Math.sin(px*0.004+t*2+i*0.25)*h*0.18+Math.cos(px*0.002-t+i*0.4)*h*0.12+(i-11)*9; px?x.lineTo(px,y):x.moveTo(px,y); }
      x.strokeStyle=i%5===0?'rgba(245,124,31,.22)':'rgba(140,175,240,.05)'; x.lineWidth=1; x.stroke();
    }
    if(!reduced && !lite) requestAnimationFrame(draw);
  }
  draw();
});

/* ---------- card spotlight + tilt (mouse only) ---------- */
if(finePointer) $$('.tilt').forEach(el=>{
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect(), px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
    el.style.setProperty('--mx',px*100+'%'); el.style.setProperty('--my',py*100+'%');
    if(!reduced) el.style.transform=`perspective(900px) rotateX(${(0.5-py)*5}deg) rotateY(${(px-0.5)*5}deg) translateY(-4px)`;
  });
  el.addEventListener('pointerleave',()=>{ el.style.transform=''; });
});

/* ---------- magnetic buttons ---------- */
if(!reduced && finePointer){
  $$('.magnetic').forEach(b=>{
    b.addEventListener('pointermove',e=>{ const r=b.getBoundingClientRect(); b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*0.18}px,${(e.clientY-r.top-r.height/2)*0.12}px)`; });
    b.addEventListener('pointerleave',()=>{ b.style.transition='transform .6s cubic-bezier(.22,1,.36,1), box-shadow .4s'; b.style.transform=''; setTimeout(()=>b.style.transition='',600); });
  });
}

/* ---------- nav state ---------- */
addEventListener('scroll',()=>{ const n=$('#nav'); if(n) n.classList.toggle('scrolled',scrollY>40); },{passive:true});

/* ---------- project tracker loop (homepage) ---------- */
(function(){
  const fg=$('#ringFg'), pc=$('#ringPct'), stg=$('#stage'); if(!fg) return;
  const STAGES=['Goals mapped','Mentor matched','Session booked','Draft reviewed','Confident to submit']; let i=1;
  function tick(){
    const p=i*20; fg.style.strokeDashoffset=113.1*(1-p/100); pc.textContent=p+'%';
    stg.style.opacity=0; setTimeout(()=>{ stg.textContent=STAGES[i-1]; stg.style.opacity=1; i=i>=5?1:i+1; },250);
    setTimeout(tick, i===5?2600:1500);
  }
  setTimeout(tick, reduced?0:1600);
})();

/* ---------- GSAP motion ---------- */
const endIntro=()=>{ document.documentElement.classList.remove('show-loader'); const l=$('.loader'); if(l) l.style.display='none'; };
if (window.gsap && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  const has=s=>!!$(s);
  if (window.Lenis && !lite){
    const lenis=window.__lenis=new Lenis({lerp:0.12,smoothWheel:true,wheelMultiplier:1});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{ const id=a.getAttribute('href'); if(id.length>1 && $(id)){ e.preventDefault(); lenis.scrollTo(id,{offset:-90}); } }));
    if(location.hash && $(location.hash)) setTimeout(()=>lenis.scrollTo(location.hash,{offset:-90,immediate:true}),60);
  } else {
    document.documentElement.classList.add('native-smooth');
  }
  gsap.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});

  if(has('#ul')){
    /* homepage: short preloader on the first visit of a session, then the hero intro */
    const intro=document.documentElement.classList.contains('show-loader') && has('.loader');
    try{ sessionStorage.setItem('em-intro','1'); }catch(e){}
    const ul=$('#ul'), L=ul.getTotalLength();
    gsap.set(ul,{strokeDasharray:L,strokeDashoffset:L});
    const tl=gsap.timeline({defaults:{ease:'expo.out'},paused:true,onComplete:endIntro});
    if(intro){
      gsap.set('.loader',{clipPath:'inset(0 0 0% 0)'});
      gsap.set('.loader .word span',{yPercent:115});
      const pctEl=$('#loaderPct'), pct={v:0};
      tl.to('.loader .mark',{opacity:1,y:0,duration:.45})
        .to('.loader .word span',{yPercent:0,duration:.6,stagger:.02},'-=.3')
        .to('.loader .meta',{opacity:1,duration:.25},'-=.5')
        .to('.loader .bar i',{scaleX:1,duration:.7,ease:'power2.inOut'},'<')
        .to(pct,{v:100,duration:.7,ease:'power2.inOut',onUpdate:()=>pctEl.textContent=Math.round(pct.v)+'%'},'<')
        .to('.loader .brand',{y:-20,opacity:0,duration:.3,ease:'power2.in'},'+=.05')
        .to('.loader',{clipPath:'inset(0 0 100% 0)',duration:.6,ease:'expo.inOut'},'-=.1')
        .add(endIntro);
    } else {
      endIntro();
    }
    tl.from('.hero h1 .line>span',{yPercent:110,rotate:3,duration:1.1,stagger:.08},intro?'-=.35':0)
      .to(ul,{strokeDashoffset:0,duration:1,ease:'power3.inOut'},'-=.6')
      .from('.h-fade',{y:30,opacity:0,duration:1,stagger:.08},'-=1')
      .from('.quote',{y:60,opacity:0,duration:1.2},'-=1')
      .from('.fc-track',{y:40,opacity:0,duration:1},'-=.85')
      .from('.marquee',{opacity:0,duration:1},'-=.8');
    Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,600))]).then(()=>tl.play());
    if(!lite){
      gsap.to('.fc-track',{y:10,duration:3.6,repeat:-1,yoyo:true,ease:'sine.inOut',delay:3});
    }
    gsap.matchMedia().add('(min-width:1101px)',()=>{
      gsap.to('.hero-grid',{y:-60,opacity:.4,scrollTrigger:{trigger:'.hero',start:'center top',end:'bottom top',scrub:true}});
    });
  } else if(has('.page-hero')){
    /* inner pages: quick, confident entrance */
    const tl=gsap.timeline({defaults:{ease:'expo.out'}});
    tl.from('.page-hero .ph-in',{y:40,opacity:0,duration:1.1,stagger:.08})
      .from('.page-hero .quote, .page-hero .ph-card',{y:50,opacity:0,duration:1.2},'-=.9');
  }
  if(has('.ph-bg')) gsap.from('.ph-bg',{scale:1.12,opacity:0,duration:2.4,ease:'expo.out'});
  if(!lite) $$('.pb-frame img').forEach(img=>gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  if(has('.hero .orb.o1') && !lite) gsap.to('.hero .orb.o1',{yPercent:30,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  $$('h2.split').forEach(h=>{
    const walk=node=>{ [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){ const frag=document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(part=>{ if(!part) return; if(/^\s+$/.test(part)){ frag.append(part); return; } const o=document.createElement('span'); o.style.cssText='display:inline-block;overflow:hidden;vertical-align:top;padding:.22em .08em .28em;margin:-.22em -.08em -.28em'; const i=document.createElement('span'); i.className='wi'; i.style.cssText='display:inline-block;padding:.22em 0 .28em;margin:-.22em 0 -.28em'; i.textContent=part; o.append(i); frag.append(o); }); n.replaceWith(frag); }
      else if(n.nodeType===1){ walk(n); } }); };
    walk(h);
    gsap.from($$('.wi',h),{yPercent:110,duration:1.1,ease:'expo.out',stagger:.035,scrollTrigger:{trigger:h,start:'top 85%'}});
  });
  // Entrance motion uses the independent CSS `translate` property (via --ry), never `transform`,
  // so it can't fight the hover lift / tilt transitions that cards apply to `transform`.
  $$('.reveal, .reveal-group > *, .svc, .step').forEach(el=>el.classList.add('rv'));
  $$('main .eyebrow, main section h2:not(.split)').forEach(el=>{ if(el.closest('.reveal,.reveal-group,.page-hero,.hero')) return; gsap.from(el,{y:22,opacity:0,duration:.9,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 90%'}}); });
  const rise=(targets,dist,extra)=>gsap.from(targets,{'--ry':dist+'px',opacity:0,ease:'expo.out',clearProps:'--ry,opacity',...extra});
  $$('.reveal').forEach(el=>rise(el,30,{duration:1,scrollTrigger:{trigger:el,start:'top 92%'}}));
  $$('.reveal-group').forEach(g=>rise(g.children,40,{duration:1,stagger:.07,scrollTrigger:{trigger:g,start:'top 88%'}}));
  $$('.svc-grid').forEach(g=>rise($$('.svc',g),60,{duration:1.1,stagger:.07,scrollTrigger:{trigger:g,start:'top 85%'}}));
  if(has('.chapters')) gsap.from('.chapters li',{x:-20,opacity:0,duration:.8,ease:'expo.out',stagger:.1,scrollTrigger:{trigger:'.chapters',start:'top 85%'}});

  $$('.count').forEach(el=>{ const to=+el.dataset.to, o={v:0};
    gsap.to(o,{v:to,duration:2.2,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'},onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString('en')}); });

  const st=$('#statement');
  if(st){
    const parts=[];
    st.childNodes.forEach(n=>{ if(n.nodeType===3) n.textContent.split(/(\s+)/).forEach(p=>parts.push({t:p,acc:false})); else parts.push({t:n.textContent,acc:true}); });
    st.innerHTML=parts.map(p=>/^\s+$/.test(p.t)||!p.t?p.t:`<span class="w${p.acc?' acc':''}">${p.t}</span>`).join('');
    const words=$$('.w',st);
    ScrollTrigger.create({trigger:st,start:'top 80%',end:'bottom 45%',scrub:true,onUpdate:s=>{ const n=Math.round(s.progress*words.length); words.forEach((w,i)=>w.classList.toggle('on',i<n)); }});
  }

  if(has('#steps')){
    gsap.matchMedia().add('(min-width:641px)',()=>{gsap.fromTo('.steps .rail i',{scaleX:0,scaleY:1},{scaleX:1,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 75%',end:'bottom 55%',scrub:true}})}).add('(max-width:640px)',()=>{gsap.fromTo('.steps .rail i',{scaleY:0,scaleX:1},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 70%',end:'bottom 60%',scrub:true}})});
    $$('.step').forEach((s,i)=>ScrollTrigger.create({trigger:innerWidth<=640?s:'#steps',start:()=>innerWidth<=640?'top 65%':`top+=${i*40} 70%`,onEnter:()=>s.classList.add('on'),onLeaveBack:()=>s.classList.remove('on')}));
    rise('.step',50,{duration:1,stagger:.12,scrollTrigger:{trigger:'#steps',start:'top 80%'}});
  }
  /* the seal spins in CSS (pages.css), centred on the SVG view box */
  if(has('.cta-box')) gsap.from('.cta-box',{scale:.92,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.cta-box',start:'top 85%'}});
} else {
  $$('.count').forEach(el=>el.textContent=(+el.dataset.to).toLocaleString('en'));
  $$('.step').forEach(s=>s.classList.add('on'));
  endIntro();
  $$('.steps .rail i').forEach(i=>i.style.transform='none');
}

/* footer lists open on tap on phones */
(()=>{const mq=matchMedia('(max-width:640px)');
document.querySelectorAll('.f-grid.f6>div:not(:first-child):not(.f-contact)').forEach(col=>{const h=col.querySelector('h4');if(!h)return;
  h.setAttribute('role','button');h.tabIndex=0;h.setAttribute('aria-expanded','false');
  const t=()=>{if(!mq.matches)return;const o=col.classList.toggle('open');h.setAttribute('aria-expanded',o)};
  h.addEventListener('click',t);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}});});})();

/* reading progress bar + stacking order for homepage service cards */
(()=>{const bar=document.createElement('div');bar.className='read-progress';bar.setAttribute('aria-hidden','true');bar.innerHTML='<i></i>';document.body.appendChild(bar);
const fill=bar.firstChild;let ticking=false;
const upd=()=>{const d=document.documentElement,max=d.scrollHeight-innerHeight;fill.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';ticking=false};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
document.querySelectorAll('#services .svc-grid>.svc').forEach((c,i)=>c.style.setProperty('--i',i));})();


/* phones: book a consultation bar after the hero, hidden near forms and the footer */
(()=>{if(!matchMedia('(max-width:640px)').matches)return;
if(/\/contact(\.html)?$/.test(location.pathname))return;
const logo=document.querySelector('header a.logo');const root=logo?logo.getAttribute('href').replace(/index\.html$/,''):'';
const form=document.querySelector('#quote');
const wa=document.querySelector('a.wa');
const bar=document.createElement('div');bar.className='m-cta';bar.setAttribute('role','region');bar.setAttribute('aria-label','Book a free consultation');
const href=form?'#quote':root+'contact.html';const waSvg=wa?((wa.querySelector('svg')||{}).outerHTML||''):'';bar.innerHTML='<div class="m-txt"><small><i></i>Mentors online now</small><b>Talk to a mentor, free</b></div>'+(wa?'<a class="m-wa" href="'+wa.href+'" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">'+waSvg+'</a>':'')+'<a class="m-book" href="'+href+'">Get a plan <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>';
document.body.appendChild(bar);
if(form)bar.querySelector('.m-book').addEventListener('click',e=>{e.preventDefault();form.scrollIntoView({behavior:'smooth',block:'start'})});
const hide=new Set();
const io=new IntersectionObserver(es=>{es.forEach(x=>x.isIntersecting?hide.add(x.target):hide.delete(x.target));upd()},{threshold:0.05});
document.querySelectorAll('#quote, .quote, .cta-sec, footer').forEach(el=>io.observe(el));
const hero=document.querySelector('.hero, .page-hero');
let t=false;
function upd(){const past=hero?hero.getBoundingClientRect().bottom<0:scrollY>innerHeight;const on=past&&hide.size===0;bar.classList.toggle('show',on);document.body.classList.toggle('m-cta-on',on);t=false}
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd();})();

/* back to top */
(()=>{const b=document.createElement('button');b.type='button';b.className='to-top';b.setAttribute('aria-label','Back to top');
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
document.body.appendChild(b);
b.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
let t=false;const upd=()=>{b.classList.toggle('show',scrollY>innerHeight*1.5);t=false};
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd();})();

/* subjects: one large card at a time. Each card sticks below the header; the next slides over it and the covered one eases back.
   The sticky index on the left follows the card in front and jumps to any subject. */
(function(){
  var wrap=document.querySelector('.sstack'); if(!wrap) return;
  var cards=[].slice.call(wrap.querySelectorAll('.bcard')), links=[].slice.call(wrap.querySelectorAll('.sstack-idx a')), cnt=wrap.querySelector('.sstack-count span');
  var cur=-1;
  function setCur(i){ if(i===cur) return; cur=i; links.forEach(function(a,k){a.classList.toggle('on',k===i);}); if(cnt) cnt.textContent=String(i+1).padStart(2,'0'); }
  function stickTop(c){ return parseFloat(getComputedStyle(c).top)||0; }
  function natTop(i){ var first=cards[0]; var gap=parseFloat(getComputedStyle(wrap.querySelector('.sstack-cards')).rowGap)||0; var base=first.parentNode.getBoundingClientRect().top+scrollY; var y=base; for(var k=0;k<i;k++) y+=cards[k].offsetHeight+gap; return y; }
  function update(){ var best=0; cards.forEach(function(c,i){ if(natTop(i)-stickTop(c)<=scrollY+innerHeight*.35) best=i; }); setCur(best); }
  addEventListener('scroll',function(){ requestAnimationFrame(update); },{passive:true}); update();
  links.forEach(function(a){ a.addEventListener('click',function(e){ e.preventDefault(); var i=+a.dataset.i, y=natTop(i)-stickTop(cards[i])+2; if(window.__lenis) window.__lenis.scrollTo(y,{duration:1.2}); else window.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }); });
  if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cards.forEach(function(c,i){
    var ph=c.querySelector('.bcard-ph');
    gsap.fromTo(ph,{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'top 30%',scrub:.6}});
    var next=cards[i+1]; if(!next) return;
    gsap.fromTo(c,{scale:1,filter:'brightness(1)'},{scale:.92,filter:'brightness(.9)',ease:'none',immediateRender:false,
      scrollTrigger:{trigger:next,start:'top bottom',end:function(){return 'top '+(stickTop(next)+4)+'px';},scrub:.5,invalidateOnRefresh:true}});
  });
})();

/* site search: a nav button (and Ctrl/Cmd K or "/") opens a search over every page; the index loads on first open */
(function(){
  var btns=document.querySelectorAll('[data-search]'); if(!btns.length) return;
  var sc=document.querySelector('script[src*="assets/site.js"]'), base=sc?new URL('../',sc.src).href:'/';
  var wa=(document.querySelector('a[href*="wa.me"]')||{}).href||'contact.html';
  var data=null, loading=null, sel=0, list=[];
  var POP=[['Dissertation help','services/dissertation-mentoring.html'],['SPSS','tools.html'],['Python','courses.html'],['DBA','services/dba-research-help.html'],['Nursing','subjects/nursing.html'],['APA referencing','guides.html'],['Free templates','templates.html']];
  var el=document.createElement('div'); el.className='srch'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Search EducationMent'); el.hidden=true;
  el.innerHTML='<div class="srch-back" data-close></div><div class="srch-box"><div class="srch-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="Search services, subjects, software, guides…" aria-label="Search" autocomplete="off" spellcheck="false"><button type="button" class="srch-x" data-close aria-label="Close search"><span class="k">Esc</span><span class="m">Close</span></button></div><div class="srch-res" role="listbox"></div><div class="srch-foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move · <kbd>Enter</kbd> to open</span><a href="'+wa+'" target="_blank" rel="noopener">Can\u2019t find it? Ask us on WhatsApp</a></div></div>';
  document.body.appendChild(el);
  var inp=el.querySelector('input'), res=el.querySelector('.srch-res');
  var failed=false;
  function load(){ if(data) return Promise.resolve(data); if(!loading) loading=fetch(base+'assets/search-index.json').then(function(r){ if(!r.ok) throw new Error(r.status); return r.json();}).then(function(d){data=d.map(function(x){x.h=(x.t+' '+x.d+' '+x.k+' '+x.y).toLowerCase(); x.tl=x.t.toLowerCase(); return x;}); return data;}).catch(function(){ failed=true; loading=null; return null; }); return loading; }
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function hl(s,toks){ var o=esc(s); toks.forEach(function(t){ if(t.length<2) return; o=o.replace(new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>'); }); return o; }
  function prof(){ try{return JSON.parse(localStorage.getItem('em-profile')||'null')||{};}catch(e){return {};} }
  function render(){
    var q=inp.value.trim().toLowerCase();
    if(!q){ list=POP.map(function(p){return {t:p[0],u:p[1],y:'Popular',d:''};}); sel=0;
      res.innerHTML='<p class="srch-lbl">Popular searches</p><div class="srch-pop">'+POP.map(function(p,i){return '<a href="'+base+p[1]+'" data-i="'+i+'">'+esc(p[0])+'</a>';}).join('')+'</div>'; return; }
    if(!data){ if(failed){ failed=false; res.innerHTML='<p class="srch-none">Search could not load just now. Try again in a moment, or <a href="'+wa+'" target="_blank" rel="noopener">ask us on WhatsApp</a>.</p>'; return; } res.innerHTML='<p class="srch-lbl">Loading…</p>'; load().then(function(d){ if(d||failed) render(); }); return; }
    var toks=q.split(/\s+/).filter(Boolean), me=prof();
    list=data.map(function(x){ var s=0; for(var i=0;i<toks.length;i++){ var t=toks[i]; if(x.h.indexOf(t)<0) return null; s+= x.tl.indexOf(t)>-1 ? (new RegExp('\\b'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(x.tl)?14:9) : (x.k.toLowerCase().indexOf(t)>-1?4:2); }
      if(x.y==='Service'||x.y==='Subject') s+=4; if(x.y==='Page') s+=2; if(me.subject&&x.u.indexOf(me.subject)>-1) s+=5; return {x:x,s:s}; })
      .filter(Boolean).sort(function(a,b){return b.s-a.s||a.x.t.length-b.x.t.length;}).slice(0,8).map(function(r){return r.x;});
    sel=0;
    if(!list.length){ res.innerHTML='<p class="srch-none">No pages match \u201c'+esc(inp.value.trim())+'\u201d. Try a subject, a software name or a service, or <a href="'+wa+'" target="_blank" rel="noopener">ask us on WhatsApp</a>.</p>'; return; }
    res.innerHTML=list.map(function(x,i){ return '<a class="srch-hit'+(i===0?' on':'')+'" role="option" href="'+base+x.u+'" data-i="'+i+'"><span class="srch-y">'+esc(x.u?x.y:'Home')+'</span><span class="srch-t">'+hl(x.u?x.t:'EducationMent home',toks)+'</span>'+(x.d?'<span class="srch-d">'+hl(x.d,toks)+'</span>':'')+'</a>'; }).join('');
  }
  function move(d){ var hits=res.querySelectorAll('.srch-hit'); if(!hits.length) return; sel=(sel+d+hits.length)%hits.length; hits.forEach(function(h,i){h.classList.toggle('on',i===sel);}); hits[sel].scrollIntoView({block:'nearest'}); }
  var last=null;
  function open(){ last=document.activeElement; el.hidden=false; document.documentElement.classList.add('srch-open'); if(window.__lenis) window.__lenis.stop(); requestAnimationFrame(function(){el.classList.add('on');}); inp.value=''; render(); load(); setTimeout(function(){inp.focus();},30); }
  function close(){ el.classList.remove('on'); document.documentElement.classList.remove('srch-open'); if(window.__lenis) window.__lenis.start(); setTimeout(function(){el.hidden=true;},200); if(last&&last.focus) last.focus(); }
  btns.forEach(function(b){ b.addEventListener('click',function(e){e.preventDefault();open();}); });
  el.addEventListener('click',function(e){ if(e.target.closest('[data-close]')) close(); });
  inp.addEventListener('input',render);
  inp.addEventListener('keydown',function(e){ if(e.key==='ArrowDown'){e.preventDefault();move(1);} else if(e.key==='ArrowUp'){e.preventDefault();move(-1);} else if(e.key==='Enter'){ var h=res.querySelectorAll('.srch-hit')[sel]; if(h){e.preventDefault(); location.href=h.href;} } });
  document.addEventListener('keydown',function(e){
    if(!el.hidden&&e.key==='Escape'){ e.preventDefault(); close(); return; }
    var typing=/input|textarea|select/i.test((e.target.tagName||''))||e.target.isContentEditable;
    if(el.hidden&&((e.key==='k'||e.key==='K')&&(e.ctrlKey||e.metaKey)||(e.key==='/'&&!typing))){ e.preventDefault(); open(); }
  });
  if(/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelectorAll('.nav-search kbd').forEach(function(k){k.textContent='\u2318K';});
})();

/* personal filter: the hero asks for level and subject, saved on this device only. Across the site, service and subject
   cards that do not fit are tucked away behind a "Show all" bar, and every consultation form is prefilled. */
(function(){
  var KEY='em-profile';
  var ALL=['Undergraduate',"Master's / MBA",'PhD','DBA','B.Tech / BE / BCA','MCA / M.Tech','Working professional'];
  var SVC={
    'dissertation-mentoring':['Undergraduate',"Master's / MBA",'PhD','B.Tech / BE / BCA','MCA / M.Tech'],
    'research-writing-coaching':['Undergraduate',"Master's / MBA",'PhD','B.Tech / BE / BCA','MCA / M.Tech','Working professional'],
    'research-proposal-guidance':["Master's / MBA",'PhD','DBA','MCA / M.Tech'],
    'data-analysis-training':ALL,
    'programming-tutoring':['Undergraduate',"Master's / MBA",'B.Tech / BE / BCA','MCA / M.Tech','Working professional'],
    'engineering-software-training':['Undergraduate',"Master's / MBA",'B.Tech / BE / BCA','MCA / M.Tech','Working professional'],
    'live-sessions':ALL,
    'presentation-viva-coaching':['Undergraduate',"Master's / MBA",'PhD','DBA','B.Tech / BE / BCA','MCA / M.Tech'],
    'career-readiness':['Undergraduate',"Master's / MBA",'PhD','B.Tech / BE / BCA','MCA / M.Tech','Working professional'],
    'dba-research-help':['DBA'],
    'final-year-project-mentoring':['B.Tech / BE / BCA','MCA / M.Tech'],
    'phd-publication-guidance':['PhD']
  };
  // services that only make sense for some subjects (the rest fit every subject)
  var BYSUB={
    'programming-tutoring':['computer-science','it','engineering','mathematics','sciences'],
    'engineering-software-training':['engineering','mathematics'],
    'final-year-project-mentoring':['computer-science','it','engineering'],
    'data-analysis-training':['international-business-management','computer-science','medical','mathematics','finance','sciences','nursing','it','engineering']
  };
  function fits(s,p){ p={level:p.level==='other'?'':p.level==='Diploma or college course'?'Undergraduate':p.level,subject:p.subject==='other'?'':p.subject}; return (!p.level||!SVC[s]||SVC[s].indexOf(p.level)>-1)&&(!p.subject||!BYSUB[s]||BYSUB[s].indexOf(p.subject)>-1); }
  window.__emFits=fits; window.__emSpec=function(s){ return (SVC[s]||ALL).length+(BYSUB[s]?0:3); };
  function get(){ try{return JSON.parse(localStorage.getItem(KEY)||'null')||{};}catch(e){return {};} }
  function set(p){ try{ if(p.level||p.subject) localStorage.setItem(KEY,JSON.stringify(p)); else localStorage.removeItem(KEY);}catch(e){} }
  function slugOf(el,kind){ var a=el.matches('a[href]')?el:el.querySelector('a[href*="'+kind+'/"]'); var m=a&&a.getAttribute('href').match(new RegExp(kind+'/([a-z0-9-]+)\\.html')); return m?m[1]:''; }
  function subjName(slug){ var o=document.querySelector('[data-pfilter] select[name=subject] option[value="'+slug+'"]'); if(o) return o.textContent; return slug.replace(/-/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase();}); }
  function label(p){ if(p.level==='other'&&p.subject==='other') return 'a course not in our list'; return [p.level==='other'?'another level':p.level, p.subject==='other'?'another subject':(p.subject?subjName(p.subject):'')].filter(Boolean).join(' · '); }

  function apply(){
    var p=get(); var main=document.querySelector('main')||document.body;
    // reset
    [].forEach.call(main.querySelectorAll('.pf-hide'),function(e){e.classList.remove('pf-hide');});
    [].forEach.call(main.querySelectorAll('.pf-bar'),function(e){e.remove();});
    [].forEach.call(main.querySelectorAll('.pf-mine'),function(e){e.classList.remove('pf-mine');}); [].forEach.call(main.querySelectorAll('.pf-marked'),function(e){e.classList.remove('pf-marked');});
    var groups=[];
    function group(sel,kind,test){ var els=[].slice.call(main.querySelectorAll(sel)); if(!els.length) return; var byParent=new Map(); els.forEach(function(e){ if(e.closest('.mega,.mobile-menu,footer')) return; var g=byParent.get(e.parentNode)||[]; g.push(e); byParent.set(e.parentNode,g); }); byParent.forEach(function(list,parent){ groups.push({parent:parent,list:list,kind:kind,test:test}); }); }
    if((p.level&&p.level!=='other')||(p.subject&&p.subject!=='other')){ var svcTest=function(e){ return fits(slugOf(e,'services'),p); }; group('.svc','services',svcTest); group('.india-card','services',svcTest); }
    if(p.subject&&p.subject!=='other'){ var subTest=function(e){ return slugOf(e,'subjects')===p.subject; }; group('.bcard','subjects',subTest); group('a.subj','subjects',subTest); }
    groups.forEach(function(g){
      var keep=g.list.filter(g.test);
      if(!keep.length||keep.length===g.list.length){ if(g.kind==='services'&&!keep.length){ var sec=g.parent.closest('section'); if(sec&&sec.classList.contains('india-sec')) sec.classList.add('pf-hide'); } return; }
      g.list.forEach(function(e){ if(keep.indexOf(e)<0) e.classList.add('pf-hide'); else e.classList.add('pf-mine'); });
      var what=g.kind==='services'?(keep.length===1?'service':'services'):(keep.length===1?'subject':'subjects');
      var bar=document.createElement('div'); bar.className='pf-bar';
      bar.innerHTML='<span><b>'+keep.length+' of '+g.list.length+'</b> '+what+' shown for <b>'+label(p).replace(/</g,'&lt;')+'</b></span><span class="pf-acts"><button type="button" data-pf-all>Show all</button><button type="button" data-pf-change>Change</button></span>';
      var anchor=g.parent.closest('.sstack')||g.parent; anchor.parentNode.insertBefore(bar,anchor);
      bar.querySelector('[data-pf-all]').addEventListener('click',function(){ g.list.forEach(function(e){e.classList.remove('pf-hide');}); g.parent.classList.add('pf-marked'); var st=g.parent.closest('.sstack'); if(st) st.classList.remove('pf-single'); bar.querySelector('span').innerHTML='Showing all <b>'+g.list.length+'</b> '+(g.kind==='services'?'services':'subjects')+'. Yours are marked.'; this.remove(); refresh(); });
      bar.querySelector('[data-pf-change]').addEventListener('click',function(){ var f=document.querySelector('[data-pfilter]'); if(f){ (window.__lenis?window.__lenis.scrollTo(0,{duration:1}):window.scrollTo({top:0,behavior:'smooth'})); setTimeout(function(){ var s=f.querySelector('select'); s&&s.focus(); },700); } else location.href=(document.querySelector('.logo')||{}).href||'/'; });
    });
    // the stack: a single remaining card should not stick
    var stack=document.querySelector('.sstack'); if(stack){ stack.classList.toggle('pf-single',!!stack.querySelector('.bcard.pf-hide')); }
    // forms: prefill level everywhere, subject except on subject pages (they already name theirs)
    [].forEach.call(document.querySelectorAll('select[name=level]:not([data-pfilter] *)'),function(s){ if(p.level&&[].some.call(s.options,function(o){return o.value===p.level||o.text===p.level;})) s.value=p.level; });
    if(p.subject&&!/\/subjects\//.test(location.pathname)){ var nm=subjName(p.subject); [].forEach.call(document.querySelectorAll('select[name=subject]:not([data-pfilter] *)'),function(s){ [].forEach.call(s.options,function(o){ if(o.text===nm||o.value===nm) s.value=o.value; }); }); }
    // hero form state
    var f=document.querySelector('[data-pfilter]'); if(f){ f.level.value=p.level||''; f.subject.value=p.subject||''; var on=f.querySelector('.pf-on'); on.hidden=!(p.level||p.subject); f.classList.toggle('is-set',!on.hidden); on.querySelector('.pf-txt').innerHTML=on.hidden?'':'Personalised for <b>'+label(p).replace(/</g,'&lt;')+'</b>'; }
    document.dispatchEvent(new CustomEvent('em-profile',{detail:p}));
    refresh();
  }
  function refresh(){ if(window.ScrollTrigger) requestAnimationFrame(function(){ ScrollTrigger.refresh(); }); }
  var f=document.querySelector('[data-pfilter]');
  if(f){
    f.addEventListener('submit',function(e){ e.preventDefault(); var p={level:f.level.value,subject:f.subject.value}; set(p); apply(); var t=document.getElementById('pf-plan'); if(!t||t.hidden) t=document.getElementById('services'); if(t&&(p.level||p.subject)){ var y=t.getBoundingClientRect().top+scrollY-70; window.__lenis?window.__lenis.scrollTo(y,{duration:1.2}):window.scrollTo({top:y,behavior:'smooth'}); } });
    f.querySelector('.pf-clear').addEventListener('click',function(){ set({}); apply(); });
  }
  apply();
})();



/* contact form: a university card without its own page links here with ?uni=, so the message starts with it */
(function(){ var m=location.search.match(/[?&]uni=([^&]+)/); if(!m) return; var uni; try{ uni=decodeURIComponent(m[1].replace(/\+/g,' ')).slice(0,120); }catch(e){ return; } var t=document.getElementById('c-msg')||document.querySelector('form textarea'); if(t&&!t.value) t.value='I study at '+uni+'. '; })();

/* universities page: country tabs, city tabs, two rows of cards, one search across every country,
   and a live dotted world map behind it as decoration (the tabs do the work; the map follows them) */
(function(){
  var root=document.querySelector('.unis'); if(!root) return;
  root.classList.add('is-live');
  var ctabs=[].slice.call(root.querySelectorAll('.uw-tabs button')), panels=[].slice.call(root.querySelectorAll('.uw-panel')), inp=root.querySelector('.uw-bar input'), none=root.querySelector('.ud-none'), pins=[].slice.call(root.querySelectorAll('.um-pin'));
  var ORDER=['uk','canada','australia','usa','uae','new-zealand','europe','india'], cur=ctabs[0]&&ctabs[0].dataset.c;
  function press(list,btn){ list.forEach(function(x){ var on=x===btn; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); }); }
  function refresh(){ if(window.ScrollTrigger) requestAnimationFrame(function(){ ScrollTrigger.refresh(); }); }
  function setCountry(c){ cur=c; panels.forEach(function(p){ p.toggleAttribute('data-off',p.dataset.c!==c); }); press(ctabs,ctabs.filter(function(b){return b.dataset.c===c;})[0]); pins.forEach(function(p){ p.classList.toggle('on',p.dataset.c===c); }); if(map) map.select(ORDER.indexOf(c)+1); refresh(); }
  ctabs.forEach(function(b){ b.addEventListener('click',function(){ if(inp.value){ inp.value=''; search(); } setCountry(b.dataset.c); }); });
  pins.forEach(function(p){ p.addEventListener('click',function(){ setCountry(p.dataset.c); }); });
  panels.forEach(function(p){
    var tabs=[].slice.call(p.querySelectorAll('.ud-tabs button')), groups=[].slice.call(p.querySelectorAll('.ud-g'));
    tabs.forEach(function(b){ b.addEventListener('click',function(){ press(tabs,b); groups.forEach(function(g){ g.toggleAttribute('data-off',g.dataset.g!==b.dataset.g); g.classList.remove('open'); }); refresh(); }); });
    [].forEach.call(p.querySelectorAll('.uc-more'),function(m){ m.addEventListener('click',function(){ var g=m.closest('.ud-g'), open=!g.classList.contains('open'); g.classList.toggle('open',open); m.setAttribute('aria-expanded',open); if(!open){ var y=p.getBoundingClientRect().top+scrollY-90; if(y<scrollY) (window.__lenis?window.__lenis.scrollTo(y,{duration:.9}):window.scrollTo({top:y,behavior:'smooth'})); } refresh(); }); });
  });
  function search(){
    var q=inp.value.trim().toLowerCase(); root.classList.toggle('searching',!!q); var any=false;
    panels.forEach(function(p){ var pn=0; [].forEach.call(p.querySelectorAll('.ud-g'),function(g){ var n=0, city=g.querySelector('h3').textContent.toLowerCase();
      [].forEach.call(g.querySelectorAll('li'),function(li){ var ok=!q||li.dataset.q.indexOf(q)>-1||city.indexOf(q)>-1; li.hidden=!ok; if(ok) n++; });
      g.classList.toggle('nomatch',!!q&&!n); pn+=n; }); p.classList.toggle('nomatch',!!q&&!pn); if(pn) any=true; });
    none.hidden=!q||any; var ask=none.querySelector('[data-ask]'); if(ask) ask.href='contact.html'+(q?'?uni='+encodeURIComponent(inp.value.trim()):'')+'#quote'; var first=panels.filter(function(p){return !p.classList.contains('nomatch');})[0]; if(q&&first&&map){ map.select(ORDER.indexOf(first.dataset.c)+1); pins.forEach(function(p){ p.classList.toggle('on',p.dataset.c===first.dataset.c); }); } else if(!q) setCountry(cur); else refresh();
  }
  inp.addEventListener('input',search);

  /* the map */
  var map=null, cv=root.querySelector('.um-map'); if(!cv||!cv.getContext) { setCountry(cur); return; }
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches, ctx=cv.getContext('2d'), data=null, sel=1, mix=[], tw=[], W=0, H=0, dpr=1, t0=performance.now(), vis=true, raf=0;
  var LL={1:[53.5,-2],2:[50,-97],3:[-26,134],4:[39,-98],5:[24.4,54.4],6:[-41,174],7:[48.5,10],8:[22,79]};
  function size(){ var r=cv.getBoundingClientRect(); dpr=Math.min(2,window.devicePixelRatio||1); W=r.width; H=r.height; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  function xy(ll){ return [ (ll[1]+180)/360*W, (76-ll[0])/360*data.W/data.H*H ]; }
  function draw(now){
    if(!data) return; var t=(now-t0)/1000, sx=W/data.W, sy=H/data.H, r=Math.max(1.1,Math.min(2.2,W/560));
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<data.d.length;i++){ var d=data.d[i], c=d[2], m=mix[i];
      var target=c&&c===sel?1:0; m+=(target-m)*0.08; mix[i]=m;
      var a=c?0.30:0.16, tv=tw[i]; if(!still&&tv){ var ph=Math.sin(t*tv[0]+tv[1]); if(ph>0.92) a+= (ph-0.92)*4; }
      var R=8+237*m, G=26+98*m, B=58-27*m; ctx.fillStyle='rgba('+(R|0)+','+(G|0)+','+(B|0)+','+(a+m*0.34).toFixed(3)+')';
      ctx.beginPath(); ctx.arc(d[0]*sx,d[1]*sy,r*(1+m*0.25),0,6.283); ctx.fill(); }
    // arcs from the selected country to the others, with a light travelling along each
    var from=xy(LL[sel]); for(var k=1;k<=8;k++){ if(k===sel) continue; var to=xy(LL[k]), mx=(from[0]+to[0])/2, my=(from[1]+to[1])/2-Math.min(140,Math.hypot(to[0]-from[0],to[1]-from[1])*0.32);
      ctx.strokeStyle='rgba(245,124,31,.28)'; ctx.lineWidth=1.2; ctx.setLineDash([3,5]); ctx.lineDashOffset=still?0:-t*14; ctx.beginPath(); ctx.moveTo(from[0],from[1]); ctx.quadraticCurveTo(mx,my,to[0],to[1]); ctx.stroke(); ctx.setLineDash([]);
      if(!still){ var u=((t*0.22)+k*0.17)%1, ix=(1-u)*(1-u)*from[0]+2*(1-u)*u*mx+u*u*to[0], iy=(1-u)*(1-u)*from[1]+2*(1-u)*u*my+u*u*to[1]; var gr=ctx.createRadialGradient(ix,iy,0,ix,iy,7); gr.addColorStop(0,'rgba(245,124,31,.95)'); gr.addColorStop(1,'rgba(245,124,31,0)'); ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(ix,iy,7,0,6.283); ctx.fill(); } }
  }
  function loop(now){ draw(now); if(!still&&vis) raf=requestAnimationFrame(loop); else raf=0; }
  function kick(){ if(!raf) raf=requestAnimationFrame(loop); }
  map={ select:function(i){ sel=i; if(still){ for(var k=0;k<mix.length;k++) mix[k]=data&&data.d[k][2]===i?1:0; requestAnimationFrame(draw); } else kick(); } };
  var base=(document.querySelector('script[src*="site.js"]')||{}).getAttribute?document.querySelector('script[src*="site.js"]').getAttribute('src').replace(/assets\/site\.js.*$/,''):'';
  fetch(base+'assets/world-dots.json').then(function(r){return r.json();}).then(function(j){ data=j; for(var i=0;i<j.d.length;i++){ mix.push(j.d[i][2]===sel?1:0); tw.push(Math.random()<0.18?[0.6+Math.random()*1.6,Math.random()*6.28]:0); } size(); if(still) draw(performance.now()); else kick(); }).catch(function(){});
  addEventListener('resize',function(){ if(data){ size(); still?draw(performance.now()):kick(); } });
  if('IntersectionObserver' in window) new IntersectionObserver(function(e){ vis=e[0].isIntersecting; if(vis&&!still) kick(); }).observe(cv);
  setCountry(cur);
})();

/* "Your plan": once a visitor picks a level or subject, the homepage shows one focused panel under the hero:
   the services that fit (most specific first), their subject, the software and the free guides for their level. */
(function(){
  var sec=document.getElementById('pf-plan'), dEl=document.getElementById('pf-data'); if(!sec||!dEl) return;
  var D=JSON.parse(dEl.textContent), box=sec.querySelector('[data-plan]');
  function e(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  var ARR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function wa(msg){ return 'https://wa.me/'+D.wa+'?text='+encodeURIComponent(msg); }
  function draw(p){
    if(!p||!(p.level||p.subject)){ sec.hidden=true; box.innerHTML=''; return; }
    var unl=p.level==='other'||p.subject==='other'; p={level:p.level==='other'?'':p.level,subject:p.subject==='other'?'':p.subject};
    if(!p.level&&!p.subject){ box.innerHTML=ask(p,true); sec.hidden=false; bindAsk(p); return; }
    var fits=window.__emFits||function(){return true;}, spec=window.__emSpec||function(){return 0;};
    var sv=Object.keys(D.svc).filter(function(s){ return fits(s,p); }).sort(function(a,b){ return spec(a)-spec(b); }).slice(0,4);
    var sub=p.subject&&D.sub[p.subject], gd=p.level&&D.lv[p.level]||[];
    var who=[p.level, sub&&sub.n].filter(Boolean).join(' · ');
    var h='<div class="pp-head"><div><span class="eyebrow">Your plan</span><h2>Help for <span class="serif">'+e(who)+'</span></h2></div><p>Only what fits you. The rest of the site is still below.</p></div><div class="pp-grid">';
    h+='<div class="pp-col pp-svc"><h3>Start here</h3>'+sv.map(function(s,i){ var v=D.svc[s]; return '<a class="pp-s'+(i===0?' top':'')+'" href="'+v[1]+'"><span class="ic">'+v[3]+'</span><span class="t"><b>'+e(v[0])+'</b><small>'+e(v[2])+'</small></span><i>'+ARR+'</i></a>'; }).join('')+'</div>';
    h+='<div class="pp-col pp-side">';
    if(sub){ h+='<a class="pp-sub" href="'+sub.u+'"><span class="ph" style="background-image:url(\''+sub.img+'\')"></span><span class="t"><small>Your subject</small><b>'+e(sub.n)+'</b></span><i>'+ARR+'</i></a>';
      if(sub.mods.length) h+='<div class="pp-chips">'+sub.mods.map(function(m){return '<span>'+e(m)+'</span>';}).join('')+'</div>';
      if(sub.tools.length) h+='<h3>Software you will use</h3><div class="pp-tools">'+sub.tools.map(function(t){ return '<span>'+(t[1]?'<img src="'+t[1]+'" alt="" width="22" height="22">':'')+e(t[0])+'</span>'; }).join('')+'</div>'; }
    var links=gd.concat(sub?sub.more:[]).filter(function(x,i,a){ return a.findIndex(function(y){return y[1]===x[1];})===i; }).slice(0,6);
    if(links.length) h+='<h3>'+(p.level?'Free guides for '+e(p.level):'Free guides')+'</h3><ul class="pp-links">'+links.map(function(x){ return '<li><a href="'+x[1]+'">'+e(x[0])+ARR+'</a></li>'; }).join('')+'</ul>';
    h+='</div></div>'+(unl?ask(p,false):'')+'<div class="pp-cta"><a class="btn btn-primary" href="#quote">Book a free consultation'+ARR+'</a><span>Your level and subject are already filled in.</span>'+(unl?'':'<a class="pp-wa" href="'+wa('Hi EducationMent, I am '+aOf(p)+'. I am looking for help with ')+'" target="_blank" rel="noopener">Not quite right? Tell us what you need on WhatsApp'+ARR+'</a>')+'</div>';
    box.innerHTML=h; sec.hidden=false; if(unl) bindAsk(p);
  }
  function aOf(p){ var sub=p.subject&&D.sub[p.subject]; return (p.level?'a '+p.level+' student':'a student')+(sub?' in '+sub.n:''); }
  // shown when the level or subject is not in our lists: they type their course and send it to a mentor
  function ask(p,alone){
    var x='<div class="pp-ask'+(alone?' alone':'')+'">'+(alone?'<span class="eyebrow">Not listed?</span><h2>We cover more than <span class="serif">we list.</span></h2>':'<h3>Your course is not in our list</h3>')+
      '<p>Tell us your course or topic and a mentor who knows it will reply on WhatsApp.</p>'+
      '<form class="pp-askf"><label class="sr-only" for="pp-course">Your course or topic</label><input id="pp-course" name="course" type="text" maxlength="120" placeholder="e.g. Architecture, Public health, Psychology" autocomplete="off"><a class="btn btn-primary pp-askgo" href="'+wa('Hi EducationMent, I am '+aOf(p)+'. My course is not on your list. ')+'" target="_blank" rel="noopener">Ask on WhatsApp'+ARR+'</a></form>'+
      (alone?'<p class="pp-alt">Prefer email? <a href="#quote">Book a free consultation</a> and write your course in the message.</p>':'')+'</div>';
    return x;
  }
  function bindAsk(p){ var i=box.querySelector('#pp-course'), a=box.querySelector('.pp-askgo'); if(!i||!a) return;
    function upd(){ var c=i.value.trim(); a.href=wa('Hi EducationMent, I am '+aOf(p)+'. '+(c?'My course is '+c+'. ':'My course is not on your list. ')+'Can you help?'); }
    i.addEventListener('input',upd); upd();
    box.querySelector('.pp-askf').addEventListener('submit',function(e){ e.preventDefault(); a.click(); }); }
  document.addEventListener('em-profile',function(ev){ draw(ev.detail); });
  try{ draw(JSON.parse(localStorage.getItem('em-profile')||'null')); }catch(_){}
})();
