// Keyword-led pages: free guides, subject tutors, software courses and country pages, plus their hub pages.
// Called from build.js with the shared helpers so every page uses the same header, footer and components.
module.exports = function build(x) {
  const { pages, head, header, footer, scripts, pageHero, quoteForm, faq, cta, ic, esc, ARR, WA, STATS, PROCESS, SERVICES, SUBJECTS,
    GENERAL_FAQ, crumbLD, faqLD, serviceLD, svcCard, toolTile, TOOLS_OPT, SITE, GUIDES, TUTORS, COURSES, COUNTRIES, guideCard, shortTitle, opts } = x;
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
    ${secHead('Keep reading', 'Related <span class="serif">guides.</span>', `<a href="${R}guides.html" style="color:var(--orange);font-weight:700">All free guides</a>`)}
    ${guideGrid(R, g.related.map(s => G[s]).filter(Boolean).slice(0, 3))}
  </div>
</section>
${cta(R, 'Rather learn it <span class="serif">with a mentor?</span>', R + 'contact.html#quote')}`;
    page(`guides/${g.slug}.html`, R, `${g.title} | EducationMent`, g.lead, { path: p, priority: 0.75,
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
${cta(R, 'Stuck even with the guide? <span class="serif">Talk to a mentor.</span>', 'contact.html#quote')}`;
    page('guides.html', R, 'Free Study Guides: Dissertations, Referencing, Research and Careers | EducationMent', 'Free guides on how to write a dissertation, literature review and research proposal, Harvard and APA referencing, SPSS and thematic analysis, final year project ideas, viva questions, SOPs and ATS resumes.', { path: '/guides', priority: 0.85,
      ld: [crumbLD([['Home', '/'], ['Guides', '/guides']]), { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'EducationMent free study guides', url: SITE + '/guides', hasPart: GUIDES.map(g => ({ '@type': 'Article', headline: g.title, url: `${SITE}/guides/${g.slug}` })) }] }, 'guides', 'contact.html#quote', body);
  }

  /* ---------------- subject tutors ---------------- */
  const HOW = [['video', 'Live 1:1 sessions', 'Screen-shared video sessions with the same specialist, at times that suit you.'], ['doc', 'Built on your course', 'Bring your module outline, lecture slides and problem sheets; sessions follow them.'], ['edit', 'Practice and feedback', 'Work through examples together, then get feedback on your own attempts.'], ['clock', 'Flexible booking', 'One revision session before an exam, or a regular weekly slot all term.']];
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
      ${subj ? `<p class="lead reveal" style="margin:30px 0 0;font-size:15px">More on <a href="${R}subjects/${subj.slug}.html" style="color:var(--orange);font-weight:700">${esc(subj.disp || subj.name)} mentoring</a>.</p>` : ''}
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
    ${secHead('Other tutors', 'Need help with <span class="serif">something else?</span>', `<a href="${R}tutors.html" style="color:var(--orange);font-weight:700">All tutors</a>`)}
    <div class="chips reveal-group">${others.map(o => `<a href="${R}tutors/${o.slug}.html">${ic(o.icon)}${esc(o.name)}</a>`).join('')}</div>
  </div>
</section>
${cta(R)}`;
    page(`tutors/${t.slug}.html`, R, `${t.title} | EducationMent`, t.lead, { path: p, priority: 0.85,
      ld: [serviceLD(`Online ${t.name}`, t.lead, p), crumbLD([['Home', '/'], ['Tutors', '/tutors'], [t.name, p]]), faqLD(tFaq)] }, 'subjects', '#quote', body);
  });
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Tutors']], eyebrow: 'Online tutors', h1: 'Find an online tutor in <span class="serif">your subject.</span>', lead: 'One-to-one online tutoring for university and college students: maths, statistics, sciences, economics, finance, law, nursing, academic English and programming, taught live by specialists.', side: quoteForm('Live Tutoring', 'Mathematics') })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('Tutors', 'Specialist tutors, <span class="serif">one to one.</span>', `Don't see your subject? We cover far more. <a href="${R}subjects.html" style="color:var(--orange);font-weight:700">Browse all subjects</a>. Are you a tutor? <a href="${R}become-a-mentor.html" style="color:var(--orange);font-weight:700">Apply to mentor</a>.`)}
    <div class="svc-grid three">
      ${TUTORS.map(t => tutorCard(R, t)).join('\n      ')}
    </div>
  </div>
