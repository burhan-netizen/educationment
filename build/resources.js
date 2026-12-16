// Free resources: student tools (calculators and generators), topic and project idea pages, and Word templates.
// Called from seo-pages.js with the shared helpers.
const fs = require('fs');
const path = require('path');

module.exports = function resources(x, h) {
  const { pages, pageHero, faq, cta, ic, esc, ARR, crumbLD, faqLD, SITE, SERVICES, TUTORS } = x;
  const { page, secHead, guideGrid, G } = h;
  const TOOLS = require('./content/student-tools.js');
  const TOPICS = require('./content/topics.js');
  const SVC = Object.fromEntries(SERVICES.map(s => [s.slug, s]));
  const T = Object.fromEntries(TUTORS.map(t => [t.slug, t]));
  const WEB3 = (fs.readFileSync(path.join(__dirname, '..', 'assets', 'site.js'), 'utf8').match(/web3key:'([^']+)'/) || [])[1] || '';
  const strip = s => s.replace(/<[^>]+>/g, '');

  const TEMPLATES = [
    { file: 'dissertation-template.docx', name: 'Dissertation template', icon: 'book', for: 'Undergraduate and Master\'s', desc: 'Title page, declaration, abstract and all six chapters with headings, suggested word counts and guidance notes on what to write in each section.' },
    { file: 'research-proposal-template.docx', name: 'Research proposal template', icon: 'edit', for: 'Dissertation and PhD applicants', desc: 'Ten sections from working title to methodology and ethics, with a ready made timeline table and notes on what supervisors look for.' },
    { file: 'literature-review-matrix.docx', name: 'Literature review matrix', icon: 'layers', for: 'Anyone writing a literature review', desc: 'A landscape table to record each source\'s aim, method, findings, strengths and themes, with a worked example, so patterns and gaps stand out.' },
    { file: 'ats-cv-template.docx', name: 'ATS friendly CV template', icon: 'user', for: 'Graduates and job seekers', desc: 'A clean one column CV that applicant tracking systems can read, with sections and example bullet points for students and graduates.' },
  ];

  const toolCard = (R, t) => `<a class="svc tilt" href="${R}student-tools/${t.slug}.html">
        <span class="idx">Free tool</span>
        <span class="ic">${ic(t.icon)}</span>
        <h3>${esc(t.name.charAt(0).toUpperCase() + t.name.slice(1))}</h3>
        <p>${esc(t.desc.split('. ')[0].replace(/^Free /, '').replace(/^./, c => c.toUpperCase()))}.</p>
        <span class="more">Use it free <i>${ARR}</i></span>
      </a>`;
  const topicCard = (R, t) => `<a class="svc tilt" href="${R}topics/${t.slug}.html">
        <span class="idx">${t.kind === 'project' ? 'Project ideas' : 'Topic ideas'}</span>
        <span class="ic">${ic(t.kind === 'project' ? 'gear' : 'bulb')}</span>
        <h3>${esc(topicH(t))}</h3>
        <p>${t.groups.reduce((n, g) => n + g[1].length, 0)} ideas in ${t.groups.length} areas: ${esc(t.groups.map(g => g[0].split(' and ')[0].toLowerCase()).slice(0, 3).join(', '))} and more.</p>
        <span class="more">See the ideas <i>${ARR}</i></span>
      </a>`;
  const topicH = t => t.kind === 'project' ? `${t.name} final year project ideas` : `${t.name} dissertation topics`;
  const appLD = (t, p) => ({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name.charAt(0).toUpperCase() + t.name.slice(1), url: SITE + p,
    applicationCategory: 'EducationalApplication', operatingSystem: 'Any (runs in your browser)', description: t.desc, isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': SITE + '/#org' } });
  const helpBox = (R, svc, text) => `<div class="tool-help reveal">
      <span class="gc-ic">${ic(svc.icon)}</span>
      <div><h2 class="th-h">${text}</h2><p>${esc(svc.short)} Live, one to one, with a mentor in your subject.</p></div>
      <a href="${R}services/${svc.slug}.html" class="btn btn-primary">${esc(svc.menu)} <span class="arr">${ARR}</span></a>
    </div>`;

  /* ---------------- lead magnets: shared form fields ---------------- */
  function fld(name, label, input, wide) { return `<div class="field${wide ? ' wide' : ''}"><label for="lf-${name}">${label}</label>${input}</div>`; }
  function inp(name, label, o = {}) {
    return fld(name, label + (o.req ? '' : ' <span class="opt">(optional)</span>'), `<input id="lf-${name}" name="${name}" type="${o.type || 'text'}"${o.req ? ' required' : ''}${o.kind ? ` data-kind="${o.kind}"` : ''}${o.ac ? ` autocomplete="${o.ac}"` : ''}${o.ph ? ` placeholder="${o.ph}"` : ''}${o.msg ? ` data-msg="${o.msg}"` : ''}>`, o.wide);
  }
  function sel(name, label, opts, req) {
    return fld(name, label, `<select id="lf-${name}" name="${name}"${req ? ' required data-msg="Please choose one."' : ''}><option value="">Choose…</option>${opts.map(x => `<option>${x}</option>`).join('')}</select>`);
  }
  const COUNTRIES_OPT = ['India', 'United Kingdom', 'United States', 'Canada', 'Australia', 'New Zealand', 'United Arab Emirates', 'Europe (other)', 'Other'];
  const LEVELS_OPT = ['Diploma or college course', 'Undergraduate', 'Master\'s / MBA', 'PhD', 'DBA', 'B.Tech / BE / BCA', 'MCA / M.Tech', 'Working professional', 'Other'];
  const F = {
    name: inp('name', 'Your name', { req: true, ac: 'name', msg: 'Please enter your name.' }),
    email: inp('email', 'Email', { req: true, type: 'email', kind: 'email', ac: 'email', msg: 'Please enter your email.' }),
    wa: inp('whatsapp', 'WhatsApp number', { type: 'tel', kind: 'phone', ac: 'tel', ph: '+91 98765 43210' }),
    waOpt: inp('whatsapp', 'WhatsApp number', { type: 'tel', kind: 'phone', ac: 'tel', ph: '+91 98765 43210' }),
    country: sel('country', 'Country you study in', COUNTRIES_OPT, true),
    level: sel('level', 'Level of study', LEVELS_OPT, true),
    uni: inp('university', 'University or college', { ac: 'organization' }),
    course: inp('course', 'Course or subject', { req: true, ph: 'e.g. MSc Marketing, B.Tech CSE', msg: 'Please tell us your course or subject.' }),
  };
  const consent = (txt) => `<label class="chk lf-tips"><input type="checkbox" name="tips" value="yes"> ${txt || 'Send me occasional study tips and free resources by email or WhatsApp (optional, unsubscribe any time)'}</label>`;
  const legal = R => `<p class="lf-small">We use your details to reply to this request, as described in our <a href="${R}privacy.html">privacy policy</a>. We never sell your data.</p>`;
  function resultMail(t) {
    return `<div class="result-mail lead-card" hidden data-tool="${esc(t.name)}" data-source="${t.mail.source}" data-need="${t.mail.need}">
      <div class="rm-head"><span class="gc-ic">${ic('mail')}</span><div><h3>${t.mail.label}</h3><p>Get ${t.mail.what} in your inbox so you can come back to it.</p></div></div>
      <form class="lf-grid" data-type="Tool result" data-subject="Tool result: ${esc(t.name)}">
        ${F.name}${F.email}${F.waOpt}
        <div class="field wide">${consent()}</div>
        <div class="field wide"><button class="btn btn-primary" type="submit">Email it to me <span class="arr">${ARR}</span></button><p class="lead-err" role="alert"></p></div>
      </form>
      <div class="lead-done" hidden><b>Sent.</b> Check your inbox in a few minutes (and your spam folder, just in case).</div>
    </div>`;
  }

  /* ---------------- tool pages ---------------- */
  TOOLS.forEach(t => {
    const R = '../', p = `/student-tools/${t.slug}`, svc = SVC[t.svc];
    const js = '(function' + t.run.toString().replace(/^run\s*/, '') + ')();';
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Free tools', R + 'student-tools.html'], [esc(t.name.charAt(0).toUpperCase() + t.name.slice(1))]], eyebrow: 'Free student tool · no sign up', h1: t.h1, lead: t.lead, solo: true, ctas: false })}
<section class="sec tool-sec">
  <div class="wrap">
    <div class="calc" id="tool">
      ${t.html}
    </div>
    <p class="tool-note">Runs entirely in your browser: nothing you enter is sent to us. Results are estimates, so always check your university's own rules.</p>
    ${t.mail ? resultMail(t) : ''}
    ${helpBox(R, svc, 'Want help improving the result?')}
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    <article class="guide tool-guide">
      ${t.how.map(([hh, html]) => `<h2>${hh}</h2>\n      ${html}`).join('\n      ')}
    </article>
  </div>
</section>
${faq(t.faqs, undefined, R)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Keep going', 'More free <span class="serif">tools.</span>', `<a class="more-link" href="${R}student-tools.html">All free tools</a>`)}
    <div class="svc-grid three">${TOOLS.filter(o => o !== t).slice(0, 3).map(o => toolCard(R, o)).join('\n')}</div>
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">Related guides:</p>
    <div class="chips reveal-group">${t.guides.map(s => G[s]).filter(Boolean).map(g => `<a href="${R}guides/${g.slug}.html">${ic(g.icon)}${esc(g.title.split(':')[0])}</a>`).join('')}<a href="${R}templates.html">${ic('doc')}Free Word templates</a></div>
  </div>
</section>
${cta(R, 'Prefer to work it out <span class="serif">with a mentor?</span>', R + 'contact.html#quote')}
<script>${js}</script>`;
    page(`student-tools/${t.slug}.html`, R, `${t.title} | EducationMent`, t.desc, { path: p, og: 'free-tools', priority: 0.8,
      ld: [appLD(t, p), crumbLD([['Home', '/'], ['Free tools', '/student-tools'], [t.name, p]]), faqLD(t.faqs)] }, 'free', R + 'contact.html#quote', body);
  });

  /* ---------------- topic pages ---------------- */
  TOPICS.forEach(t => {
    const R = '../', p = `/topics/${t.slug}`, svc = SVC[t.svc], tut = T[t.tutor], n = t.groups.reduce((a, g) => a + g[1].length, 0);
    const isP = t.kind === 'project';
    const title = isP ? `${n} ${t.name} Final Year Project Ideas (${new Date().getFullYear()})` : `${n} ${t.name} Dissertation Topics and Ideas`;
    const desc = isP ? `${n} ${t.name} final year project ideas in ${t.groups.map(g => /^[A-Z][a-z]*[ ,]/.test(g[0]) ? g[0][0].toLowerCase() + g[0].slice(1) : g[0]).slice(0, 3).join(', ')}, with tips on choosing one and preparing for your viva.`
      : `${n} ${t.name.toLowerCase()} dissertation topics for undergraduate and Master's students, grouped by area, with tips on narrowing your topic.`;
    const tips = isP
      ? [['Match it to your skills', 'Choose tools you can learn in time and explain confidently in your viva.'], ['Start with a minimum version', 'Agree a basic working version with your guide, then add features if time allows.'], ['Plan the report early', 'Keep notes on design decisions and testing as you go; they become your report chapters.'], ['Practise explaining it', 'Examiners ask why you chose each method and what you would improve.']]
      : [['Narrow it down', 'Add a sector, population, country or time period: "AI adoption" becomes "AI adoption in UK accounting SMEs".'], ['Check your data', 'Make sure you can get survey access, interviews or published data in your timeframe.'], ['Find the gap', 'Read recent reviews in the area and note what they say still needs research.'], ['Agree it early', 'Discuss two or three options with your supervisor before you commit.']];
    const fq = [...t.faqs, [`Can you help me choose a ${t.short} ${isP ? 'project' : 'dissertation topic'}?`, `Yes. A mentor in ${t.short === 'CSE' || t.short === 'ECE' ? 'your branch' : 'your subject'} can help you narrow down ideas, check feasibility and plan your ${isP ? 'project and report' : 'proposal'}. You do the research and writing yourself; we teach and give feedback.`]];
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Topic ideas', R + 'topics.html'], [esc(topicH(t))]], eyebrow: isP ? 'Free project ideas' : 'Free dissertation topics', h1: isP ? `${n} ${esc(t.name)} final year <span class="serif">project ideas.</span>` : `${n} ${esc(t.name)} dissertation <span class="serif">topics.</span>`, lead: esc(t.intro), solo: true, ctas: false })}
<section class="sec guide-sec">
  <div class="wrap guide-grid">
    <article class="guide topics">
      ${t.groups.map(([g, ideas], i) => `<h2 id="s${i + 1}">${esc(g)}</h2>\n      <ol class="ideas">${ideas.map(d => `<li>${esc(d)}</li>`).join('')}</ol>`).join('\n      ')}
      <h2 id="s${t.groups.length + 1}">How to choose your ${isP ? 'project' : 'topic'}</h2>
      <div class="incl-grid tips">${tips.map(([a, b], i) => `<div class="incl"><span class="n">0${i + 1}</span><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
      <p class="guide-note">These are starting points, not finished titles. Shape your chosen idea into a specific question with your supervisor or project guide.</p>
    </article>
    <aside class="guide-side">
      <nav class="toc" aria-label="On this page"><b>On this page</b><ol>${t.groups.map(([g], i) => `<li><a href="#s${i + 1}">${esc(g)}</a></li>`).join('')}<li><a href="#s${t.groups.length + 1}">How to choose</a></li></ol></nav>
      <div class="guide-cta">
        <span class="gc-ic">${ic(svc.icon)}</span>
        <h3>Need help choosing?</h3>
        <p>${esc(svc.short)}</p>
        <a href="${R}services/${svc.slug}.html" class="btn btn-primary">${esc(svc.menu)} <span class="arr">${ARR}</span></a>
        ${tut ? `<a href="${R}tutors/${tut.slug}.html" class="btn btn-dark">${esc(tut.name)}</a>` : ''}
      </div>
    </aside>
  </div>
</section>
<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="finder-cta reveal"><span class="gc-ic">${ic('bulb')}</span><div><h3>Not sure which topic to pick?</h3><p>Tell us your course and interests and a mentor will send you 3 tailored topic ideas, free, usually within 24 hours.</p></div><a class="btn btn-primary" href="${R}topic-finder.html">Get 3 free ideas <span class="arr">${ARR}</span></a></div></div></section>
${faq(fq, undefined, R)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Next steps', 'Turn your idea into a <span class="serif">plan.</span>', `<a class="more-link" href="${R}templates.html">Free Word templates</a>`)}
    ${guideGrid(R, t.guides.map(s => G[s]).filter(Boolean))}
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">More topic ideas:</p>
    <div class="chips reveal-group">${TOPICS.filter(o => o !== t && o.kind === t.kind).map(o => `<a href="${R}topics/${o.slug}.html">${esc(topicH(o))}</a>`).join('')}<a href="${R}student-tools/dissertation-planner.html">${ic('clock')}Dissertation planner</a></div>
  </div>
</section>
${cta(R, 'Picked your idea? <span class="serif">Plan it with a mentor.</span>', R + 'contact.html#quote')}`;
    const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, url: SITE + p, mainEntityOfPage: SITE + p, image: `${SITE}/assets/og/default.jpg`,
      datePublished: '2026-12-10', dateModified: '2026-12-10', inLanguage: 'en', author: { '@type': 'Organization', name: 'EducationMent', url: SITE + '/' }, publisher: { '@id': SITE + '/#org' } };
    page(`topics/${t.slug}.html`, R, `${title} | EducationMent`, desc, { path: p, og: 'topics', priority: 0.8,
      ld: [ld, crumbLD([['Home', '/'], ['Topic ideas', '/topics'], [topicH(t), p]]), faqLD(fq)] }, 'free', R + 'contact.html#quote', body);
  });

  /* ---------------- hubs ---------------- */
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Free tools']], eyebrow: 'Free student tools', h1: 'Free tools for <span class="serif">students.</span>', lead: 'Grade calculators, a reference generator, a dissertation planner and more. Free, instant, no sign up, and nothing you type leaves your browser.', solo: true, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap">
    ${secHead('Calculators and generators', 'Pick a <span class="serif">tool.</span>', '')}
    <div class="svc-grid three">${TOOLS.map(t => toolCard(R, t)).join('\n')}</div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('Also free', 'Templates and topic <span class="serif">ideas.</span>', '')}
    <div class="chips reveal-group"><a href="topic-finder.html">${ic('bulb')}Free topic finder</a><a href="free-kits.html">${ic('layers')}Free PDF starter kits</a><a href="templates.html">${ic('doc')}Free Word templates</a><a href="topics.html">${ic('bulb')}Dissertation topics and project ideas</a><a href="guides.html">${ic('book')}Free study guides</a></div>
  </div>
</section>
${cta(R)}`;
    page('student-tools.html', R, 'Free Student Tools: CGPA, Degree and WAM Calculators, Reference Generator | EducationMent', 'Free student tools: CGPA to percentage, SGPA to CGPA, UK degree classification and WAM calculators, a Harvard and APA reference generator and a dissertation planner.', { path: '/student-tools', og: 'free-tools', priority: 0.85,
      ld: [crumbLD([['Home', '/'], ['Free tools', '/student-tools']]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/student-tools/${t.slug}`, name: t.name })) }] }, 'free', 'contact.html#quote', body);
  }
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Topic ideas']], eyebrow: 'Free topic ideas', h1: 'Dissertation topics and project <span class="serif">ideas.</span>', lead: `${TOPICS.reduce((a, t) => a + t.groups.reduce((b, g) => b + g[1].length, 0), 0)} ideas across business, marketing, HRM, finance, nursing, psychology, education, law, computer science and engineering, for bachelor's and Master's students.`, solo: true, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap">
    ${secHead('Dissertations', 'Dissertation <span class="serif">topics.</span>', '')}
    <div class="svc-grid three">${TOPICS.filter(t => t.kind === 'dissertation').map(t => topicCard(R, t)).join('\n')}</div>
  </div>
