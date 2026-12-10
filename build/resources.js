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
    { file: 'research-proposal-template.docx', name: 'Research proposal template', icon: 'edit', for: 'Dissertation and PhD applicants', desc: 'Ten sections from working title to methodology and ethics, with a ready-made timeline table and notes on what supervisors look for.' },
    { file: 'literature-review-matrix.docx', name: 'Literature review matrix', icon: 'layers', for: 'Anyone writing a literature review', desc: 'A landscape table to record each source\'s aim, method, findings, strengths and themes, with a worked example, so patterns and gaps stand out.' },
    { file: 'ats-cv-template.docx', name: 'ATS-friendly CV template', icon: 'user', for: 'Graduates and job seekers', desc: 'A clean one-column CV that applicant tracking systems can read, with sections and example bullet points for students and graduates.' },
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
      <div><h3>${text}</h3><p>${esc(svc.short)} Live, one to one, with a mentor in your subject.</p></div>
      <a href="${R}services/${svc.slug}.html" class="btn btn-primary">${esc(svc.menu)} <span class="arr">${ARR}</span></a>
    </div>`;

  /* ---------------- tool pages ---------------- */
  TOOLS.forEach(t => {
    const R = '../', p = `/student-tools/${t.slug}`, svc = SVC[t.svc];
    const js = '(function' + t.run.toString().replace(/^run\s*/, '') + ')();';
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Free tools', R + 'student-tools.html'], [esc(t.name.charAt(0).toUpperCase() + t.name.slice(1))]], eyebrow: 'Free student tool · no sign-up', h1: t.h1, lead: t.lead, solo: true, ctas: false })}
<section class="sec tool-sec">
  <div class="wrap">
    <div class="calc" id="tool">
      ${t.html}
    </div>
    <p class="tool-note">Runs entirely in your browser: nothing you enter is sent to us. Results are estimates, so always check your university's own rules.</p>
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
    ${secHead('Keep going', 'More free <span class="serif">tools.</span>', `<a href="${R}student-tools.html" style="color:var(--orange);font-weight:700">All free tools</a>`)}
    <div class="svc-grid three">${TOOLS.filter(o => o !== t).slice(0, 3).map(o => toolCard(R, o)).join('\n')}</div>
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">Related guides:</p>
    <div class="chips reveal-group">${t.guides.map(s => G[s]).filter(Boolean).map(g => `<a href="${R}guides/${g.slug}.html">${ic(g.icon)}${esc(g.title.split(':')[0])}</a>`).join('')}<a href="${R}templates.html">${ic('doc')}Free Word templates</a></div>
  </div>
</section>
${cta(R, 'Prefer to work it out <span class="serif">with a mentor?</span>', R + 'contact.html#quote')}
<script>${js}</script>`;
    page(`student-tools/${t.slug}.html`, R, `${t.title} | EducationMent`, t.desc, { path: p, priority: 0.8,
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
${faq(fq, undefined, R)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Next steps', 'Turn your idea into a <span class="serif">plan.</span>', `<a href="${R}templates.html" style="color:var(--orange);font-weight:700">Free Word templates</a>`)}
    ${guideGrid(R, t.guides.map(s => G[s]).filter(Boolean))}
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">More topic ideas:</p>
    <div class="chips reveal-group">${TOPICS.filter(o => o !== t && o.kind === t.kind).map(o => `<a href="${R}topics/${o.slug}.html">${esc(topicH(o))}</a>`).join('')}<a href="${R}student-tools/dissertation-planner.html">${ic('clock')}Dissertation planner</a></div>
  </div>
</section>
${cta(R, 'Picked your idea? <span class="serif">Plan it with a mentor.</span>', R + 'contact.html#quote')}`;
    const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, url: SITE + p, mainEntityOfPage: SITE + p, image: `${SITE}/assets/og/default.jpg`,
      datePublished: '2026-12-10', dateModified: '2026-12-10', inLanguage: 'en', author: { '@type': 'Organization', name: 'EducationMent', url: SITE + '/' }, publisher: { '@id': SITE + '/#org' } };
    page(`topics/${t.slug}.html`, R, `${title} | EducationMent`, desc, { path: p, priority: 0.8,
      ld: [ld, crumbLD([['Home', '/'], ['Topic ideas', '/topics'], [topicH(t), p]]), faqLD(fq)] }, 'free', R + 'contact.html#quote', body);
  });

  /* ---------------- hubs ---------------- */
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Free tools']], eyebrow: 'Free student tools', h1: 'Free tools for <span class="serif">students.</span>', lead: 'Grade calculators, a reference generator, a dissertation planner and more. Free, instant, no sign-up, and nothing you type leaves your browser.', solo: true, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap">
    ${secHead('Calculators and generators', 'Pick a <span class="serif">tool.</span>', '')}
    <div class="svc-grid three">${TOOLS.map(t => toolCard(R, t)).join('\n')}</div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('Also free', 'Templates and topic <span class="serif">ideas.</span>', '')}
    <div class="chips reveal-group"><a href="templates.html">${ic('doc')}Free Word templates</a><a href="topics.html">${ic('bulb')}Dissertation topics and project ideas</a><a href="guides.html">${ic('book')}Free study guides</a></div>
  </div>
</section>
${cta(R)}`;
    page('student-tools.html', R, 'Free Student Tools: CGPA, Degree and WAM Calculators, Reference Generator | EducationMent', 'Free student tools: CGPA to percentage, SGPA to CGPA, UK degree classification and WAM calculators, a Harvard and APA reference generator and a dissertation planner.', { path: '/student-tools', priority: 0.85,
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
<section class="sec" id="projects" style="background:#fff">
  <div class="wrap">
    ${secHead('Engineering and computing', 'Final year project <span class="serif">ideas.</span>', `<a href="guides/final-year-project-ideas.html" style="color:var(--orange);font-weight:700">How to choose a project</a>`)}
    <div class="svc-grid three">${TOPICS.filter(t => t.kind === 'project').map(t => topicCard(R, t)).join('\n')}</div>
  </div>
</section>
${cta(R, 'Found an idea? <span class="serif">Plan it with a mentor.</span>')}`;
    page('topics.html', R, 'Dissertation Topics and Final Year Project Ideas | EducationMent', 'Hundreds of dissertation topics and final year project ideas for business, marketing, HRM, finance, nursing, psychology, education, law, CSE, ECE, mechanical and civil students.', { path: '/topics', priority: 0.85,
      ld: [crumbLD([['Home', '/'], ['Topic ideas', '/topics']])] }, 'free', 'contact.html#quote', body);
  }

  /* ---------------- templates ---------------- */
  {
    const R = '';
    const links = TEMPLATES.map(t => `<a class="btn btn-primary" href="assets/downloads/${t.file}" download>${ic('doc')} ${esc(t.name)} (.docx)</a>`).join('');
    const tfq = [['Are the templates really free?', 'Yes. Leave your name and email or WhatsApp number so we can send you the occasional study tip if you want them, and the download links appear straight away.'], ['Which software do they work with?', 'They are Word (.docx) files that open in Microsoft Word, Google Docs, Pages and LibreOffice.'], ['Can I submit the template as it is?', 'The templates give you a structure and guidance notes only. Delete the notes and write every section yourself, following your university\'s handbook.']];
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Free templates']], eyebrow: 'Free downloads', h1: 'Free dissertation and CV <span class="serif">templates.</span>', lead: 'Word templates with the structure, headings and guidance notes students ask us for most: a full dissertation, a research proposal, a literature review matrix and an ATS-friendly CV.', solo: true, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap dl-grid">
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
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)}).catch(function(){}).then(show)});})();</script>`;
    page('templates.html', R, 'Free Dissertation, Research Proposal and CV Templates (Word) | EducationMent', 'Free Word templates: dissertation template with guidance notes, research proposal template, literature review matrix and an ATS-friendly CV template.', { path: '/templates', priority: 0.8,
      ld: [crumbLD([['Home', '/'], ['Free templates', '/templates']]), faqLD(tfq)] }, 'free', 'contact.html#quote', body);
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