</section>
${PROCESS}
${faq(GENERAL_FAQ)}
${cta(R)}`;
    page('tutors.html', R, 'Online Tutors for University Students: Math, Statistics, Science, Coding | EducationMent', 'Find an online tutor for university and college: math, statistics, chemistry, physics, economics, finance, law, nursing, academic English, Python and coding. Live 1:1 sessions with specialists.', { path: '/tutors', priority: 0.9,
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
      <p class="lead reveal">No fixed batches and no pre-recorded videos. You learn at your pace, on the problems that matter to you.</p>
      <div class="chips reveal-group">${c.who.map(l => `<span><i class="dot"></i>${esc(l)}</span>`).join('')}</div>
      <p class="lead reveal" style="margin:30px 0 0;font-size:15px">Part of our <a href="${R}services/${svc.slug}.html" style="color:var(--orange);font-weight:700">${esc(svc.name)}</a>. See every tool we teach on the <a href="${R}tools.html" style="color:var(--orange);font-weight:700">tools page</a>.</p>
    </div>
    <div class="recv reveal">
      <h3>How the course works</h3>
      <ul><li><i></i>A trainer who uses ${esc(c.name)} in real work</li><li><i></i>Live 1:1 sessions, scheduled around you</li><li><i></i>Hands-on practice on your own computer</li><li><i></i>Notes and practice tasks after each session</li><li><i></i>A project you can show employers or examiners</li></ul>
      <a href="#quote" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
    </div>
  </div>
</section>
${PROCESS}
${faq(cFaq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('More courses', 'Pair it with <span class="serif">another skill.</span>', `<a href="${R}courses.html" style="color:var(--orange);font-weight:700">All courses</a>`)}
    <div class="chips reveal-group">${COURSES.filter(o => o !== c).map(o => `<a href="${R}courses/${o.slug}.html">${ic(o.icon)}${esc(o.name)} course</a>`).join('')}</div>
  </div>
</section>
${cta(R)}`;
    page(`courses/${c.slug}.html`, R, `${c.title} | EducationMent`, c.lead, { path: p, priority: 0.85,
      ld: [{ '@context': 'https://schema.org', '@type': 'Course', name: `${c.name} course`, description: c.lead, url: SITE + p, provider: { '@id': SITE + '/#org' }, inLanguage: 'en',
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'Flexible, one to one' } }, crumbLD([['Home', '/'], ['Courses', '/courses'], [`${c.name} course`, p]]), faqLD(cFaq)] }, 'tools', '#quote', body);
  });
  {
    const R = '';
    const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Courses']], eyebrow: 'Software courses', h1: 'Software courses, taught <span class="serif">one to one.</span>', lead: 'Learn data science, Python, Power BI, machine learning, SQL, Tableau, AutoCAD, SolidWorks, MATLAB, ANSYS, cybersecurity and web development with a trainer who adapts every session to you.', side: quoteForm(TOOLS_OPT, 'Computer Science') })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('Courses', 'Pick a skill. <span class="serif">Start this week.</span>', `Want a tool that isn't listed? <a href="${R}tools.html" style="color:var(--orange);font-weight:700">See all the tools we teach</a>.`)}
    <div class="svc-grid three">
      ${COURSES.map(c => courseCard(R, c)).join('\n      ')}
    </div>
  </div>
</section>
${PROCESS}
${faq([['Are the courses live or recorded?', 'Every course is live and one to one. There are no pre-recorded videos or fixed batches.'], ['Can I start from zero?', 'Yes. Many students start with no experience at all.'], ['Can I combine a course with my coursework or project?', 'Yes. Most students learn on their own data, code or models.'], ...GENERAL_FAQ.slice(2, 4)])}
${cta(R)}`;
    page('courses.html', R, 'Online Software Courses: Data Science, Python, Power BI, AutoCAD and More | EducationMent', 'Live one-to-one courses in data science, Python, Power BI, machine learning, SQL, Tableau, AutoCAD, SolidWorks, MATLAB, ANSYS, cybersecurity and web development.', { path: '/courses', priority: 0.9,
      ld: [crumbLD([['Home', '/'], ['Courses', '/courses']])] }, 'tools', '#quote', body);
  }

  /* ---------------- countries ---------------- */
  COUNTRIES.forEach(k => {
    const R = '../', p = `/locations/${k.slug}`;
    const kFaq = [...k.faqs, ...GENERAL_FAQ.slice(0, 2)];
    const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Locations'], [esc(k.name)]], eyebrow: `${k.flag} Students in ${esc(k.name === 'United States' ? 'the US' : k.name === 'United Kingdom' ? 'the UK' : k.name === 'United Arab Emirates' ? 'the UAE' : k.name)}`, h1: k.h1, lead: k.lead, side: quoteForm(SVC[k.popular[0]].opt) })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    ${secHead('Local know-how', `Mentors who know <span class="serif">your system.</span>`, 'Your mentor works to your university\'s handbook, marking criteria and referencing style, not a generic template.')}
    <div class="incl-grid reveal-group">
      ${k.facts.map(([h, d], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(['quote', 'award', 'cap', 'clock'][i])}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    ${secHead('Most requested', `Popular with students in <span class="serif">${esc(k.short)}.</span>`, `<a href="${R}services.html" style="color:var(--orange);font-weight:700">View all services</a>`)}
    <div class="svc-grid">
      ${k.popular.map(s => svcCard(R, SVC[s], SERVICES.indexOf(SVC[s]))).join('\n      ')}
    </div>
    <p class="lead reveal" style="margin:44px 0 16px;font-size:15px">Subject tutors students in ${esc(k.short)} book most:</p>
    <div class="chips reveal-group">${k.tutors.map(s => T[s]).map(t => `<a href="${R}tutors/${t.slug}.html">${ic(t.icon)}${esc(t.name)}</a>`).join('')}</div>
  </div>
</section>
${PROCESS}
${faq(kFaq)}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    ${secHead('Free guides', 'Guides students in <span class="serif">' + esc(k.short) + '</span> read most.', `<a href="${R}guides.html" style="color:var(--orange);font-weight:700">All guides</a>`)}
    ${guideGrid(R, k.guides.map(s => G[s]).slice(0, 3))}
  </div>
</section>
${cta(R)}`;
    page(`locations/${k.slug}.html`, R, `${k.title} | EducationMent`, k.lead, { path: p, priority: 0.8,
      ld: [serviceLD(k.title, k.lead, p), crumbLD([['Home', '/'], [k.name, p]]), faqLD(kFaq)] }, '', '#quote', body);
  });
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
    const side = `<div class="ph-card"><h3>Who we're looking for</h3><ul class="mentor-req">${['A degree in the subject you teach', 'Master\'s or PhD for research mentoring', 'Hands-on skill in the software you train', 'Clear spoken and written English', 'A stable internet connection and a quiet space', 'A commitment to academic integrity'].map(x => `<li>${ic('check', 3)}${x}</li>`).join('')}</ul><a href="#apply" class="btn btn-primary" style="margin-top:20px;width:100%;justify-content:center">Apply to become a mentor <span class="arr">${ARR}</span></a></div>`;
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
        <div><label for="c-name">Your name</label><input id="c-name" type="text" placeholder="Full name"></div>
        <div><label for="m-subj">Applying to teach</label><input id="m-subj" type="text" placeholder="e.g. Statistics, Nursing, Power BI"></div>
        <div><label for="m-role">Role</label><select id="m-role">${opts(ROLES.map(r => r[1]).concat('Something else'), ROLES[0][1])}</select></div>
        <div><label for="m-qual">Highest qualification</label><select id="m-qual">${opts(['Bachelor\'s degree', 'Master\'s degree', 'PhD', 'Professional certification', 'Other'], 'Master\'s degree')}</select></div>
        <div><label for="m-country">Country you live in</label><input id="m-country" type="text" placeholder="e.g. United Kingdom, India"></div>
        <div><label for="m-hours">Hours per week</label><select id="m-hours">${opts(['Under 5', '5 to 10', '10 to 20', 'Over 20'], '5 to 10')}</select></div>
        <div class="full"><label for="c-contact">WhatsApp or email</label><input id="c-contact" name="contact" type="text" autocomplete="email" placeholder="How should we reach you?"></div>
        <div class="full"><label for="m-msg">Your experience</label><textarea id="m-msg" placeholder="Your degrees, teaching or tutoring experience, research or industry work, and a LinkedIn link if you have one"></textarea></div>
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
    page('become-a-mentor.html', R, 'Online Tutoring Jobs: Become an Online Tutor and Mentor | EducationMent', 'Online tutoring jobs for subject experts, researchers and software trainers. Tutor university students part time from home, one to one, in maths, statistics, nursing, coding, Power BI, AutoCAD and more.', { path: '/become-a-mentor', priority: 0.7,
      ld: [crumbLD([['Home', '/'], ['Become a mentor', '/become-a-mentor']]), faqLD(MFAQ)] }, 'mentor', 'contact.html#quote', body);
  }
};
