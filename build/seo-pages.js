// Keyword-led pages: free guides, subject tutors, software courses and country pages, plus their hub pages.
// Called from build.js with the shared helpers so every page uses the same header, footer and components.
module.exports = function build(x) {
  const { pages, head, header, footer, scripts, pageHero, quoteForm, faq, cta, ic, esc, ARR, WA, STATS, PROCESS, SERVICES, SUBJECTS,
    GENERAL_FAQ, crumbLD, faqLD, serviceLD, svcCard, toolTile, TOOLS_OPT, SITE, GUIDES, TUTORS, COURSES, COUNTRIES, guideCard, shortTitle, opts } = x;
  const CITIES = require('./content/cities.js');
  const INST_ALL = require('./content/institutions.js');
  const LIVE = new Set(INST_ALL.LIVE || []);
  const INST = Object.fromEntries(Object.entries(INST_ALL).filter(([k]) => k !== 'LIVE').map(([k, v]) => [k, LIVE.size ? v.filter(o => LIVE.has(o[0])) : v]));
  const inK = k => (['uk', 'usa', 'uae'].includes(k.slug) ? 'the ' : '') + k.short;
  const SVC = Object.fromEntries(SERVICES.map(s => [s.slug, s]));
  const G = Object.fromEntries(GUIDES.map(g => [g.slug, g]));
  const T = Object.fromEntries(TUTORS.map(t => [t.slug, t]));
  const page = (file, R, title, desc, m, active, quoteHref, body) =>
    pages.push([file, head(R, title, desc, m) + header(R, active, quoteHref) + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
  const secHead = (eyebrow, h2, lead) => `<div class="sec-head">
      <div><span class="eyebrow">${eyebrow}</span><h2 class="split">${h2}</h2></div>
      ${lead ? `<p class="lead reveal">${lead}</p>` : ''}
    </div>`;
  const guideGrid = (R, list) => `<div class="svc-grid three">
      ${list.map(g => guideCard(R, g)).join('\n      ')}
    </div>`;
  const tutorCard = (R, t) => `<a class="svc tilt" href="${R}tutors/${t.slug}.html">
        <span class="idx">Tutor</span>
        <span class="ic">${ic(t.icon)}</span>
        <h3>${esc(t.name)}</h3>
        <p>${esc(t.lead.split(': ')[0].split('. ')[0])}.</p>
        <span class="more">Meet your tutor <i>${ARR}</i></span>
      </a>`;
  const courseCard = (R, c) => `<a class="svc tilt" href="${R}courses/${c.slug}.html">
        <span class="idx">Course</span>
        <span class="ic">${ic(c.icon)}</span>
        <h3>${esc(c.name)} course</h3>
        <p>${esc(c.lead.split(': ')[0].split('. ')[0])}.</p>
        <span class="more">View course <i>${ARR}</i></span>
      </a>`;
  const articleLD = (g, p) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.lead, url: SITE + p, mainEntityOfPage: SITE + p,
    image: `${SITE}/assets/og/default.jpg`, datePublished: '2026-12-10', dateModified: '2026-12-10', inLanguage: 'en',
    author: { '@type': 'Organization', name: 'EducationMent', url: SITE + '/' }, publisher: { '@id': SITE + '/#org' } });
  const waLink = `<a href="#" class="btn btn-dark">${WA.replace('<svg', '<svg width="18" height="18"')}Ask on WhatsApp</a>`;

  /* ---------------- guides ---------------- */
  const GROUPS = [
    ['Dissertations and research', ['how-to-write-a-dissertation', 'how-to-write-a-literature-review', 'how-to-write-a-research-proposal', 'dissertation-methodology', 'how-to-write-a-research-paper', 'scopus-indexed-journals']],
    ['Data analysis', ['spss-data-analysis', 'thematic-analysis']],
    ['Referencing and academic writing', ['harvard-referencing', 'apa-citation-guide', 'annotated-bibliography', 'reflective-essay']],
    ['Starting university and studying abroad', ['first-university-assignment', 'masters-dissertation-timeline', 'academic-writing-international-students']],
    ['Projects, viva and careers', ['final-year-project-ideas', 'viva-questions', 'statement-of-purpose', 'ats-friendly-resume', 'interview-preparation']],
  ];
  GUIDES.forEach(g => {
    const R = '../', p = `/guides/${g.slug}`, svc = SVC[g.svc];
    const toc = g.sections.map(([h], i) => `<li><a href="#s${i + 1}">${h}</a></li>`).join('');
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Guides', R + 'guides.html'], [esc(shortTitle(g))]], eyebrow: `Free guide · ${g.read} min read`, h1: g.h1, lead: g.lead, solo: true, ctas: false })}
<section class="sec guide-sec">
  <div class="wrap guide-grid">
    <article class="guide">
      <div class="takeaways"><h2>Key takeaways</h2><ul>${g.takeaways.map(t => `<li>${t}</li>`).join('')}</ul></div>
      ${g.sections.map(([h, html], i) => `<h2 id="s${i + 1}">${h}</h2>\n      ${html}`).join('\n      ')}
      <p class="guide-note">This guide gives general advice. Your university's handbook, marking criteria and your supervisor's instructions always come first.</p>
    </article>
    <aside class="guide-side">
      <nav class="toc" aria-label="On this page"><b>On this page</b><ol>${toc}</ol></nav>
      <div class="guide-cta">
        <span class="gc-ic">${ic(svc.icon)}</span>
        <h3>Want a mentor for this?</h3>
        <p>${esc(svc.short)} Live, one to one, in your subject.</p>
        <a href="${R}services/${svc.slug}.html" class="btn btn-primary">${esc(svc.menu)} <span class="arr">${ARR}</span></a>
        ${waLink}
      </div>
    </aside>
  </div>
</section>
${faq(g.faqs)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Keep reading', 'Related <span class="serif">guides.</span>', `<a class="more-link" href="${R}guides.html">All free guides</a>`)}
    ${guideGrid(R, g.related.map(s => G[s]).filter(Boolean).slice(0, 3))}
  </div>
</section>
${cta(R, 'Rather learn it <span class="serif">with a mentor?</span>', R + 'contact.html#quote')}`;
    page(`guides/${g.slug}.html`, R, `${g.title} | EducationMent`, g.lead, { path: p, og: 'guides', priority: 0.75,
      ld: [articleLD(g, p), crumbLD([['Home', '/'], ['Guides', '/guides'], [shortTitle(g), p]]), faqLD(g.faqs)] }, 'guides', R + 'contact.html#quote', body);
  });
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Guides']], eyebrow: 'Free study guides', h1: 'Free guides for the <span class="serif">hardest parts</span> of university.', lead: 'Clear, practical guides to dissertations, literature reviews, research proposals, referencing, data analysis, final year projects, vivas and job applications. Written by our mentors, free to read.', solo: true, ctas: false })}
${GROUPS.map(([name, slugs], i) => `<section class="sec"${i % 2 ? ' style="background:#fff"' : (i === 0 ? ' style="padding-top:70px"' : '')}>
  <div class="wrap">
    ${secHead('Guides', esc(name).replace(/ and (.*)$/, ' and <span class="serif">$1.</span>'))}
    ${guideGrid(R, slugs.map(s => G[s]))}
  </div>
</section>`).join('\n')}
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('Also free', 'Tools, templates and topic <span class="serif">ideas.</span>', '')}
    <div class="chips reveal-group"><a href="student-tools.html">${ic('sigma')}Free student tools</a><a href="free-kits.html">${ic('layers')}Free PDF starter kits</a><a href="topic-finder.html">${ic('bulb')}Free topic finder</a><a href="templates.html">${ic('doc')}Free Word templates</a><a href="topics.html">${ic('bulb')}Dissertation topics and project ideas</a><a href="student-tools/reference-generator.html">${ic('quote')}Reference generator</a><a href="student-tools/cgpa-to-percentage.html">${ic('chart')}CGPA to percentage</a></div>
  </div>
</section>
${cta(R, 'Stuck even with the guide? <span class="serif">Talk to a mentor.</span>', 'contact.html#quote')}`;
    page('guides.html', R, 'Free Study Guides: Dissertations, Referencing, Research and Careers | EducationMent', 'Free guides on how to write a dissertation, literature review and research proposal, Harvard and APA referencing, SPSS and thematic analysis, final year project ideas, viva questions, SOPs and ATS resumes.', { path: '/guides', og: 'guides', priority: 0.85,
      ld: [crumbLD([['Home', '/'], ['Guides', '/guides']]), { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'EducationMent free study guides', url: SITE + '/guides', hasPart: GUIDES.map(g => ({ '@type': 'Article', headline: g.title, url: `${SITE}/guides/${g.slug}` })) }] }, 'guides', 'contact.html#quote', body);
  }

  /* ---------------- subject tutors ---------------- */
  const HOW = [['video', 'Live 1:1 sessions', 'Screen shared video sessions with the same specialist, at times that suit you.'], ['doc', 'Built on your course', 'Bring your module outline, lecture slides and problem sheets; sessions follow them.'], ['edit', 'Practice and feedback', 'Work through examples together, then get feedback on your own attempts.'], ['clock', 'Flexible booking', 'One revision session before an exam, or a regular weekly slot all term.']];
  TUTORS.forEach(t => {
    const R = '../', p = `/tutors/${t.slug}`, subj = t.subj && SUBJECTS.find(s => s.slug === t.subj);
    const others = TUTORS.filter(o => o !== t);
    const tFaq = [...t.faqs, ...GENERAL_FAQ.slice(0, 2)];
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Tutors', R + 'tutors.html'], [esc(t.name)]], eyebrow: `Online ${esc(t.name.toLowerCase())}`, h1: t.h1, lead: t.lead, side: quoteForm(t.svc || 'Live Tutoring', t.sub), bg: subj ? `${R}assets/img/subj-${subj.slug}.webp` : null })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('What we cover', `Everything your <span class="serif">course</span> throws at you.`, `These are the topics students ask our ${esc(t.name.toLowerCase())}s for most often. If yours isn't listed, just ask.`)}
    <div class="topic-grid reveal-group">
      ${t.topics.map((x, i) => `<div class="topic"><span>${String(i + 1).padStart(2, '0')}</span><b>${esc(x)}</b></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('How online tutoring works', 'Tutoring built <span class="serif">around you.</span>', 'You learn the method; you do the work. Your tutor makes sure you understand it well enough to do it alone.')}
    <div class="incl-grid reveal-group">
      ${HOW.map(([k, h, d], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(k)}</span><h3>${h}</h3><p>${d}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap split2">
    <div>
      <span class="eyebrow">Who it's for</span>
      <h2 class="split" style="margin-top:18px">Support at <span class="serif">every</span> level.</h2>
      <p class="lead reveal">Your tutor has studied at your level or above, in your subject, and knows what your markers look for.</p>
      <div class="chips reveal-group">${t.levels.map(l => `<span><i class="dot"></i>${esc(l)}</span>`).join('')}</div>
      ${subj ? `<p class="lead reveal" style="margin:30px 0 0;font-size:15px">More on <a href="${R}subjects/${subj.slug}.html" class="text-link">${esc(subj.disp || subj.name)} mentoring</a>.</p>` : ''}
    </div>
    <div class="recv reveal">
      <h3>What you get</h3>
      <ul><li><i></i>A specialist ${esc(t.name.toLowerCase())} matched to your course</li><li><i></i>Live sessions at times that suit you</li><li><i></i>Worked examples and practice questions</li><li><i></i>Feedback on your own attempts and drafts</li><li><i></i>WhatsApp support between sessions</li></ul>
      <a href="#quote" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
    </div>
  </div>
</section>
${PROCESS}
${faq(tFaq)}
${t.guides.length ? `<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Free guides', 'Read before your <span class="serif">first session.</span>')}
    ${guideGrid(R, t.guides.map(s => G[s]).slice(0, 3))}
  </div>
</section>` : ''}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Other tutors', 'Need help with <span class="serif">something else?</span>', `<a class="more-link" href="${R}tutors.html">All tutors</a>`)}
    <div class="chips reveal-group">${others.map(o => `<a href="${R}tutors/${o.slug}.html">${ic(o.icon)}${esc(o.name)}</a>`).join('')}</div>
  </div>
</section>
${cta(R)}`;
    page(`tutors/${t.slug}.html`, R, `${t.title} | EducationMent`, t.lead, { path: p, og: 'tutors', priority: 0.85,
      ld: [serviceLD(`Online ${t.name}`, t.lead, p), crumbLD([['Home', '/'], ['Tutors', '/tutors'], [t.name, p]]), faqLD(tFaq)] }, 'subjects', '#quote', body);
  });
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Tutors']], eyebrow: 'Online tutors', h1: 'Find an online tutor in <span class="serif">your subject.</span>', lead: 'One to one online tutoring for university and college students: maths, statistics, sciences, economics, finance, law, nursing, academic English and programming, taught live by specialists.', side: quoteForm('Live Tutoring', 'Mathematics') })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('Tutors', 'Specialist tutors, <span class="serif">one to one.</span>', `Don't see your subject? We cover far more. <a href="${R}subjects.html" class="text-link">Browse all subjects</a>. Are you a tutor? <a href="${R}become-a-mentor.html" class="text-link">Apply to mentor</a>.`)}
    <div class="svc-grid three">
      ${TUTORS.map(t => tutorCard(R, t)).join('\n      ')}
    </div>
  </div>
</section>
${PROCESS}
${faq(GENERAL_FAQ)}
${cta(R)}`;
    page('tutors.html', R, 'Online Tutors for University Students: Math, Statistics, Science, Coding | EducationMent', 'Find an online tutor for university and college: math, statistics, chemistry, physics, economics, finance, law, nursing, academic English, Python and coding. Live 1:1 sessions with specialists.', { path: '/tutors', og: 'tutors', priority: 0.9,
      ld: [crumbLD([['Home', '/'], ['Tutors', '/tutors']]), faqLD(GENERAL_FAQ)] }, 'subjects', '#quote', body);
  }

  /* ---------------- software courses ---------------- */
  COURSES.forEach(c => {
    const R = '../', p = `/courses/${c.slug}`, svc = SVC[c.svc];
    const eng = c.svc === 'engineering-software-training';
    const cFaq = [[`Do I need experience to start the ${c.name} course?`, 'No. Your trainer starts from where you are, whether that is your first session or filling gaps for a project or exam.'], [`How long does the ${c.name} course take?`, 'It depends on your starting point and goals. In your free consultation, your trainer agrees a plan and the number of sessions with you.'], ['Is the course live?', 'Yes. Every session is live, one to one and screen shared. You practise on your own computer while your trainer guides you.'], ['Can I learn using my own project or coursework?', 'Yes. Training on your own data, code or model is the fastest way to learn, and most students do exactly that.'], ...GENERAL_FAQ.slice(2, 3)];
    const side = `<div class="ph-card"><h3>Tools you'll use</h3><div class="tl-grid mini">${c.tools.map(tt => toolTile(R, tt)).join('')}</div><p style="margin-top:16px;color:rgba(255,255,255,.75);font-size:14.5px">Live, one to one, on your own computer.</p><a href="#quote" class="btn btn-primary" style="margin-top:18px;width:100%;justify-content:center">Book a free consultation <span class="arr">${ARR}</span></a></div>`;
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Courses', R + 'courses.html'], [esc(c.name)]], eyebrow: `${esc(c.name)} course online`, h1: `${esc(c.name)} course, <span class="serif">one to one.</span>`, lead: c.lead, side })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('Course outline', `What you'll <span class="serif">learn.</span>`, 'Every course is tailored, so your trainer will reorder, skip or extend modules to fit your goals.')}
    <div class="incl-grid reveal-group">
      ${c.modules.map(([h, d], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(i === c.modules.length - 1 ? 'award' : c.icon)}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap split2">
    <div>
      <span class="eyebrow">Who it's for</span>
      <h2 class="split" style="margin-top:18px">Made for <span class="serif">students</span> and switchers.</h2>
      <p class="lead reveal">No fixed batches and no prerecorded videos. You learn at your pace, on the problems that matter to you.</p>
      <div class="chips reveal-group">${c.who.map(l => `<span><i class="dot"></i>${esc(l)}</span>`).join('')}</div>
      <p class="lead reveal" style="margin:30px 0 0;font-size:15px">Part of our <a href="${R}services/${svc.slug}.html" class="text-link">${esc(svc.name)}</a>. See every tool we teach on the <a href="${R}tools.html" class="text-link">tools page</a>.</p>
    </div>
    <div class="recv reveal">
      <h3>How the course works</h3>
      <ul><li><i></i>A trainer who uses ${esc(c.name)} in real work</li><li><i></i>Live 1:1 sessions, scheduled around you</li><li><i></i>Hands on practice on your own computer</li><li><i></i>Notes and practice tasks after each session</li><li><i></i>A project you can show employers or examiners</li></ul>
      <a href="#quote" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
    </div>
  </div>
</section>
${PROCESS}
${faq(cFaq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('More courses', 'Pair it with <span class="serif">another skill.</span>', `<a class="more-link" href="${R}courses.html">All courses</a>`)}
    <div class="chips reveal-group">${COURSES.filter(o => o !== c).map(o => `<a href="${R}courses/${o.slug}.html">${ic(o.icon)}${esc(o.name)} course</a>`).join('')}</div>
  </div>
</section>
${cta(R)}`;
    page(`courses/${c.slug}.html`, R, `${c.title} | EducationMent`, c.lead, { path: p, og: 'courses', priority: 0.85,
      ld: [{ '@context': 'https://schema.org', '@type': 'Course', name: `${c.name} course`, description: c.lead, url: SITE + p, provider: { '@id': SITE + '/#org' }, inLanguage: 'en',
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'Flexible, one to one' } }, crumbLD([['Home', '/'], ['Courses', '/courses'], [`${c.name} course`, p]]), faqLD(cFaq)] }, 'tools', '#quote', body);
  });
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Courses']], eyebrow: 'Software courses', h1: 'Software courses, taught <span class="serif">one to one.</span>', lead: 'Learn data science, Python, Power BI, machine learning, SQL, Tableau, AutoCAD, SolidWorks, MATLAB, ANSYS, cybersecurity and web development with a trainer who adapts every session to you.', side: quoteForm(TOOLS_OPT, 'Computer Science') })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('Courses', 'Pick a skill. <span class="serif">Start this week.</span>', `Want a tool that isn't listed? <a href="${R}tools.html" class="text-link">See all the tools we teach</a>.`)}
    <div class="svc-grid three">
      ${COURSES.map(c => courseCard(R, c)).join('\n      ')}
    </div>
  </div>
</section>
${PROCESS}
${faq([['Are the courses live or recorded?', 'Every course is live and one to one. There are no prerecorded videos or fixed batches.'], ['Can I start from zero?', 'Yes. Many students start with no experience at all.'], ['Can I combine a course with my coursework or project?', 'Yes. Most students learn on their own data, code or models.'], ...GENERAL_FAQ.slice(2, 4)])}
${cta(R)}`;
    page('courses.html', R, 'Online Software Courses: Data Science, Python, Power BI, AutoCAD and More | EducationMent', 'Live one to one courses in data science, Python, Power BI, machine learning, SQL, Tableau, AutoCAD, SolidWorks, MATLAB, ANSYS, cybersecurity and web development.', { path: '/courses', og: 'courses', priority: 0.9,
      ld: [crumbLD([['Home', '/'], ['Courses', '/courses']])] }, 'tools', '#quote', body);
  }

  /* ---------------- countries ---------------- */
  COUNTRIES.forEach(k => {
    const R = '../', p = `/locations/${k.slug}`;
    const kFaq = [...k.faqs, ...GENERAL_FAQ.slice(0, 2)];
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Locations', R + 'locations.html'], [esc(k.name)]], eyebrow: `${k.flag} Students in ${esc(k.name === 'United States' ? 'the US' : k.name === 'United Kingdom' ? 'the UK' : k.name === 'United Arab Emirates' ? 'the UAE' : k.name)}`, h1: k.h1, lead: k.lead, side: quoteForm(SVC[k.popular[0]].opt) })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('Local know how', `Mentors who know <span class="serif">your system.</span>`, 'Your mentor works to your university\'s handbook, marking criteria and referencing style, not a generic template.')}
    <div class="incl-grid reveal-group">
      ${k.facts.map(([h, d], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(['quote', 'award', 'cap', 'clock'][i])}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('Most requested', `Popular with students in <span class="serif">${esc(inK(k))}.</span>`, `<a class="more-link" href="${R}services.html">View all services</a>`)}
    <div class="svc-grid">
      ${k.popular.map(s => svcCard(R, SVC[s], SERVICES.indexOf(SVC[s]))).join('\n      ')}
    </div>
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">Subject tutors students in ${esc(inK(k))} book most:</p>
    <div class="chips reveal-group">${k.tutors.map(s => T[s]).map(t => `<a href="${R}tutors/${t.slug}.html">${ic(t.icon)}${esc(t.name)}</a>`).join('')}</div>
  </div>
</section>
${(CITIES[k.slug] || []).length ? `<section class="sec" style="padding-top:0">
  <div class="wrap">
    ${secHead('Cities', `Students we support across <span class="serif">${esc(k.short)}.</span>`, 'All sessions are online, so you can learn with a specialist wherever you study.')}
    <div class="chips reveal-group">${CITIES[k.slug].map(c => `<a href="${R}locations/${k.slug}/${c[0]}.html">${esc(c[1])}</a>`).join('')}</div>
  </div>
</section>` : ''}
${(INST[k.slug] || []).length ? `<section class="sec" style="padding-top:0">
  <div class="wrap">
    ${secHead('Universities and colleges', `Coaching for students at <span class="serif">your</span> institution.`, `<a class="more-link" href="${R}universities.html">All universities and colleges</a>`)}
    <div class="chips reveal-group">${INST[k.slug].map(o => `<a href="${R}universities/${o[0]}.html">${esc(o[1])}</a>`).join('')}</div>
  </div>
</section>` : ''}
${PROCESS}
${faq(kFaq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Free guides', 'Guides students in <span class="serif">' + esc(inK(k)) + '</span> read most.', `<a class="more-link" href="${R}guides.html">All guides</a>`)}
    ${guideGrid(R, k.guides.map(s => G[s]).slice(0, 3))}
  </div>
</section>
${cta(R)}`;
    page(`locations/${k.slug}.html`, R, `${k.title} | EducationMent`, k.lead, { path: p, og: 'locations', priority: 0.8,
      ld: [serviceLD(k.title, k.lead, p), crumbLD([['Home', '/'], ['Locations', '/locations'], [k.name, p]]), faqLD(kFaq)] }, '', '#quote', body);
  });
  /* ---------------- cities ---------------- */
  const CITY_TITLE = {
    uk: c => [`Dissertation Help and Online Tutors in ${c}`, `Dissertation help and online tutors in <span class="serif">${c}.</span>`, 'dissertation mentoring, assignment coaching, statistics help and subject tutoring'],
    usa: c => [`Online Tutoring in ${c}: Tutors for College and Grad Students`, `Online tutors for college students in <span class="serif">${c}.</span>`, 'subject tutoring, statistics and coding help, writing coaching and thesis support'],
    australia: c => [`Assignment Coaching and Online Tutors in ${c}`, `Assignment coaching and tutors for students in <span class="serif">${c}.</span>`, 'assignment coaching, subject tutoring, nursing and law tutoring, and thesis support'],
    canada: c => [`Online Tutors and Research Coaching in ${c}`, `Online tutors and research coaching in <span class="serif">${c}.</span>`, 'subject tutoring, writing coaching, statistics and programming help, and thesis support'],
    uae: c => [`Tutors, Dissertation Mentoring and Software Training in ${c}`, `Tutoring, dissertation mentoring and software training in <span class="serif">${c}.</span>`, 'dissertation mentoring, subject tutoring and training in Power BI, AutoCAD, MATLAB and more'],
    'new-zealand': c => [`Online Tutors and Assignment Coaching in ${c}`, `Online tutors and assignment coaching in <span class="serif">${c}.</span>`, 'subject tutoring, assignment coaching, data analysis training and thesis support'],
    india: c => [`Final Year Projects, PhD Help & Software Training in ${c}`, `Project guidance, PhD support and software training in <span class="serif">${c}.</span>`, 'final year project guidance, PhD and publication support, and training in Python, Power BI, AutoCAD and more'],
  };
  const SVC_CITY = { 'dissertation-mentoring': 'Dissertation help', 'research-writing-coaching': 'Assignment and essay coaching', 'research-proposal-guidance': 'Research proposal help',
    'data-analysis-training': 'SPSS and statistics help', 'programming-tutoring': 'Programming tutoring', 'engineering-software-training': 'AutoCAD and engineering software training',
    'live-sessions': 'Online tutoring', 'presentation-viva-coaching': 'Viva and presentation coaching', 'career-readiness': 'CV and interview coaching',
    'final-year-project-mentoring': 'Final year project guidance', 'phd-publication-guidance': 'PhD and publication guidance' };
  const cityCard = (R, s, c) => `<a class="svc tilt" href="${R}services/${s.slug}.html">
        <span class="idx">Online</span>
        <span class="ic">${ic(s.icon)}</span>
        <h3>${esc(SVC_CITY[s.slug])} in ${esc(c)}</h3>
        <p>${esc(s.short)}</p>
        <span class="more">How it works <i>${ARR}</i></span>
      </a>`;
  COUNTRIES.forEach(k => (CITIES[k.slug] || []).forEach(([slug, city, tz, unis, note]) => {
    const R = '../../', p = `/locations/${k.slug}/${slug}`, [title, h1, what] = CITY_TITLE[k.slug](city);
    const svcs = [...new Set([...k.popular, 'live-sessions', 'research-proposal-guidance', 'presentation-viva-coaching', 'career-readiness'])].slice(0, 6).map(s => SVC[s]);
    const lead = `Live, one to one ${what} for students at universities in ${city}. Every session is online with a specialist in your subject, scheduled in ${tz}.`;
    const cFaq = [
      [`Do you offer in person tutoring in ${city}?`, `No. All sessions are live and online, which lets us match you with a specialist in your exact subject rather than whoever is nearby. Sessions are scheduled in ${tz}, including evenings and weekends.`],
      [`Can you help students at ${unis[0]} and other universities in ${city}?`, `Yes. Your mentor works to your own module handbook, marking criteria and referencing style. EducationMent is an independent service and is not affiliated with any university.`],
      k.faqs[1] || k.faqs[0],
      ...GENERAL_FAQ.slice(0, 1),
    ];
    const others = (CITIES[k.slug] || []).filter(o => o[0] !== slug);
    const facts = [['clock', 'Time zone', `Sessions scheduled in ${tz}, evenings and weekends included.`], ...k.facts.slice(0, 3).map(([h, d], i) => [['quote', 'award', 'cap'][i], h, d])];
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Locations', R + 'locations.html'], [esc(k.name), `${R}locations/${k.slug}.html`], [esc(city)]], eyebrow: `${k.flag} ${esc(city)}, ${esc(k.short)}`, h1, lead, side: quoteForm(SVC[k.popular[0]].opt) })}
<section class="sec" style="padding-top:70px">
  <div class="wrap">
    ${secHead(`Universities in ${esc(city)}`, `Mentoring for students across <span class="serif">${esc(city)}.</span>`, note && !CITIES.INTROS[`${k.slug}/${slug}`] ? esc(note) : `Whichever university you attend in ${esc(city)}, your mentor works to your course handbook, marking criteria and referencing style.`)}
    ${(CITIES.INTROS[`${k.slug}/${slug}`] || []).map(t => `<p class="lead reveal city-intro">${esc(t)}</p>`).join('')}
    <div class="chips reveal-group">${unis.map(u => `<span><i class="dot"></i>${esc(u)}</span>`).join('')}</div>
    ${(INST[k.slug] || []).some(o => o[4] === slug) ? `<p class="lead reveal" style="margin:26px 0 14px;font-size:15px">Coaching for students at:</p><div class="chips reveal-group">${INST[k.slug].filter(o => o[4] === slug).map(o => `<a href="${R}universities/${o[0]}.html">${esc(o[1])}</a>`).join('')}</div>` : ''}
    <p class="lead reveal" style="margin:22px 0 0;font-size:14px">EducationMent is independent and not affiliated with these universities. We support students at any university in ${esc(city)} and beyond.</p>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('How we help', `Support for ${esc(city)} students, <span class="serif">online.</span>`, `<a class="more-link" href="${R}services.html">View all services</a>`)}
    <div class="svc-grid three">
      ${svcs.map(s => cityCard(R, s, city)).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    ${secHead('Local know how', `Built around how ${({ usa: 'US', australia: 'Australian', canada: 'Canadian', india: 'Indian' })[k.slug] || esc(k.short)} <span class="serif">universities work.</span>`)}
    <div class="incl-grid reveal-group">
      ${facts.map(([icon, h, d], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(icon)}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">Online tutors for students in ${esc(city)}:</p>
    <div class="chips reveal-group">${k.tutors.map(s => T[s]).map(t => `<a href="${R}tutors/${t.slug}.html">${ic(t.icon)}${esc(t.name)}</a>`).join('')}</div>
    <p class="lead reveal" style="margin:30px 0 16px;font-size:15px">Software courses, live and one to one:</p>
    <div class="chips reveal-group">${COURSES.map(c => `<a href="${R}courses/${c.slug}.html">${ic(c.icon)}${esc(c.name)}</a>`).join('')}</div>
  </div>
</section>
${PROCESS}
${faq(cFaq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Free guides', 'Popular with students in <span class="serif">' + esc(inK(k)) + '.</span>', `<a class="more-link" href="${R}guides.html">All guides</a>`)}
    ${guideGrid(R, k.guides.map(s => G[s]).slice(0, 3))}
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">Other cities in ${esc(inK(k))}:</p>
    <div class="chips reveal-group">${others.map(o => `<a href="${R}locations/${k.slug}/${o[0]}.html">${esc(o[1])}</a>`).join('')}<a href="${R}locations/${k.slug}.html">All of ${esc(k.short)}</a></div>
  </div>
</section>
${cta(R)}`;
    page(`locations/${k.slug}/${slug}.html`, R, `${title} | EducationMent`, `${title}. 1:1 online sessions for ${unis[0]} and other ${city} students.`, { path: p, og: 'locations', priority: 0.6,
      ld: [{ ...serviceLD(title, lead, p), areaServed: { '@type': 'City', name: city, containedInPlace: { '@type': 'Country', name: k.name } } },
        crumbLD([['Home', '/'], ['Locations', '/locations'], [k.name, `/locations/${k.slug}`], [city, p]]), faqLD(cFaq)] }, '', '#quote', body);
  }));
  /* ---------------- locations hub ---------------- */
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Locations']], eyebrow: 'Locations', h1: 'Online mentoring wherever <span class="serif">you study.</span>', lead: 'Live, one to one tutoring, dissertation mentoring and software training for students in the UK, USA, Australia, Canada, the UAE, New Zealand and India. Find your country and city below.', solo: true, ctas: false })}
${COUNTRIES.map((k, i) => `<section class="sec"${i % 2 ? ' style="background:#fff"' : (i === 0 ? ' style="padding-top:70px"' : '')}>
  <div class="wrap">
    ${secHead(`${k.flag} ${esc(k.name)}`, `<a href="locations/${k.slug}.html">${esc(k.title)}</a>`)}
    <div class="chips reveal-group">${(CITIES[k.slug] || []).map(c => `<a href="locations/${k.slug}/${c[0]}.html">${esc(c[1])}</a>`).join('')}</div>
  </div>
</section>`).join('\n')}
${cta(R)}`;
    page('locations.html', R, 'Locations: Online Tutoring and Mentoring by Country and City | EducationMent', 'Find online tutoring, dissertation mentoring, assignment coaching and software training for students in the UK, USA, Australia, Canada, UAE, New Zealand and India, city by city.', { path: '/locations', og: 'locations', priority: 0.7,
      ld: [crumbLD([['Home', '/'], ['Locations', '/locations']])] }, '', 'contact.html#quote', body);
  }
  /* ---------------- universities and colleges ---------------- */
  const UK_UG = ["Bachelor's students", "BA and BSc degrees, foundation years and top up degrees: essays, reports, presentations, exams and a final year dissertation or project, usually around 8,000 to 12,000 words."];
  const UK_PG = ["Master's students", "One year MSc, MA, MBA and LLM courses: module essays, reports and case studies, then a 12,000 to 20,000 word dissertation, usually written over the summer."];
  const LEVELS = {
    uk: () => [UK_UG, UK_PG],
    canada: t => t === 'college'
      ? [["Diploma and bachelor's students", "Diplomas, advanced diplomas and applied bachelor's degrees: assignments, lab reports, group projects, presentations and exams."], ['Graduate certificate students', "One or two year postgraduate certificates for graduates: applied courses with case studies, business reports and a capstone project, often studied alongside part time work."]]
      : [["Bachelor's students", "Four year bachelor's degrees: papers, lab reports, problem sets, exams and, in honours programmes, a thesis."], ["Master's and MBA students", "Course based and thesis based master's degrees and MBAs: case studies, research papers, a major research project or a thesis."]],
    australia: () => [["Bachelor's students", "Three year bachelor's degrees: essays, reports, reflective writing, case studies, group assignments and exams, graded from Fail to High Distinction."], ["Master's students", "Coursework master's degrees, usually 1.5 to 2 years: case studies, business reports, research projects and capstone units."]],
    usa: () => [['Undergraduate students', "Four year bachelor's degrees: problem sets, lab reports, papers, coding assignments and exams, with a GPA on a 4.0 scale."], ['Graduate students', "Master's degrees, often in STEM: programming and data projects, research papers, capstone projects and an optional thesis."]],
    uae: () => [["Bachelor's students", "Bachelor's degrees taught to your parent university's system: essays, reports, projects and exams, with grading and referencing set by that institution."], ["Master's and MBA students", "Master's and MBA programmes, many studied part time alongside work: case studies, business reports and a dissertation or capstone."]],
    'new-zealand': () => [["Bachelor's and diploma students", "Bachelor's degrees and diplomas: essays, reports, lab work, practical projects and exams, graded from A+ to E."], ['Postgraduate students', "Graduate diplomas, postgraduate diplomas and master's degrees: applied projects, reports, research essays and theses."]],
  };
  const REF = { uk: 'Harvard on most courses (often Cite Them Right), with OSCOLA for law and APA in psychology and some health courses.', canada: 'APA 7 on most college and business courses, with MLA or IEEE in some programmes.', australia: 'Harvard or APA 7 depending on the faculty, with AGLC for law and IEEE in engineering.', usa: 'APA, MLA, Chicago or IEEE depending on your field.', uae: 'The style set by your parent university, most often Harvard or APA.', 'new-zealand': 'APA 7 on most courses, with other styles in some departments.' };
  const TYPE_LABEL = { uni: 'University', campus: 'City campus', college: 'College', private: 'Private institution', branch: 'Branch campus' };
  const instTitle = (n) => `${n} Assignment Help & Dissertation Coaching`;
  const instCard = (R, s, short) => `<a class="svc tilt" href="${R}services/${s.slug}.html">
        <span class="idx">1:1</span>
        <span class="ic">${ic(s.icon)}</span>
        <h3>${esc(SVC_CITY[s.slug])} for ${esc(short)} students</h3>
        <p>${esc(s.short)}</p>
        <span class="more">How it works <i>${ARR}</i></span>
      </a>`;
  const ALL_INST = [];
  COUNTRIES.forEach(k => (INST[k.slug] || []).forEach(([slug, name, short, cityLabel, citySlug, type, note]) => {
    ALL_INST.push({ k, slug, name, short, cityLabel, citySlug, type });
    const R = '../', p = `/universities/${slug}`, title = instTitle(name);
    const levels = LEVELS[k.slug](type);
    const lead = `Independent, one to one coaching for ${name} students, bachelor's and master's: assignment coaching with feedback on your own drafts, dissertation mentoring, subject tutoring and software training, live online.`;
    const svcs = [...new Set(['research-writing-coaching', 'dissertation-mentoring', ...k.popular, 'live-sessions', 'career-readiness'])].slice(0, 6).map(s => SVC[s]);
    const cityHref = citySlug ? `${R}locations/${k.slug}/${citySlug}.html` : `${R}locations/${k.slug}.html`;
    const peers = (INST[k.slug] || []).filter(o => o[0] !== slug && (o[4] && o[4] === citySlug)).slice(0, 12);
    const iFaq = [
      [`Do you offer assignment help for ${name} students?`, `Yes, through coaching. Your mentor explains the brief and marking criteria, teaches the concepts and gives feedback on your own draft, so you submit work that is genuinely yours. We do not write assignments for submission.`],
      [`Is EducationMent part of ${short}?`, `No. EducationMent is an independent mentoring and tutoring service and is not affiliated with, endorsed by or connected to ${name}. Use your university's own support services too; they are free.`],
      [`Can you help with a ${short} dissertation or final project?`, `Yes. A mentor in your subject coaches you through the question, methodology, analysis and writing, and gives feedback on the chapters you write, working to your module handbook.`],
      [`Do you help both bachelor's and master's students at ${short}?`, `Yes. We support first year undergraduates adjusting to university study through to master's students writing their dissertation, and ${k.slug === 'canada' ? 'diploma and graduate certificate students as well' : 'postgraduate students on taught and research programmes'}.`],
      [`Which referencing style does ${short} use?`, `Most courses use ${REF[k.slug].replace(/\.$/, '')}, but always check your module handbook. Your mentor works to whatever your course requires.`],
    ];
    const facts = [['cap', ...levels[0]], ['award', ...levels[1]], ['quote', 'Referencing', REF[k.slug]], ['clock', 'Session times', 'Live online sessions scheduled in your time zone, including evenings and weekends, so they fit around classes and work.']];
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Universities', R + 'universities.html'], [esc(short)]], eyebrow: `${k.flag} ${esc(TYPE_LABEL[type])} · ${esc(cityLabel)}`, h1: `Assignment coaching and tutors for <span class="serif">${esc(short)}</span> students.`, lead, side: quoteForm('Research & Writing') })}
<section class="sec" style="padding-top:70px">
  <div class="wrap">
    ${secHead(`Studying at ${esc(short)}`, `Support for every <span class="serif">level.</span>`, note ? esc(note) : `Whether you are in your first year or writing your master's dissertation, your mentor works to your ${esc(short)} module handbook and marking criteria.`)}
    <div class="incl-grid reveal-group">
      ${facts.map(([icon, h, d], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(icon)}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('How we help', `Coaching for ${esc(short)} <span class="serif">students.</span>`, `<a class="more-link" href="${R}services.html">View all services</a>`)}
    <div class="svc-grid three">
      ${svcs.map(s => instCard(R, s, short)).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap split2">
    <div>
      <span class="eyebrow">Subjects and software</span>
      <h2 class="split" style="margin-top:18px">A specialist in <span class="serif">your</span> course.</h2>
      <p class="lead reveal">Business, computing, data, engineering, health and law are the subjects ${esc(short)} students ask us about most.</p>
      <div class="chips reveal-group">${TUTORS.map(t => `<a href="${R}tutors/${t.slug}.html">${ic(t.icon)}${esc(t.name)}</a>`).join('')}</div>
      <p class="lead reveal" style="margin:26px 0 14px;font-size:15px">Software courses, live and one to one:</p>
      <div class="chips reveal-group">${COURSES.map(c => `<a href="${R}courses/${c.slug}.html">${ic(c.icon)}${esc(c.name)}</a>`).join('')}</div>
    </div>
    <div class="recv reveal">
      <h3>What we do, and what we don't</h3>
      <ul><li><i></i>Explain your brief and marking criteria</li><li><i></i>Teach the concepts, methods and software</li><li><i></i>Give feedback on drafts you have written</li><li><i></i>Never write work for you to submit</li><li><i></i>Never sit exams or tests for you</li></ul>
      <a href="#quote" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
    </div>
  </div>
</section>
${PROCESS}
${faq(iFaq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Free guides', 'Read before your <span class="serif">next deadline.</span>', `<a class="more-link" href="${R}guides.html">All guides</a>`)}
    ${guideGrid(R, ['first-university-assignment', 'masters-dissertation-timeline', 'academic-writing-international-students'].map(s => G[s]))}
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">${peers.length ? `Other institutions in ${esc(cityLabel.split(/,| and /)[0])}:` : `More in ${esc(inK(k))}:`}</p>
    <div class="chips reveal-group">${peers.map(o => `<a href="${R}universities/${o[0]}.html">${esc(o[1])}</a>`).join('')}<a href="${cityHref}">${citySlug ? 'Students in ' + esc((CITIES[k.slug].find(c => c[0] === citySlug) || [0, k.short])[1]) : 'Students in ' + esc(inK(k))}</a><a href="${R}universities.html">All universities and colleges</a></div>
  </div>
</section>
${cta(R)}`;
    page(`universities/${slug}.html`, R, `${title} | EducationMent`, `1:1 coaching for ${name} students: assignment feedback, dissertation mentoring and tutors. Independent, not affiliated with ${short}.`, { path: p, og: 'universities', priority: 0.55,
      ld: [{ ...serviceLD(title, lead, p), audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: `Students at ${name}` } },
        crumbLD([['Home', '/'], ['Universities', '/universities'], [short, p]]), faqLD(iFaq)] }, '', '#quote', body);
  }));
  // universities page: one directory per country, grouped by city, with a search box and type filters
  const TYPE_LBL = { campus: 'City campus', branch: 'Branch campus', college: 'College', private: 'Private' };
  const WORLD = require('./content/world-dots.js');
  const UM_LL = { uk: [53.5, -2], canada: [50, -97], australia: [-26, 134], usa: [39, -98], uae: [24.4, 54.4], 'new-zealand': [-41, 174], europe: [48.5, 10], india: [22, 79] };
  require('fs').writeFileSync(require('path').join(__dirname, '..', 'assets', 'world-dots.json'), JSON.stringify({ W: WORLD.W, H: WORLD.H, d: WORLD.dots.map(([x, y, c]) => [x, y, c ? Object.keys(UM_LL).indexOf(c) + 1 : 0]) }));
  const TYPE_TAB = t => (t === 'campus' || t === 'branch') ? 'campus' : (t === 'college' || t === 'private') ? 'college' : 'uni';
  const uniDir = (k, list) => {
    const firstCity = c => /^London, Ontario/.test(c) ? 'London, Ontario' : /^Sydney, Nova Scotia/.test(c) ? 'Sydney, Nova Scotia' : /^(Multiple campuses|London and other cities)$/.test(c) ? '' : c.split(/,\s*| and /)[0].replace(/^near /, '');
    const groups = new Map();
    list.forEach(o => { const c = firstCity(o[3] || ''); const g = groups.get(c) || []; g.push(o); groups.set(c, g); });
    const liveN = g => g.filter(o => LIVE.has(o[0])).length;
    const ranked = [...groups].filter(([c]) => c).sort((x, y) => y[1].length - x[1].length || liveN(y[1]) - liveN(x[1]) || x[0].localeCompare(y[0]));
    const big = ranked.length <= 7 ? ranked : ranked.slice(0, 5);
    const rest = [...ranked.slice(5).flatMap(([, g]) => g), ...(groups.get('') || [])].sort((x, y) => x[1].localeCompare(y[1]));
    const groupsAll = [...big, ...(rest.length ? [[big.length ? 'Other cities' : 'All cities', rest]] : [])];
    const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
    const card = o => { const live = LIVE.has(o[0]); const tag = TYPE_LBL[o[5]] ? '<em>' + TYPE_LBL[o[5]] + '</em>' : ''; const href = live ? 'universities/' + o[0] + '.html' : 'contact.html?uni=' + encodeURIComponent(o[1]) + '#quote'; return '<li data-t="' + TYPE_TAB(o[5]) + '" data-q="' + esc((o[1] + ' ' + o[2] + ' ' + (o[3] || '')).toLowerCase()) + '"><a class="uc' + (live ? ' live' : '') + '" href="' + href + '">' + tag + '<b>' + esc(o[1]) + '</b><span class="uc-city">' + PIN + esc(o[3] || k.short) + '</span><span class="uc-go">' + (live ? 'Student help' : '<span class="uc-l">Ask about this university</span><span class="uc-s">Ask us</span>') + ' <i>' + ARR + '</i></span></a></li>'; };
    const block = ([title, g], i) => '<div class="ud-g" data-g="' + i + '"' + (i ? ' data-off' : '') + '><h3>' + esc(title) + ' <span>' + g.length + '</span></h3><ul class="uc-grid">' + g.map(card).join('') + '</ul>' + (g.length > 8 ? '<button type="button" class="uc-more" aria-expanded="false"><span class="a">Show all ' + g.length + ' in ' + esc(title) + '</span><span class="b">Show less</span></button>' : '') + '</div>';
    return '<div class="udir" data-udir>\n      <div class="ud-tabs" role="group" aria-label="Cities in ' + esc(inK(k)) + '">' + groupsAll.map(([c, g], i) => '<button type="button" data-g="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '"' + (i ? '' : ' class="on"') + '>' + esc(c) + ' <span>' + g.length + '</span></button>').join('') + '</div>\n      <div class="ud-cols">' + groupsAll.map(block).join('') + '</div>\n    </div>';
  };
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Universities']], eyebrow: 'Universities and colleges', h1: 'Support for students at <span class="serif">your</span> university.', lead: 'Independent, one to one assignment coaching, dissertation mentoring, tutoring and software training for bachelor\'s, master\'s, diploma and graduate certificate students at universities and colleges in the UK, Canada, Australia, the USA, the UAE and New Zealand. We are not affiliated with any of the institutions listed.', solo: true, ctas: false })}
<section class="sec unis" style="padding-top:70px">
  <div class="wrap">
    <div class="um-stage" aria-hidden="true"><canvas class="um-map"></canvas><div class="um-pins">${COUNTRIES.filter(k => (INST_ALL[k.slug] || []).length).map(k => { const ll = UM_LL[k.slug] || [0, 0]; return '<span class="um-pin" data-c="' + k.slug + '" style="left:' + ((ll[1] + 180) / 360 * 100).toFixed(2) + '%;top:' + ((WORLD.LAT0 - ll[0]) / 360 * WORLD.W / WORLD.H * 100).toFixed(2) + '%"><i></i><b>' + esc(k.short) + '</b></span>'; }).join('')}</div></div>
    <div class="uw-bar">
      <label class="ud-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span class="sr-only">Find your university</span><input type="search" placeholder="Search any university or city" autocomplete="off"></label>
      <div class="uw-tabs" role="group" aria-label="Countries">${COUNTRIES.filter(k => (INST_ALL[k.slug] || []).length).map((k, i) => '<button type="button" data-c="' + k.slug + '" aria-pressed="' + (i ? 'false' : 'true') + '"' + (i ? '' : ' class="on"') + '>' + esc(k.short) + ' <span class="n">' + (INST_ALL[k.slug] || []).length + '</span></button>').join('')}</div>
    </div>
${COUNTRIES.filter(k => (INST_ALL[k.slug] || []).length).map((k, i) => `    <div class="uw-panel" data-c="${k.slug}"${i ? ' data-off' : ''}>
      <div class="uw-head"><h2>Universities and colleges in <span class="serif">${esc(inK(k))}.</span></h2><a class="more-link" href="locations/${k.slug}.html">Students in ${esc(inK(k))}</a></div>
      ${uniDir(k, INST_ALL[k.slug] || [])}
      <p class="uni-count">${(INST_ALL[k.slug] || []).length} universities and colleges in ${esc(inK(k))}, and more on request.</p>
    </div>`).join('\n')}
    <p class="ud-none" hidden>No match yet. We support many more institutions: <a href="contact.html#quote" data-ask>ask us about yours</a>.</p>
  </div>
</section>
${cta(R)}`;
    page('universities.html', R, 'Universities and Colleges We Support: Assignment Coaching and Tutors | EducationMent', 'Independent assignment coaching, dissertation mentoring and tutoring for students at universities and colleges across the UK, Canada, Australia, the USA, the UAE and New Zealand.', { path: '/universities', og: 'universities', priority: 0.7,
      ld: [crumbLD([['Home', '/'], ['Universities', '/universities']])] }, '', 'contact.html#quote', body);
  }
  /* ---------------- become a mentor (tutor recruitment) ---------------- */
  {
    const R = '';
    const ROLES = [
      ['cap', 'Subject tutors', 'Teach university and college students one to one in maths, statistics, sciences, economics, finance, law, nursing, English and more.'],
      ['doc', 'Dissertation and research mentors', 'Guide Master\'s and PhD students through research design, methodology, analysis and writing, with feedback on their own drafts.'],
      ['monitor', 'Software and coding trainers', 'Teach Python, R, SPSS, Power BI, Tableau, SQL, Java, web development and more, live and screen shared.'],
      ['gear', 'Engineering software trainers', 'Train students in AutoCAD, SolidWorks, CATIA, ANSYS, MATLAB and Simulink on their own models and projects.'],
      ['layers', 'Final year project mentors (India)', 'Help B.Tech, BE, MCA, BCA and MBA teams choose topics, plan builds, learn tools and prepare for their viva.'],
      ['user', 'Career coaches', 'Run CV reviews, ATS resume coaching, SOP feedback and mock interviews for students and graduates.'],
    ];
    const MFAQ = [
      ['Is this an assignment writing job?', 'No. We never ask mentors to write essays, dissertations, code or assignments for students to submit, and we do not work with mentors who do. You teach, explain and give feedback; students do their own work.'],
      ['Can I tutor online from anywhere?', 'Yes. All sessions are live and online, so you can mentor from anywhere with a reliable internet connection, a computer and a quiet place to teach.'],
      ['What qualifications do I need?', 'Usually a degree in the subject you want to teach, with a Master\'s or PhD preferred for dissertation and research mentoring. For software training, strong practical experience with the tool matters as much as formal qualifications.'],
      ['Is it full time or part time?', 'Most mentors work part time and choose the hours they offer. How many sessions you get depends on demand in your subject and your availability.'],
      ['How much do online tutors earn here?', 'Pay depends on your subject, level and experience, and is agreed with you before you take your first student.'],
      ['What happens after I apply?', 'If your profile matches what students are asking for, we invite you to a short call and a demo session. Successful mentors complete a brief onboarding on our teaching and integrity guidelines before taking students.'],
    ];
    const step = (n, icon, h, p, tag) => `<div class="step"><div class="node">${n}</div><div class="card"><span class="big" aria-hidden="true">${n}</span><span class="sic">${ic(icon)}</span><h3>${h}</h3><p>${p}</p><span class="tag">${ic('check', 3)}${tag}</span></div></div>`;
    const side = `<div class="ph-card"><h3>Who we're looking for</h3><ul class="mentor-req">${['A degree in the subject you teach', 'Master\'s or PhD for research mentoring', 'Hands on skill in the software you train', 'Clear spoken and written English', 'A stable internet connection and a quiet space', 'A commitment to academic integrity'].map(x => `<li>${ic('check', 3)}${x}</li>`).join('')}</ul><a href="#apply" class="btn btn-primary" style="margin-top:20px;width:100%;justify-content:center">Apply to become a mentor <span class="arr">${ARR}</span></a></div>`;
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Become a mentor']], eyebrow: 'Online tutoring jobs', h1: 'Teach what you know. <span class="serif">Mentor online.</span>', lead: 'We are looking for subject experts, researchers and software trainers to tutor and mentor university students online, one to one, from anywhere. Part time, flexible and built on real teaching, never on doing students\' work for them.', side, ctas: false })}
<section class="sec" style="padding-top:70px">
  <div class="wrap">
    ${secHead('Open roles', 'Online tutoring and <span class="serif">mentoring roles.</span>', 'We add mentors in the subjects and tools students ask us for most. If yours is not listed, apply anyway and tell us what you teach.')}
    <div class="incl-grid reveal-group">
      ${ROLES.map(([k, h, d], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(k)}</span><h3>${h}</h3><p>${d}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap split2">
    <div>
      <span class="eyebrow">Why mentor with us</span>
      <h2 class="split" style="margin-top:18px">Work that uses <span class="serif">your expertise.</span></h2>
      <p class="lead reveal">You teach students who genuinely want to learn your subject, in sessions built around their own course, data or project.</p>
      <div class="chips reveal-group">${['Remote, online sessions', 'Choose your own hours', 'Students matched to your expertise', 'University and postgraduate level', 'Students across 8 regions'].map(l => `<span><i class="dot"></i>${l}</span>`).join('')}</div>
    </div>
    <div class="recv reveal">
      <h3>Our integrity rules</h3>
      <ul><li><i></i>We teach methods and explain concepts</li><li><i></i>We give feedback on students' own drafts</li><li><i></i>We never write work for students to submit</li><li><i></i>We never sit exams or tests for students</li><li><i></i>We follow university integrity policies</li></ul>
      <a href="#apply" class="btn btn-primary magnetic">Apply now <span class="arr">${ARR}</span></a>
    </div>
  </div>
</section>
<section class="sec process">
  <div class="wrap">
    ${secHead('How to join', 'From application to <span class="serif">first student.</span>', 'A short, simple process so we can match you with the right students quickly.')}
    <div class="steps">
      <div class="rail"><i></i></div>
      ${step('01', 'edit', 'Apply', 'Tell us what you teach, your qualifications and when you are available.', '5 minutes')}
      ${step('02', 'chat', 'Intro call', 'A short conversation about your subject, experience and teaching style.', 'Video call')}
      ${step('03', 'video', 'Demo session', 'Teach a short sample session so we can see how you explain things.', 'Your subject')}
      ${step('04', 'users', 'Meet students', 'Complete onboarding, then get matched with students who need your expertise.', 'Start mentoring')}
    </div>
  </div>
</section>
<section class="sec" id="apply" style="padding-top:clamp(90px,10vw,130px)">
  <div class="wrap contact-wrap">
    <form class="contact-form cf" data-kind="mentor">
      <h2>Apply to become a mentor</h2>
      <p>Tell us about yourself. If your profile matches what students are asking for, we will contact you to arrange an intro call.</p>
      <div class="cf-grid">
        <div><label for="c-name">Your name</label><input id="c-name" name="name" type="text" placeholder="Full name"></div>
        <div><label for="m-subj">Applying to teach</label><input id="m-subj" name="teach" type="text" placeholder="e.g. Statistics, Nursing, Power BI"></div>
        <div><label for="m-role">Role</label><select id="m-role" name="role">${opts(ROLES.map(r => r[1]).concat('Something else'), ROLES[0][1])}</select></div>
        <div><label for="m-qual">Highest qualification</label><select id="m-qual" name="qualification">${opts(['Bachelor\'s degree', 'Master\'s degree', 'PhD', 'Professional certification', 'Other'], 'Master\'s degree')}</select></div>
        <div><label for="m-country">Country you live in</label><input id="m-country" name="country" type="text" placeholder="e.g. United Kingdom, India"></div>
        <div><label for="m-hours">Hours per week</label><select id="m-hours" name="hours">${opts(['Under 5', '5 to 10', '10 to 20', 'Over 20'], '5 to 10')}</select></div>
        <div class="full"><label for="c-contact">WhatsApp or email</label><input id="c-contact" name="contact" type="text" autocomplete="email" placeholder="How should we reach you?"></div>
        <div class="full"><label for="m-msg">Your experience</label><textarea id="m-msg" name="message" placeholder="Your degrees, teaching or tutoring experience, research or industry work, and a LinkedIn link if you have one"></textarea></div>
      </div>
      <div class="cf-foot">
        <small>We reply to applications that match current student demand</small>
        <button class="btn btn-primary" type="submit">Send application <span class="arr">${ARR}</span></button>
      </div>
    </form>
    <div class="side-stack">
      <div class="side-card dark"><h3>Questions before you apply?</h3><p>Message us on WhatsApp or email and we will tell you whether we currently need mentors in your subject.</p><div class="hours"><i></i>Typical reply within a few working days</div></div>
      <div class="side-card"><h3>Mentors we need most</h3><ul><li>Statistics and data analysis (SPSS, R, Python)</li><li>Nursing and health sciences</li><li>Dissertation and research methods</li><li>Engineering software (AutoCAD, ANSYS, MATLAB)</li><li>Programming and web development</li></ul></div>
    </div>
  </div>
</section>
${faq(MFAQ, 'Questions from <span class="serif">mentors.</span>')}
${cta(R, 'Ready to <span class="serif">mentor online?</span>', '#apply').replace('Book a free consultation with a mentor in your subject. No obligation and no pressure, just a clear plan to help you succeed.', 'Apply in five minutes. Tell us what you teach and when you are available, and we will be in touch if there is a match.').replace('>Book a free consultation <', '>Apply to become a mentor <')}`;
    page('become-a-mentor.html', R, 'Online Tutoring Jobs: Become an Online Tutor and Mentor | EducationMent', 'Online tutoring jobs for subject experts, researchers and software trainers. Tutor university students part time from home, one to one, in maths, statistics, nursing, coding, Power BI, AutoCAD and more.', { path: '/become-a-mentor', og: 'become-a-mentor', priority: 0.7,
      ld: [crumbLD([['Home', '/'], ['Become a mentor', '/become-a-mentor']]), faqLD(MFAQ)] }, 'mentor', 'contact.html#quote', body);
  }
  require('./resources.js')(x, { page, secHead, guideGrid, G });
};