</section>
<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="finder-cta reveal"><span class="gc-ic">${ic('bulb')}</span><div><h3>Not sure which topic to pick?</h3><p>Tell us your course and interests and a mentor will send you 3 tailored topic ideas, free, usually within 24 hours.</p></div><a class="btn btn-primary" href="topic-finder.html">Get 3 free ideas <span class="arr">${ARR}</span></a></div></div></section>
<section class="sec" id="projects" style="background:#fff">
  <div class="wrap">
    ${secHead('Engineering and computing', 'Final year project <span class="serif">ideas.</span>', `<a class="more-link" href="guides/final-year-project-ideas.html">How to choose a project</a>`)}
    <div class="svc-grid three">${TOPICS.filter(t => t.kind === 'project').map(t => topicCard(R, t)).join('\n')}</div>
  </div>
</section>
${cta(R, 'Found an idea? <span class="serif">Plan it with a mentor.</span>')}`;
    page('topics.html', R, 'Dissertation Topics and Final Year Project Ideas | EducationMent', 'Hundreds of dissertation topics and final year project ideas for business, marketing, HRM, finance, nursing, psychology, education, law, CSE, ECE, mechanical and civil students.', { path: '/topics', og: 'topics', priority: 0.85,
      ld: [crumbLD([['Home', '/'], ['Topic ideas', '/topics']])] }, 'free', 'contact.html#quote', body);
  }

  /* ---------------- templates ---------------- */
  {
    const R = '';
    const links = TEMPLATES.map(t => `<a class="btn btn-primary" href="assets/downloads/${t.file}" download>${ic('doc')} ${esc(t.name)} (.docx)</a>`).join('');
    const tfq = [['Are the templates really free?', 'Yes. Leave your name and email or WhatsApp number so we can send you the occasional study tip if you want them, and the download links appear straight away.'], ['Which software do they work with?', 'They are Word (.docx) files that open in Microsoft Word, Google Docs, Pages and LibreOffice.'], ['Can I submit the template as it is?', 'The templates give you a structure and guidance notes only. Delete the notes and write every section yourself, following your university\'s handbook.']];
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Free templates']], eyebrow: 'Free downloads', h1: 'Free dissertation and CV <span class="serif">templates.</span>', lead: 'Word templates with the structure, headings and guidance notes students ask us for most: a full dissertation, a research proposal, a literature review matrix and an ATS friendly CV.', solo: true, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap dl-grid">
    <h2 class="sr-only">The templates</h2>
    <div class="svc-grid two">${TEMPLATES.map((t, i) => `<div class="svc">
        <span class="idx">${String(i + 1).padStart(2, '0')}</span>
        <span class="ic">${ic(t.icon)}</span>
        <h3>${esc(t.name)}</h3>
        <p>${esc(t.desc)}</p>
        <span class="more">For: ${esc(t.for)}</span>
      </div>`).join('\n')}</div>
    <div class="dl-box reveal" id="get">
      <h2>Get all four templates</h2>
      <p>Tell us where to reach you and the download links appear straight away.</p>
      <form class="dl-form" novalidate>
        <label>Your name<input name="name" autocomplete="name" required></label>
        <label>Email or WhatsApp number<input name="contact" autocomplete="email" required></label>
        <label>You are studying<select name="level"><option>Bachelor's degree</option><option>Master's degree</option><option>PhD</option><option>Diploma or college course</option><option>Graduated / job seeking</option></select></label>
        <label class="chk"><input type="checkbox" name="tips" value="yes"> Send me occasional study tips (optional)</label>
        <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
        <button class="btn btn-primary" type="submit">Show my downloads <span class="arr">${ARR}</span></button>
        <p class="dl-err" role="alert"></p>
        <p class="dl-small">We use your details only as described in our <a href="privacy.html">privacy policy</a>. No spam, and you can opt out any time.</p>
      </form>
      <div class="dl-links" hidden><p><b>Your templates are ready.</b> Click to download:</p>${links}</div>
      <noscript><div class="dl-links">${links}</div></noscript>
    </div>
  </div>
</section>
${faq(tfq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Use them with', 'Free guides and <span class="serif">tools.</span>', '')}
    ${guideGrid(R, ['how-to-write-a-dissertation', 'how-to-write-a-research-proposal', 'how-to-write-a-literature-review'].map(s => G[s]))}
    <div class="chips reveal-group" style="margin-top:32px">${TOOLS.map(t => `<a href="student-tools/${t.slug}.html">${ic(t.icon)}${esc(t.name.charAt(0).toUpperCase() + t.name.slice(1))}</a>`).join('')}</div>
  </div>
</section>
${cta(R)}
<script>(function(){var K=${JSON.stringify(WEB3)},box=document.getElementById('get'),f=box.querySelector('.dl-form'),L=box.querySelector('.dl-links'),E=f.querySelector('.dl-err');
function show(){f.hidden=true;L.hidden=false;try{localStorage.setItem('em-dl','1')}catch(e){}}
try{if(localStorage.getItem('em-dl'))show()}catch(e){}
f.addEventListener('submit',function(e){e.preventDefault();var n=f.name.value.trim(),c=f.contact.value.trim();
if(!n||c.replace(/\\D/g,'').length<7&&c.indexOf('@')<0){E.textContent='Please add your name and a valid email or WhatsApp number.';return}
E.textContent='';var b=f.querySelector('button');b.disabled=true;
var data={access_key:K,subject:'Template download: '+n,from_name:'EducationMent website',name:n,contact:c,level:f.level.value,study_tips:f.tips.checked?'yes':'no',page:location.pathname,botcheck:f.botcheck.checked};
if(c.indexOf('@')>0)data.replyto=c;
if(typeof toSheet==='function')toSheet({type:'Template download',name:n,email:c.indexOf('@')>0?c:'',whatsapp:c.indexOf('@')>0?'':c,level:f.level.value,tips:f.tips.checked?'yes':'no',page:location.pathname});
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)}).catch(function(){}).then(show)});})();</script>`;
    page('templates.html', R, 'Free Dissertation, Research Proposal and CV Templates (Word) | EducationMent', 'Free Word templates: dissertation template with guidance notes, research proposal template, literature review matrix and an ATS friendly CV template.', { path: '/templates', og: 'templates', priority: 0.8,
      ld: [crumbLD([['Home', '/'], ['Free templates', '/templates']]), faqLD(tfq)] }, 'free', 'contact.html#quote', body);
  }

  /* ---------------- free topic finder ---------------- */
  {
    const R = '';
    const tfFaq = [['Is the topic finder really free?', 'Yes. There is no charge and no obligation. A mentor in your subject reads your answers and suggests three topic ideas that fit your course, interests and deadline.'], ['How quickly will I hear back?', 'Usually within 24 hours, Monday to Saturday, by email or WhatsApp. Around deadlines it can take a little longer.'], ['Will you write my proposal or dissertation?', 'No. We suggest ideas and, if you want ongoing help, a mentor can coach you through your proposal and dissertation. The research and writing are yours, and your supervisor has the final say on your topic.'], ['What happens to my details?', 'We use them to send your ideas and, only if you tick the box, occasional study tips. See our privacy policy for details.']];
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Free topic finder']], eyebrow: 'Free topic finder', h1: 'Get 3 topic ideas from <span class="serif">a mentor.</span>', lead: 'Stuck choosing a dissertation, thesis or final year project topic? Tell us about your course and interests, and a mentor in your subject will send you three tailored topic ideas, usually within 24 hours. Free, no obligation.', solo: true, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap lf-wrap">
    <div class="lead-card reveal" id="finder">
      <h2>Tell us about your topic</h2>
      <p class="lf-sub">The more you tell us, the better your ideas will be.</p>
      <form class="lead-form lf-grid" data-type="Topic finder" data-subject="Topic finder request">
        ${F.name}${F.email}${F.wa}${F.country}${F.level}${F.uni}
        ${fld('course', 'Course or subject', '<input id="lf-course" name="course" required data-msg="Please tell us your course or subject." placeholder="e.g. MSc Finance, B.Tech CSE, BSc Nursing">', true)}
        ${fld('interests', 'What interests you?', '<textarea id="lf-interests" name="interests" rows="4" required data-msg="Tell us a little about your interests." placeholder="Modules you enjoyed, industries or problems you care about, methods you prefer (surveys, interviews, coding, lab work), any ideas you already have"></textarea>', true)}
        ${fld('deadline', 'When is your proposal or project due? <span class="opt">(optional)</span>', '<input id="lf-deadline" name="deadline" type="month">')}
        ${fld('type', 'What do you need a topic for?', '<select id="lf-type" name="project_type"><option>Dissertation or thesis</option><option>Final year project</option><option>Research proposal</option><option>PhD research</option><option>Assignment or essay</option></select>')}
        <div class="field wide">${consent()}</div>
        <div class="field wide"><button class="btn btn-primary" type="submit">Send me 3 topic ideas <span class="arr">${ARR}</span></button><p class="lead-err" role="alert"></p>${legal(R)}</div>
      </form>
      <div class="lead-done" hidden>
        <span class="gc-ic">${ic('check')}</span>
        <h3>Thanks, we have your request.</h3>
        <p>A mentor will send three topic ideas to your email or WhatsApp, usually within 24 hours (Monday to Saturday). While you wait, browse our free topic lists.</p>
        <a class="btn btn-dark" href="topics.html">Browse topic ideas <span class="arr">${ARR}</span></a>
      </div>
    </div>
    <aside class="lf-side reveal">
      <h3>How it works</h3>
      <ol class="lf-steps"><li><b>Tell us about your course</b><span>Your subject, level, interests and deadline.</span></li><li><b>A subject mentor reviews it</b><span>Someone who knows your field and your type of project.</span></li><li><b>Get 3 tailored ideas</b><span>Each with a possible research question and approach to discuss with your supervisor.</span></li></ol>
      <div class="lf-note">${ic('shield')}<p>These are starting points. You choose your topic with your supervisor, and you do the research and writing yourself.</p></div>
      <div class="lf-more"><b>Also free</b><a href="topics.html">${ic('bulb')}400+ topic and project ideas</a><a href="free-kits.html">${ic('doc')}Free PDF starter kits</a><a href="student-tools/dissertation-planner.html">${ic('clock')}Dissertation planner</a></div>
    </aside>
  </div>
</section>
${faq(tfFaq)}
${cta(R, 'Want a mentor for the <span class="serif">whole project?</span>')}`;
    page('topic-finder.html', R, 'Free Dissertation Topic Finder: 3 Ideas from a Mentor | EducationMent', 'Free topic finder: tell us your course and interests and a mentor sends 3 tailored dissertation, thesis or final year project topic ideas, usually within 24 hours.', { path: '/topic-finder', og: 'topic-finder', priority: 0.85,
      ld: [crumbLD([['Home', '/'], ['Free topic finder', '/topic-finder']]), faqLD(tfFaq)] }, 'free', 'contact.html#quote', body);
  }

  /* ---------------- free PDF starter kits ---------------- */
  const KITS = [
    { id: 'dissertation', file: 'dissertation-starter-kit.pdf', name: 'Dissertation Starter Kit', icon: 'book', for: 'Undergraduate and Master\'s', items: ['Topic checklist and question builder', '12 week plan', 'Chapter by chapter guide', 'Supervisor meeting sheet', 'Presubmission checklist'] },
    { id: 'project', file: 'final-year-project-kit.pdf', name: 'Final Year Project Kit + 100 viva questions', icon: 'gear', for: 'B.Tech, BE, BCA, MCA, B.Sc, diploma', items: ['Project selection checklist', 'Report structure', 'Semester plan and demo checklist', '100 viva questions by topic'] },
    { id: 'abroad', file: 'study-abroad-sop-cv-pack.pdf', name: 'Study Abroad SOP and CV Pack', icon: 'globe', for: 'Applying to the UK, USA, Canada, Australia', items: ['SOP structure and planning worksheet', 'Application CV guide', 'Recommendation letter checklist', '12 month timeline and documents'] },
  ];
  {
    const R = '';
    const links = KITS.map(k => `<a class="btn btn-primary" href="assets/downloads/${k.file}" download>${ic('doc')} ${esc(k.name)} (PDF)</a>`).join('');
    const kFaq = [['Are the kits free?', 'Yes. Fill in the short form once and all three download links appear straight away. We also email you the links if you give us your email.'], ['Can I share the PDFs?', 'Yes, you can share them unchanged with classmates.'], ['Do the kits write my work for me?', 'No. They give you structure, checklists and practice questions. Your dissertation, project report and SOP must be your own work.']];
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Free starter kits']], eyebrow: 'Free downloads', h1: 'Free starter kits for <span class="serif">students.</span>', lead: 'Three practical PDF kits: a Dissertation Starter Kit, a Final Year Project Kit with 100 viva questions, and a Study Abroad SOP and CV Pack. Download all three free.', solo: true, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap dl-grid">
    <div class="kit-list">${KITS.map(k => `<div class="kit reveal">
        <span class="ic">${ic(k.icon)}</span>
        <div><span class="idx">${esc(k.for)}</span><h3>${esc(k.name)}</h3><ul>${k.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>
      </div>`).join('\n')}</div>
    <div class="dl-box lead-dark reveal" id="get">
      <h2>Get all three kits</h2>
      <p>Tell us a little about you and the download links appear straight away.</p>
      <form class="lead-form lf-grid one" data-type="Kit download" data-subject="Kit download" data-unlock="em-kits" data-kits="dissertation,project,abroad">
        ${F.name}${F.email}${F.wa}${F.country}${F.level}${F.course}
        <div class="field wide">${consent()}</div>
        <div class="field wide"><button class="btn btn-primary" type="submit">Get my free kits <span class="arr">${ARR}</span></button><p class="lead-err" role="alert"></p>${legal(R)}</div>
      </form>
      <div class="lead-done dl-links" hidden><p><b>Your kits are ready.</b> Click to download:</p>${links}<p class="lf-small">Need a structure in Word too? <a href="templates.html">Get our free templates</a>.</p></div>
      <noscript><div class="dl-links">${links}</div></noscript>
    </div>
  </div>
</section>
${faq(kFaq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Also free', 'Tools, templates and topic <span class="serif">ideas.</span>', '')}
    <div class="chips reveal-group"><a href="topic-finder.html">${ic('bulb')}Free topic finder</a><a href="templates.html">${ic('doc')}Free Word templates</a><a href="student-tools.html">${ic('sigma')}Free student tools</a><a href="topics.html">${ic('list')}Topic and project ideas</a></div>
  </div>
</section>
${cta(R)}`;
    page('free-kits.html', R, 'Free Dissertation, Final Year Project and SOP Kits (PDF) | EducationMent', 'Free PDF kits: Dissertation Starter Kit, Final Year Project Kit with 100 viva questions, and a Study Abroad SOP and CV Pack. Download all three free.', { path: '/free-kits', og: 'free-kits', priority: 0.8,
      ld: [crumbLD([['Home', '/'], ['Free starter kits', '/free-kits']]), faqLD(kFaq)] }, 'free', 'contact.html#quote', body);
  }

  /* ---------------- link guides to the tools and templates that go with them ---------------- */
  const forGuide = {};
  TOOLS.forEach(t => t.guides.forEach(g => (forGuide[g] = forGuide[g] || []).push([`student-tools/${t.slug}.html`, t.name])));
  TOPICS.forEach(t => t.guides.forEach(g => { const l = (forGuide[g] = forGuide[g] || []); if (l.length < 6) l.push([`topics/${t.slug}.html`, topicH(t)]); }));
  ['how-to-write-a-dissertation', 'how-to-write-a-research-proposal', 'how-to-write-a-literature-review', 'masters-dissertation-timeline', 'ats-friendly-resume', 'dissertation-methodology'].forEach(g => (forGuide[g] = forGuide[g] || []).unshift(['templates.html', 'Free Word templates']));
  pages.forEach(pg => {
    const m = pg[0].match(/^guides\/(.+)\.html$/); if (!m || !forGuide[m[1]]) return;
    const box = `<div class="side-res"><b>Free resources</b><ul>${forGuide[m[1]].slice(0, 6).map(([href, n]) => `<li><a href="../${href}">${esc(n.charAt(0).toUpperCase() + n.slice(1))}</a></li>`).join('')}</ul></div>\n    </aside>`;
    pg[1] = pg[1].replace(/\r?\n    <\/aside>/, '\n      ' + box);
  });

  return { TOOLS, TOPICS, TEMPLATES };
};
