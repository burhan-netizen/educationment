// EducationMent site generator.
// Run: node build/build.js   (from the website folder)
// One time: moves the homepage's inline CSS/JS into assets/site.css and assets/site.js.
// Every run: rebuilds the shared header/footer on the homepage and writes every inner page.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
/* ======================= contact details ======================= */
const WA_NUM = '918849724179';
const WEB3_KEY = 'f97c0d3a-3ec3-4cf6-b778-f1fac45570f7'; // same public form key as assets/site.js
const WA_DISPLAY = '+91 88497 24179';
const EMAIL = 'educationment.in@gmail.com';
const WA_TEXT = "Hi EducationMent, I'd like to book a free consultation.";
const WA_URL = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(WA_TEXT)}`;
// swap every placeholder link and label for the real contact details
function finalize(html) {
  // (?:(?!<\/svg>)[\s\S])* can't run past the end of one icon, so each pattern matches a single link only
  html = html.replace(/<a href="#">(<svg(?:(?!<\/svg>)[\s\S])*<\/svg>)Email: add address<\/a>/g, `<a href="mailto:${EMAIL}">$1${EMAIL}</a>`);
  html = html.replace(/<a href="#">(<svg(?:(?!<\/svg>)[\s\S])*<\/svg>)WhatsApp: add number<\/a>/g, `<a href="${WA_URL}" target="_blank" rel="noopener">$1${WA_DISPLAY}</a>`);
  html = html.replace(/<a href="#">(<span class="ci">(?:(?!<\/span>)[\s\S])*?<path d="m22 6-10 7L2 6"\/><\/svg><\/span>)<span><b>Email<\/b><small>Add your email address here<\/small><\/span><\/a>/, `<a href="mailto:${EMAIL}">$1<span><b>Email</b><small>${EMAIL}</small></span></a>`);
  html = html.replace('<small>Add your number here · fastest reply</small>', `<small>${WA_DISPLAY} · fastest reply</small>`);
  html = html.split('[email address]').join(EMAIL).split('[number]').join(WA_DISPLAY);
  html = html.split('href="#"').join(`href="${WA_URL}" target="_blank" rel="noopener"`);
  return html;
}
// Client wording rule (Dec 2026): visible copy says "help" instead of mentoring, coaching, training and tutoring.
// "Live tutoring" stays, URLs and slugs are untouched, and K('word') keeps a word where the client asked for it.
// The recruitment page and the legal pages keep their exact wording.
const KEEP_OPEN = '\u0001', KEEP_CLOSE = '\u0002';
const K = w => KEEP_OPEN + w + KEEP_CLOSE;
const DEWORD_SKIP = new Set(['become-a-mentor.html', 'terms.html', 'privacy.html', 'refund-policy.html', 'academic-integrity.html']);
function dewords(html, rel = '') {
  if (DEWORD_SKIP.has(rel)) return html.split(KEEP_OPEN).join('').split(KEEP_CLOSE).join('');
  const kase = (from, to) => from === from.toUpperCase() ? to.toUpperCase() : from[0] === from[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
  const fix = t => {
    t = t.replace(/\b(live|Live|LIVE) (tutoring|Tutoring)\b/g, (m, a, b) => a + ' ' + K(b));
    t = t.replace(/Research (&amp;|&) Writing Coaching/g, 'Research $1 Writing');
    t = t.replace(/(?<![\w\-\/.#=\u0001])(mentoring|coaching|training|tutoring)(?![\w\-\u0002])/gi, m => kase(m, 'help'));
    // tidy the phrases the swap leaves behind
    t = t.replace(/\b(help)((?:,| and| or| &amp;| &|,? and)\s+help\b)+/gi, '$1');
    t = t.replace(/\bhelp help\b/gi, m => m.split(' ')[0]);
    t = t.replace(/\b(a|your|our|the) help plan\b/gi, '$1 plan').replace(/\bhelp plan\b/gi, 'plan');
    t = t.replace(/\bhelp programmes\b/gi, m => kase(m, 'programmes')).replace(/\bhelp (session|sessions)\b/gi, (m, x) => kase(m, x));
    t = t.replace(/(^|[.!?]\s+)Help (and|&amp;|&) (\w+) help\b/g, '$1Academic $2 $3 help');
    t = t.replace(/\b([\w']+) (help|Help) (and|&amp;|&) ([\w']+) (help|Help)\b/g, (m, a, h1, j, b, h2) => /^(of|for|with|in|get|need|and|to|can|you|we|I)$/i.test(a) ? m : `${a} ${j} ${b} ${h2}`);
    t = t.replace(/\byears of help\b/gi, m => kase(m, 'years of guiding students'));
    t = t.replace(/\bhelp service\b/g, 'support service').replace(/\bthrough help\b/g, 'through guidance').replace(/\bhelp roles\b/g, 'mentor roles');
    return t;
  };
  const attrs = /(\s(?:content|alt|title|aria-label|placeholder|data-svc|data-default)=")([^"]*)(")/g;
  html = html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => tag ? tag.replace(attrs, (a, b, v, c) => b + fix(v) + c) : fix(text));
  return html.split(KEEP_OPEN).join('').split(KEEP_CLOSE).join('');
}
const W = (rel, s) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, rel.endsWith('.html') ? dewords(finalize(s), rel.replace(/\\/g, '/')) : rel.endsWith('.txt') ? dewords(s, rel) : s); };

/* ======================= icons ======================= */
const I = {
  cap: '<path d="M22 9 12 4 2 9l10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>',
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>',
  search: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/><path d="M14 3v5h5v3"/><circle cx="16.5" cy="16.5" r="3"/><path d="m21 21-2.3-2.3"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/><path d="M15 8h5v5"/>',
  book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2.5Z"/><path d="M4 19.5A2 2 0 0 0 6 21h13"/><path d="M8 7h7M8 11h5"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  slides: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/><path d="m7 12 3-3 2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  pulse: '<path d="M22 12h-4l-3 8-6-16-3 8H2"/>',
  sigma: '<path d="M5 5h14M5 12h14M9 19h6M12 2v6"/>',
  dollar: '<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  flask: '<path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/><path d="M12 9v6M9 12h6"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0ZM19 7l-3 7a3 3 0 0 0 6 0Z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5H3v8h4c0 4-2 5-4 5ZM14 21c3 0 7-1 7-8V5h-7v8h4c0 4-2 5-4 5Z"/>',
  data: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z"/>',
  users: '<circle cx="9" cy="7" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-5-6.7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
};
const ic = (k, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
const ARR = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 6h10M7 2l4 4-4 4"/></svg>';
const CARET = '<svg class="caret" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m2 4 4 4 4-4"/></svg>';
const WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.4-.3Z"/></svg>';

/* ======================= content ======================= */
const SERVICES = [
  { slug: 'dissertation-mentoring', name: 'Dissertation & Thesis Help', menu: 'Dissertation Help & Guidance', icon: 'cap', opt: 'Dissertation Help & Guidance', img: 'svc-thesis-dissertation-writing',
    short: 'A specialist mentor beside you from proposal to submission.',
    h1: 'Your dissertation, with a <span class="serif">specialist</span> in your corner.',
    lead: 'A mentor with a PhD or Master\'s in your field guides every stage of your dissertation: sharpening your question, shaping your method, reviewing your chapters and preparing you for the viva.',
    incl: [
      ['target', 'Topic & research question', 'Turn a broad interest into a focused, original question your supervisor will approve.'],
      ['book', 'Literature mapping', 'Learn to search, evaluate and synthesise sources, and build a review with a clear argument.'],
      ['layers', 'Methodology coaching', 'Choose and justify a research design, sampling strategy and ethics approach with confidence.'],
      ['data', 'Analysis training', 'Hands on guidance in SPSS, NVivo, R, Python or Excel, using your own dataset.'],
      ['edit', 'Chapter by chapter feedback', 'Detailed comments on your drafts: structure, argument, clarity and referencing.'],
      ['award', 'Viva & defence prep', 'Mock vivas and question practice so you can defend every choice you made.'],
    ],
    levels: ['Undergraduate', 'Master\'s', 'MBA', 'PhD', 'Professional doctorate'],
    recv: ['A dedicated mentor matched to your subject', 'A milestone plan built around your deadline', 'Written feedback on every draft you share', 'Live sessions whenever you get stuck', 'Direct WhatsApp access to your coordinator'],
    faqs: [
      ['Can I get help with just one stage?', 'Yes. Many students come to us for one stage, such as methodology or analysis, and others work with the same mentor from proposal to viva.'],
      ['Can you help me analyse data I have already collected?', 'Yes. Your mentor will walk you through the right tests in your software, help you read the output and show you how to report it properly.'],
      ['Will my mentor work in my supervisor\'s style?', 'Share your handbook, rubric and supervisor feedback. Your mentor will make sure their guidance fits exactly what your department expects.'],
    ] },
  { slug: 'research-writing-coaching', name: 'Research & Writing', menu: 'Research & Writing', icon: 'pen', opt: 'Research & Writing', img: 'svc-research-papers',
    short: 'Learn to write papers, essays and reports that score.',
    h1: 'Write with the <span class="serif">confidence</span> of an expert.',
    lead: 'Essays, research papers, reports, case studies and reflections. A subject specialist shows you how to plan, argue, evidence and reference them, then gives detailed feedback on your drafts.',
    incl: [
      ['list', 'Planning & structure', 'Break any brief into a clear plan, with a structure that carries your argument.'],
      ['search', 'Finding sources', 'Search databases properly and tell credible evidence from weak sources.'],
      ['target', 'Argument & analysis', 'Move from description to critical analysis, the step that separates good grades from great ones.'],
      ['layers', 'Frameworks', 'Apply SWOT, PESTLE, Porter, Gibbs and other models the way your markers expect.'],
      ['quote', 'Referencing', 'APA, Harvard, MLA, Chicago, IEEE, OSCOLA and Vancouver, explained and checked.'],
      ['edit', 'Draft feedback', 'Line by line comments on your own draft, with clear priorities for improving it.'],
    ],
    levels: ['Foundation', 'Undergraduate', 'Master\'s', 'MBA', 'PhD coursework'],
    recv: ['A specialist in your subject and level', 'Written feedback on your own drafts', 'Rubric matched guidance on what markers want', 'Referencing checks in your required style', 'Follow up sessions whenever you need them'],
    faqs: [
      ['What kinds of writing do you cover?', 'Essays, research papers, reports, case studies, reflective pieces, literature reviews, annotated bibliographies and business plans, across every subject we support.'],
      ['Can I share my rubric and past feedback?', 'Please do. Your coach uses them to focus on exactly what your markers are looking for, and on the points they have raised before.'],
      ['Do you help with English if it is not my first language?', 'Yes. Many of our students are international. We help with academic tone, clarity and grammar while keeping your ideas and your voice.'],
    ] },
  { slug: 'research-proposal-guidance', name: 'Research Proposal Guidance', menu: 'Proposal Guidance', icon: 'search', opt: 'Proposal Guidance', img: 'svc-research-proposals',
    short: 'Shape a proposal with clear aims and a sound method.',
    h1: 'Research proposals that earn a <span class="serif">yes.</span>',
    lead: 'A focused question, a defensible method and a realistic plan. Your mentor helps you shape each part and reviews your proposal until it is ready for your supervisor or admissions panel.',
    incl: [
      ['bulb', 'Finding the gap', 'Brainstorm topics and identify a genuine gap in the literature.'],
      ['target', 'Aims & questions', 'Write aims and questions that are focused, original and answerable.'],
      ['book', 'Preliminary review', 'Position your study within the key literature, concisely.'],
      ['layers', 'Method & ethics', 'Select methods, sampling and ethical safeguards, and justify every choice.'],
      ['clock', 'Timeline & resources', 'Build a realistic plan with milestones and a Gantt chart.'],
      ['edit', 'Proposal review', 'Detailed feedback on your draft before it goes to your supervisor.'],
    ],
    levels: ['Master\'s', 'PhD applications', 'Undergraduate', 'Funding applications', 'Ethics submissions'],
    recv: ['A mentor experienced in your field', 'Guided brainstorming for your topic', 'Feedback rounds on your draft', 'Advice tailored to your programme', 'A clear plan for the research ahead'],
    faqs: [
      ['Can you help me choose a topic?', 'Yes. Your mentor will explore your interests with you and help you narrow them to a focused topic with a clear research gap.'],
      ['Do you support PhD applications?', 'Yes. We regularly coach applicants on PhD proposals and help them tailor the proposal to the programme and supervisor they are approaching.'],
      ['Can the same mentor continue with my dissertation?', 'Absolutely. Many students keep the same mentor through the full project, which keeps the guidance consistent.'],
    ] },
  { slug: 'data-analysis-training', name: 'Data Analysis & Statistics Help', menu: 'Data Analysis Help', icon: 'chart', opt: 'Data Analysis Help', img: 'subj-mathematics', tools: 'data',
    short: 'SPSS, R, Python, Power BI, Tableau and more, made clear.',
    h1: 'Make sense of your <span class="serif">data,</span> in any software.',
    lead: 'From cleaning a dataset to reporting the results, an analyst trains you in SPSS, R, Python, Excel, Power BI, Tableau, EViews, Jamovi and more, using your own data and research questions.',
    incl: [
      ['data', 'Data preparation', 'Clean, code and structure your dataset so it is ready for analysis.'],
      ['sigma', 'Choosing the right test', 'Understand which statistical test fits your question and why.'],
      ['monitor', 'Software walkthroughs', 'Step by step, screen shared sessions in the tool your course uses.'],
      ['chart', 'Reading the output', 'Interpret coefficients, p-values and effect sizes in plain words.'],
      ['layers', 'Dashboards & visuals', 'Build clear charts and dashboards in Power BI, Tableau or Excel.'],
      ['doc', 'Reporting results', 'Write up findings in APA style with tables your examiners expect.'],
    ],
    levels: ['Undergraduate', 'Master\'s', 'MBA', 'PhD', 'Working professionals'],
    recv: ['An analyst fluent in your software', 'Practice on your own dataset', 'Annotated notes from every session', 'Help with interpreting results', 'Recorded walkthroughs on request'],
    faqs: [
      ['Which software do you teach?', 'SPSS, R and RStudio, Python with Jupyter or Google Colab, Excel, Power BI, Tableau, Jamovi, EViews and Orange, among others.'],
      ['Can you help with qualitative data too?', 'Yes. We coach thematic analysis and coding in NVivo and similar tools, as well as mixed methods designs.'],
      ['I have never used statistics software. Is that a problem?', 'Not at all. Sessions start from where you are, and many of our students begin with no experience at all.'],
    ] },
  { slug: 'programming-tutoring', name: 'Programming & Software Help', menu: 'Programming Help', icon: 'code', opt: 'Programming Help', img: 'subj-computer-science', tools: 'code',
    short: 'Web, software, mobile, databases, networking and machine learning.',
    h1: 'Code with <span class="serif">clarity,</span> not confusion.',
    lead: 'Live tutoring and code reviews across web development, software engineering, mobile apps, databases, networking and machine learning. Your tutor explains the concepts, debugs with you and helps you build it right.',
    incl: [
      ['code', 'Concepts explained', 'Core programming ideas made clear, from loops and classes to APIs and async code.'],
      ['monitor', 'Pair programming', 'Work through your problem together, live, with screen sharing.'],
      ['search', 'Debugging sessions', 'Find out why it breaks and learn a method for fixing it yourself next time.'],
      ['check', 'Code reviews', 'Feedback on structure, readability, security and best practice.'],
      ['data', 'Databases', 'SQL, MySQL, SQL Server, Oracle APEX, MongoDB and Neo4j, from design to queries.'],
      ['shield', 'Networking & security', 'Cisco labs, Linux administration and ethical penetration testing practice.'],
    ],
    levels: ['Beginners', 'Undergraduate', 'Master\'s', 'Bootcamps', 'Career switchers'],
    recv: ['A tutor fluent in your language and stack', 'Live, screen shared sessions', 'Written code review notes', 'Practice tasks to lock in each skill', 'Support between sessions on WhatsApp'],
    faqs: [
      ['Which languages and technologies do you cover?', 'Python, Java, C#, JavaScript, PHP, Node.js and Express, React, HTML, CSS, Bootstrap and jQuery, Android Studio, SQL and NoSQL databases, Cisco networking and Linux. See the full list on our tools page.'],
      ['Can you help me understand code I have been given?', 'Yes. Your tutor can walk you through starter code, a framework or a codebase line by line until it makes sense.'],
      ['Do you teach machine learning?', 'Yes. We teach machine learning in Python and R, from the fundamentals through to building, evaluating and explaining models.'],
    ] },
  { slug: 'engineering-software-training', name: 'Engineering Software Help', menu: 'Engineering Software', icon: 'gear', opt: 'Engineering Software Help', img: 'subj-engineering', tools: 'mech',
    short: 'SolidWorks, CATIA, AutoCAD, ANSYS, MATLAB and Simulink.',
    h1: 'Master the software <span class="serif">engineers</span> actually use.',
    lead: 'Practical training in SolidWorks, CATIA, AutoCAD, ANSYS, MATLAB and Simulink from engineers who use them every day. Model, simulate and analyse with confidence.',
    incl: [
      ['layers', '3D modelling', 'Parts, assemblies and drawings in SolidWorks and CATIA, the right way.'],
      ['edit', '2D drafting', 'AutoCAD drawings that follow proper standards, layers and dimensioning.'],
      ['pulse', 'Simulation & FEA', 'Set up, mesh, run and interpret ANSYS simulations with confidence.'],
      ['sigma', 'MATLAB programming', 'Scripts, functions and numerical methods for engineering problems.'],
      ['gear', 'Simulink models', 'Build and tune control system and dynamic models in Simulink.'],
      ['doc', 'Technical reporting', 'Present your results in a clear, professional engineering report.'],
    ],
    levels: ['Diploma', 'Undergraduate', 'Master\'s', 'Final year projects', 'Working engineers'],
    recv: ['An engineer fluent in your software', 'Live, screen shared sessions', 'Exercise files to practise with', 'Feedback on your own models', 'Guidance on certification prep'],
    faqs: [
      ['Which versions of the software do you support?', 'We work with recent versions of each package, including student editions. Tell us which version you have when you get in touch.'],
      ['Can you help me prepare for a certification?', 'Yes. We can build a study and practice plan for certifications such as CSWA and CSWP.'],
      ['Do you cover simulation theory as well as the software?', 'Yes. Your trainer explains the engineering behind the results, so you can judge whether a simulation makes sense.'],
    ] },
  { slug: 'live-sessions', name: '1:1 Live Tutoring', menu: 'Live Tutoring', icon: 'video', opt: 'Live Tutoring', live: true, img: 'svc-live-sessions',
    short: 'Video sessions with an expert in your exact subject.',
    h1: 'Learn live with a <span class="serif">subject expert.</span>',
    lead: 'Book a 1:1 video session with a tutor in your subject. Work through difficult topics, practise problems, get feedback on your draft or prepare for an exam.',
    incl: [
      ['bulb', 'Concept clarity', 'Difficult topics explained step by step until they finally click.'],
      ['edit', 'Draft feedback', 'Talk through your own draft and leave with a clear plan to improve it.'],
      ['award', 'Exam preparation', 'Revision plans, practice questions and exam technique.'],
      ['monitor', 'Software walkthroughs', 'SPSS, R, Python, MATLAB, AutoCAD and more, on screen.'],
      ['sigma', 'Problem solving', 'Work through problem sets together, so you can solve the next one alone.'],
      ['clock', 'Study planning', 'A practical plan to manage deadlines across all your modules.'],
    ],
    levels: ['Undergraduate', 'Master\'s', 'PhD', 'Exam revision', 'Viva preparation'],
    recv: ['Sessions at a time that suits your time zone', 'Screen sharing for documents, data and code', 'Single sessions or a weekly plan', 'A tutor matched to your exact subject', 'Easy booking through WhatsApp'],
    faqs: [
      ['How long is a session?', 'You choose. Most students start with a single hour and book more if they find it useful.'],
      ['Which platform do you use?', 'Zoom or Google Meet, so there is nothing new to install.'],
      ['Can I keep the same tutor?', 'Yes. Many students book regular sessions with the same tutor for a whole module or project.'],
    ] },
  { slug: 'presentation-viva-coaching', name: 'Presentation & Viva Help', menu: 'Presentation & Viva', icon: 'slides', opt: 'Presentation & Viva Help', img: 'svc-presentations-posters',
    short: 'Design better slides and present with confidence.',
    h1: 'Present and defend your work <span class="serif">with confidence.</span>',
    lead: 'Learn to turn your research into clear slides and posters, then rehearse with an expert until your delivery, timing and answers are sharp.',
    incl: [
      ['slides', 'Slide design principles', 'Simple rules for slides that are clean, readable and memorable.'],
      ['layers', 'Academic posters', 'Layout and hierarchy for conference and research posters.'],
      ['chart', 'Visualising data', 'Turn tables and results into charts your audience understands at a glance.'],
      ['chat', 'Storytelling', 'Structure a talk with a clear opening, flow and close.'],
      ['video', 'Rehearsal sessions', 'Present live and get coaching on pace, voice and body language.'],
      ['award', 'Mock vivas & Q&A', 'Practise the tough questions until your answers come naturally.'],
    ],
    levels: ['Seminars', 'Conferences', 'Viva and defence', 'Group projects', 'Pitch competitions'],
    recv: ['Feedback on your own slides or poster', 'Live rehearsal with an expert', 'A bank of likely examiner questions', 'Timing and delivery coaching', 'Confidence on the day'],
    faqs: [
      ['Can you review slides I have already made?', 'Yes. Share your deck and your coach will give detailed feedback on design, flow and content.'],
      ['Do you run mock vivas?', 'Yes. Your coach reads your work in advance and runs a realistic mock viva with follow up feedback.'],
      ['Can you help group presentations?', 'Yes. We can coach the whole group together, including timing and handovers.'],
    ] },
  { slug: 'career-readiness', name: 'CV & Interview Help', menu: 'CV & Interview Help', icon: 'user', opt: 'CV & Interview Help', img: 'svc-business-plans',
    short: 'ATS ready CVs, LinkedIn and interview practice.',
    h1: 'From graduation to your <span class="serif">first offer.</span>',
    lead: 'ATS friendly CV reviews, LinkedIn profile guidance and realistic interview practice, so you can turn your degree into the job you want.',
    incl: [
      ['doc', 'CV review', 'Line by line feedback to make your CV clear, targeted and ATS friendly.'],
      ['users', 'LinkedIn profile', 'A profile that recruiters find and want to contact.'],
      ['pen', 'Cover letters', 'Learn a simple structure for letters tailored to each role.'],
      ['chat', 'Mock interviews', 'Competency, technical and case interviews, with honest feedback.'],
      ['target', 'Job search strategy', 'Where to look, how to apply and how to follow up.'],
      ['globe', 'International students', 'Guidance on graduate routes and job markets abroad.'],
    ],
    levels: ['Final year students', 'Graduates', 'Master\'s', 'PhD', 'Career switchers'],
    recv: ['A coach with hiring experience', 'Detailed CV and LinkedIn feedback', 'Recorded mock interview notes', 'A tailored job search plan', 'Follow up support as you apply'],
    faqs: [
      ['What is an ATS friendly CV?', 'Many employers use applicant tracking systems to filter CVs. We show you how to format and word your CV so it gets through to a human.'],
      ['Do you run technical interview practice?', 'Yes. We run technical practice in programming, data, engineering and finance, alongside competency interviews.'],
      ['Can you help international students job hunting abroad?', 'Yes. We coach students on the job markets and graduate routes in the UK, Australia, Canada, Europe and the UAE.'],
    ] },
  { slug: 'dba-research-help', name: 'DBA Research & Thesis Help', menu: 'DBA Help', icon: 'case', opt: 'DBA Help', img: 'svc-research-proposals', tools: 'data',
    short: 'Doctor of Business Administration support, in every subject, for every year.',
    h1: 'Your DBA, with a <span class="serif">doctoral specialist</span> beside you.',
    lead: 'The Doctor of Business Administration is now a popular next step after a Master\'s in the UK. A mentor with a doctorate in your field supports you through every year of the programme, from the research proposal to the final viva, in any subject.',
    incl: [
      ['target', 'Research proposal', 'Shape a practice based research question with clear aims and a defensible design.'],
      ['book', 'Literature review', 'Search, evaluate and synthesise the literature behind your business problem.'],
      ['layers', 'Methodology', 'Choose and justify qualitative, quantitative or mixed methods for applied research.'],
      ['data', 'Data analysis', 'SPSS, NVivo, SmartPLS, R or Python, taught on your own data.'],
      ['edit', 'Chapter feedback', 'Detailed comments on each chapter you write: structure, argument and referencing.'],
      ['award', 'Viva preparation', 'Mock vivas and question practice so you can defend every decision.'],
    ],
    levels: ['DBA year 1', 'DBA year 2', 'DBA year 3', 'DBA year 4', 'Professional doctorates'],
    recv: ['A mentor with a doctorate in your field', 'A plan that covers every year of your DBA', 'Written feedback on every draft you share', 'Live sessions whenever you get stuck', 'Direct WhatsApp access to your coordinator'],
    faqs: [
      ['Which DBA subjects do you support?', 'All of them. Strategy, finance, marketing, HRM, operations, healthcare management, IT and any other business area, matched to a mentor with a doctorate in that field.'],
      ['Can you support me for the whole programme?', 'Yes. Most DBA candidates work with us across the full three to four years, from the proposal and literature review to the thesis chapters and the viva.'],
      ['I finished my Master\'s in the UK. Is a DBA right for me?', 'If you want a doctorate built around a real business problem while you work, it often is. Your mentor can talk you through the structure and workload in a free consultation.'],
    ] },
  { slug: 'final-year-project-mentoring', name: 'Final Year Project Help', menu: 'Final Year Projects', icon: 'layers', opt: 'Final Year Project Help', india: true, img: 'subj-it', tools: 'code',
    short: 'For B.Tech, BE, BCA, MCA, M.Tech, MBA and M.Sc students.',
    h1: 'Final year projects you can <span class="serif">explain line by line.</span>',
    lead: 'Mentoring for students at Indian universities. From choosing a problem statement to your final review and viva, an industry mentor guides you through planning, building, testing and documenting your project, so you understand every part of it.',
    incl: [
      ['bulb', 'Topic & problem statement', 'Choose a project that is current, achievable and impressive to your panel.'],
      ['layers', 'Planning & architecture', 'Requirements, system design, UML and a realistic project timeline.'],
      ['code', 'Build guidance', 'Hands on help in your stack, with code reviews and debugging sessions.'],
      ['check', 'Testing & refinement', 'Learn to test, measure and improve what you have built.'],
      ['doc', 'Report & documentation', 'Your university\'s report format explained, with feedback on your drafts.'],
      ['award', 'Review & viva prep', 'Mock reviews and likely questions, so you can explain every line with confidence.'],
    ],
    levels: ['B.Tech / BE', 'BCA', 'MCA', 'M.Tech', 'MBA', 'B.Sc / M.Sc'],
    recv: ['An industry mentor in your domain', 'A week by week project roadmap', 'Code and design reviews', 'Feedback on your project report', 'Mock review and viva sessions'],
    faqs: [
      ['Which domains do you mentor?', 'Web and app development, machine learning and AI, data science, IoT, cybersecurity, cloud, mechanical design and simulation, and management projects, among others.'],
      ['Do you follow my university\'s format?', 'Yes. Share your university\'s guidelines and your mentor will make sure your report structure, formatting and documentation meet them.'],
      ['How do you prepare me for the viva?', 'Your mentor runs mock reviews, asks the questions examiners typically ask and makes sure you can explain your design and code clearly.'],
    ] },
  { slug: 'phd-publication-guidance', name: 'PhD & Publication Guidance', menu: 'PhD & Publication Guidance', icon: 'award', opt: 'PhD & Publication Guidance', india: true, img: 'svc-annotated-bibliography', tools: 'data',
    short: 'Research design, manuscript feedback and Scopus journal selection.',
    h1: 'From research idea to <span class="serif">published paper.</span>',
    lead: 'Guidance for PhD scholars at Indian universities. Senior researchers help you design rigorous studies, strengthen your manuscripts, choose the right Scopus indexed or UGC-CARE journal and handle peer review with confidence.',
    incl: [
      ['target', 'Research design', 'Sharpen your questions, hypotheses and methodology with an experienced researcher.'],
      ['book', 'Literature mapping', 'Systematic search strategies and tools such as Mendeley and Zotero.'],
      ['chart', 'Statistical analysis training', 'SPSS, R, AMOS, SmartPLS and Python, taught on your own data.'],
      ['edit', 'Manuscript feedback', 'Detailed comments on your draft: structure, argument, clarity and academic English.'],
      ['search', 'Journal selection', 'Choose suitable Scopus indexed or UGC-CARE journals and avoid predatory publishers.'],
      ['chat', 'Peer review support', 'Understand reviewer comments and plan a clear, professional response.'],
    ],
    levels: ['PhD scholars', 'Coursework', 'Synopsis stage', 'Presubmission', 'Early career researchers'],
    recv: ['A senior researcher in your discipline', 'A publication roadmap for your PhD', 'Written feedback on your manuscripts', 'A journal shortlist matched to your work', 'Support through every review round'],
    faqs: [
      ['Can you guarantee publication?', 'No honest service can, because acceptance is decided by independent editors and reviewers. What we can promise is expert guidance that gives your work the strongest possible chance.'],
      ['How do you help me choose a journal?', 'We match your paper\'s scope, method and quality to suitable Scopus indexed and UGC-CARE journals, check their indexing status and help you avoid predatory publishers.'],
      ['Do you support synopsis and thesis stages too?', 'Yes. We support PhD scholars from coursework and synopsis through to thesis submission and the final viva.'],
    ] },
];
const MAIN_SVC = SERVICES.filter(s => !s.india);
const INDIA_SVC = SERVICES.filter(s => s.india);

/* tools and technologies, with their logos in assets/img/tools */
const TOOLS = [
  { key: 'data', name: 'Data Analysis & Statistics', icon: 'chart', blurb: 'Clean, analyse and visualise data in the tools your course uses.', items: [['jupyter', 'Jupyter Notebook'], ['googlecolab', 'Google Colab'], ['rstudio', 'RStudio'], ['tableau', 'Tableau'], ['powerbi', 'Power BI'], ['spss', 'IBM SPSS'], ['excel', 'Microsoft Excel'], ['jamovi', 'Jamovi'], ['eviews', 'EViews'], ['stata', 'Stata'], ['nvivo', 'NVivo'], ['smartpls', 'SmartPLS'], ['orangedm', 'Orange']] },
  { key: 'ml', name: 'Machine Learning', icon: 'bulb', blurb: 'Build, evaluate and explain models, from fundamentals upwards.', items: [['python', 'Python'], ['r', 'R'], ['jupyter', 'Jupyter'], ['googlecolab', 'Google Colab']] },
  { key: 'web', name: 'Web Development', icon: 'code', blurb: 'Front end, back end and everything in between.', items: [['html5', 'HTML5'], ['css3', 'CSS3'], ['bootstrap', 'Bootstrap'], ['javascript', 'JavaScript'], ['jquery', 'jQuery'], ['react', 'React'], ['php', 'PHP'], ['nodejs', 'Node.js'], ['express', 'Express.js'], ['python', 'Python'], ['java', 'Java']] },
  { key: 'software', name: 'Software Development', icon: 'monitor', blurb: 'Object oriented programming, logic and clean code.', items: [['java', 'Java'], ['csharp', 'C# (console apps)'], ['python', 'Python']] },
  { key: 'mobile', name: 'Mobile App Development', icon: 'layers', blurb: 'Design and build Android apps from first screen to release.', items: [['androidstudio', 'Android Studio'], ['java', 'Java']] },
  { key: 'network', name: 'Networking & Security', icon: 'shield', blurb: 'Network labs, Linux administration and ethical security testing.', items: [['cisco', 'Cisco'], ['kalilinux', 'Kali Linux'], ['ubuntu', 'Ubuntu'], ['pentest', 'Penetration testing']] },
  { key: 'db', name: 'Databases', icon: 'data', blurb: 'Design schemas, write queries and manage relational and NoSQL data.', items: [['mysql', 'MySQL Workbench'], ['xampp', 'XAMPP'], ['phpmyadmin', 'phpMyAdmin'], ['sqlserver', 'SQL Server Studio'], ['oracle', 'Oracle APEX'], ['mongodb', 'MongoDB'], ['neo4j', 'Neo4j']] },
  { key: 'cms', name: 'CMS & E-commerce', icon: 'globe', blurb: 'Launch and manage stores and sites without heavy code.', items: [['shopify', 'Shopify'], ['wix', 'Wix']] },
  { key: 'mech', name: 'Mechanical & Engineering', icon: 'gear', blurb: 'Model, draft and simulate with industry standard software.', items: [['solidworks', 'SolidWorks'], ['catia', 'CATIA'], ['autocad', 'AutoCAD'], ['ansys', 'ANSYS'], ['matlab', 'MATLAB'], ['simulink', 'Simulink']] },
];
// which tool groups to show on a service page
const TOOL_SETS = { data: ['data', 'ml'], code: ['web', 'software', 'mobile', 'db', 'network', 'ml'], mech: ['mech'] };
const LOGO_EXT = { jamovi: 'png', orangedm: 'png', simulink: 'png' };
// tiles with no image file: a lettered badge (EViews) or a line icon (penetration testing)
const LOGO_BADGE = { eviews: ['EV', '#245F88'], stata: ['St', '#1A5F91'], nvivo: ['Nv', '#0B6E70'], smartpls: ['PLS', '#3B4A9C'] };
const LOGO_ICON = { pentest: 'shield' };
function logo(R, k, label) {
  if (LOGO_BADGE[k]) return `<span class="tl-badge" style="background:${LOGO_BADGE[k][1]}" aria-hidden="true">${LOGO_BADGE[k][0]}</span>`;
  if (LOGO_ICON[k]) return `<span class="tl-icon" aria-hidden="true">${ic(LOGO_ICON[k], 2)}</span>`;
  return `<img src="${R}assets/img/tools/${k}.${LOGO_EXT[k] || 'svg'}" alt="${label} logo" loading="lazy" decoding="async" width="44" height="44">`;
}
const toolTile = (R, [k, label]) => `<div class="tl">${logo(R, k, label)}<span>${esc(label)}</span></div>`;
// every distinct tool once, in catalogue order
const ALL_TOOLS = [...new Map(TOOLS.flatMap(g => g.items).map(t => [t[0], t])).values()];
// two-row scrolling logo strip used on the homepage and inner pages
function toolMarquee(R) {
  const half = Math.ceil(ALL_TOOLS.length / 2);
  const row = (set, cls) => { const tiles = set.map(t => `<div class="tm-item">${logo(R, t[0], t[1])}<span>${esc(t[1])}</span></div>`).join(''); return `<div class="tm-row ${cls}"><div class="tm-track">${tiles}<div class="tm-dup" aria-hidden="true">${tiles}</div></div></div>`; };
  return `<div class="tool-marquee" aria-label="Tools and technologies we teach">${row(ALL_TOOLS.slice(0, half), '')}${row(ALL_TOOLS.slice(half), 'r2')}</div>`;
}

const SUBJECTS = [
  { slug: 'international-business-management', name: 'International Business Management', short: 'Global strategy, market entry and more', icon: 'globe', opt: 'International Business Management',
    lead: 'Work with specialists who combine academic theory with real world business insight, from global strategy to cross cultural management.',
    topics: ['Global strategy', 'Market entry', 'Cross cultural management', 'International marketing', 'Supply chain management', 'Human resource management', 'Organisational behaviour', 'Leadership', 'Corporate social responsibility', 'International trade'],
    styles: ['Harvard', 'APA'] },
  { slug: 'computer-science', name: 'Computer Science', short: 'Algorithms, programming and machine learning', icon: 'code', opt: 'Computer Science',
    lead: 'From algorithms to machine learning, our computer scientists support theory, code and reports with equal confidence.',
    topics: ['Algorithms & data structures', 'Programming in Python, Java and C++', 'Machine learning', 'Artificial intelligence', 'Databases & SQL', 'Software engineering', 'Operating systems', 'Computer networks', 'Web development', 'Theory of computation'],
    styles: ['IEEE', 'ACM', 'APA'] },
  { slug: 'medical', name: 'Medical', short: 'Clinical cases, pharmacology and public health', icon: 'pulse', opt: 'Medical',
    lead: 'Medical specialists who understand clinical evidence, academic rigour and the standards your faculty expects.',
    topics: ['Clinical case reports', 'Anatomy & physiology', 'Pharmacology', 'Pathology', 'Public health', 'Epidemiology', 'Medical ethics', 'Evidence based medicine', 'Systematic reviews', 'Health policy'],
    styles: ['Vancouver', 'AMA', 'APA'] },
  { slug: 'mathematics', name: 'Mathematics', short: 'Statistics, calculus and modelling', icon: 'sigma', opt: 'Mathematics',
    lead: 'Mathematicians and statisticians who show every step clearly, from pure theory to applied modelling and data analysis.',
    topics: ['Calculus', 'Linear algebra', 'Statistics & probability', 'Differential equations', 'Discrete mathematics', 'Numerical methods', 'Real analysis', 'Operations research', 'Financial mathematics', 'Mathematical modelling'],
    styles: ['APA', 'Harvard'] },
  { slug: 'finance', name: 'Finance', short: 'Analysis, valuation and financial modelling', icon: 'dollar', opt: 'Finance',
    lead: 'Finance specialists with academic and industry experience in analysis, valuation, modelling and risk.',
    topics: ['Financial analysis', 'Corporate finance', 'Investment analysis', 'Valuation', 'Financial modelling', 'Risk management', 'Accounting', 'Econometrics', 'Behavioural finance', 'Portfolio management'],
    styles: ['Harvard', 'APA'] },
  { slug: 'sciences', name: 'Sciences', short: 'Biology, chemistry, physics and more', icon: 'flask', opt: 'Sciences',
    lead: 'Scientists who teach you to design experiments, interpret results and write them up to a publishable standard.',
    topics: ['Biology', 'Chemistry', 'Physics', 'Biochemistry', 'Microbiology', 'Genetics', 'Environmental science', 'Earth science', 'Lab reports', 'Research methods'],
    styles: ['APA', 'ACS', 'Harvard'] },
  { slug: 'nursing', name: 'Nursing', short: 'Care plans, reflection and evidence', icon: 'heart', opt: 'Nursing',
    lead: 'Registered nurses and nurse educators who understand clinical practice, reflection and the evidence behind patient care.',
    topics: ['Care plans', 'Reflective practice', 'Evidence based practice', 'Patient safety', 'Adult nursing', 'Mental health nursing', 'Paediatric nursing', 'Leadership in nursing', 'Clinical skills', 'Health promotion'],
    styles: ['APA', 'Harvard'] },
  { slug: 'law', name: 'Law', short: 'Case analysis and legal research', icon: 'scale', opt: 'Law',
    lead: 'Law graduates and legal researchers who know how to build an argument, apply the authorities and reference them correctly.',
    topics: ['Contract law', 'Criminal law', 'Tort law', 'Constitutional law', 'Commercial law', 'International law', 'Human rights', 'Legal research', 'Case analysis', 'Law dissertations'],
    styles: ['OSCOLA', 'AGLC', 'Bluebook'] },
  { slug: 'engineering', name: 'Engineering', short: 'Mechanical, civil and electrical', icon: 'gear', opt: 'Engineering',
    lead: 'Chartered and academic engineers who coach calculations, CAD, simulation and technical writing with precision.',
    topics: ['Mechanical engineering', 'Civil engineering', 'Electrical & electronic', 'Chemical engineering', 'Structural analysis', 'Thermodynamics', 'Fluid mechanics', 'Control systems', 'CAD & design', 'Engineering project management'],
    styles: ['IEEE', 'Harvard'] },
  { slug: 'it', name: 'IT', disp: 'Information Technology', short: 'Networking, security and cloud', icon: 'monitor', opt: 'IT',
    lead: 'IT specialists covering networks, security, cloud and information systems, in theory and in practice.',
    topics: ['Networking', 'Cybersecurity', 'Cloud computing', 'Information systems', 'Database management', 'Systems analysis', 'IT project management', 'Data analytics', 'Internet of Things', 'Business intelligence'],
    styles: ['IEEE', 'APA', 'Harvard'] },
];

const GENERAL_FAQ = [
  ['Who are the mentors?', 'Subject specialists, usually with a Master\'s or PhD and real teaching or industry experience. Every mentor is matched to your subject, level and the tools your course uses.'],
  ['How does a mentoring plan work?', 'You share your goals, brief and deadline. We match you with a mentor and agree a plan of live sessions, draft feedback and practice, at a pace that suits you.'],
  ['How much does it cost?', 'It depends on the subject, level and how much support you want. Your first consultation is free, and you get a clear, fixed price before anything starts.'],
  ['Is my information kept confidential?', 'Completely. Your personal details, files and conversations are private and are never shared with anyone.'],
];

/* ======================= templates ======================= */
const SVC_OPTS = [...SERVICES.map(s => s.opt), 'Software & Tools Help', 'Not sure yet'];
const SUB_OPTS = [...SUBJECTS.map(s => s.opt), 'Economics', 'Statistics', 'Physics', 'Chemistry', 'Psychology', 'English', 'Marketing', 'Human Resource Management', 'Education', 'Other'];
const LEVEL_OPTS = ['Diploma or college course', 'Undergraduate', 'Master\'s / MBA', 'PhD', 'DBA', 'B.Tech / BE / BCA', 'MCA / M.Tech', 'Working professional', 'Other'];
// a "Choose" placeholder first, so nothing is sent for a field the visitor skipped
const optsP = (list, sel) => '<option value=""' + (sel ? '' : ' selected') + '>Choose…</option>' + opts(list, sel);
const esc = s => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;');
const opts = (list, sel) => list.map(o => `<option${o === sel ? ' selected' : ''}>${esc(o)}</option>`).join('');

/* ======================= SEO: site address, structured data ======================= */
const SITE = 'https://educationment.com';
const AREAS = ['United Kingdom', 'United States', 'Australia', 'United Arab Emirates', 'New Zealand', 'Canada', 'Europe', 'India'];
const strip = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const attr = s => strip(s).replace(/"/g, '&quot;');
const ORG_LD = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': SITE + '/#org',
  name: 'EducationMent', url: SITE + '/', logo: SITE + '/assets/icons/icon-512.png', image: SITE + '/assets/og/default.jpg',
  description: 'Academic mentoring, tutoring and software training for university students: dissertation mentoring, research and writing coaching, data analysis, programming and engineering software, plus final year project and PhD publication guidance in India.',
  email: EMAIL, telephone: '+' + WA_NUM, legalName: 'EducationMent',
  address: { '@type': 'PostalAddress', addressLocality: 'Surat', addressRegion: 'Gujarat', addressCountry: 'IN' },
  areaServed: AREAS.map(n => ({ '@type': 'Place', name: n })),
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', telephone: '+' + WA_NUM, email: EMAIL, availableLanguage: ['English'],
    hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' } }],
};
const WEBSITE_LD = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'EducationMent', publisher: { '@id': SITE + '/#org' }, inLanguage: 'en' };
const crumbLD = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name: strip(name), item: SITE + p })) });
const faqLD = items => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
const serviceLD = (name, desc, p) => ({ '@context': 'https://schema.org', '@type': 'Service', name: strip(name), serviceType: strip(name), description: strip(desc), url: SITE + p,
  provider: { '@id': SITE + '/#org' }, areaServed: AREAS.map(n => ({ '@type': 'Place', name: n })), audience: { '@type': 'EducationalAudience', educationalRole: 'student' } });
const SITEMAP = []; // [path, priority] collected as pages are built

// first visit of a session only: show the homepage preloader (fails safe after 4 seconds)
const LOADER_FLAG = `<script>(function(){var d=document.documentElement;try{if(!sessionStorage.getItem('em-intro'))d.classList.add('show-loader')}catch(e){d.classList.add('show-loader')}setTimeout(function(){d.classList.remove('show-loader')},4000)})();</script>`;

// keep titles and descriptions within what Google shows in results
function fitTitle(t) {
  if (t.length <= 60) return t;
  t = t.replace(/ \| EducationMent$/, '');
  if (t.length > 65) t = t.replace(/ and /g, ' & ');
  while (t.length > 65) {
    const m = t.match(/^(.*?)(, | & )([^,&]+)( in .+)?$/);
    if (!m || m[1].length < 20) break;
    t = m[1] + (m[4] || '');
  }
  return t;
}
function fitDesc(d) {
  if (d.length <= 160) return d;
  let out = '';
  for (const s of d.split(/(?<=[.!?])\s+/)) { if ((out + ' ' + s).trim().length > 160) break; out = (out + ' ' + s).trim(); }
  if (out.length >= 90) return out;
  return d.slice(0, 157).replace(/[\s,;:]+\S*$/, '') + '…';
}
// width/height on every image so the layout does not jump while loading
const IMG_DIM = { 'educationment-logo-horizontal-reversed.svg': [998, 263], 'educationment-logo-horizontal.svg': [998, 263], 'educationment-icon-reversed.svg': [512, 512], 'educationment-icon.svg': [512, 512] };
for (const f of fs.readdirSync(path.join(ROOT, 'assets/img')).filter(f => f.endsWith('.webp'))) {
  const b = fs.readFileSync(path.join(ROOT, 'assets/img', f)), t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') IMG_DIM[f] = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  else if (t === 'VP8 ') IMG_DIM[f] = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  else { const v = b.readUInt32LE(21); IMG_DIM[f] = [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
}
const sizeImages = html => html.replace(/<img\b(?![^>]*\bwidth=)([^>]*?)src="([^"]+)"([^>]*)>/g, (all, a, src, c) => { const d = IMG_DIM[src.split('/').pop()]; return d ? `<img${a}src="${src}" width="${d[0]}" height="${d[1]}"${c}>` : all; });
function head(R, title, desc, m = {}) {
  title = fitTitle(title); desc = fitDesc(desc);
  const p = m.path || '/', url = SITE + p, ogName = m.og && fs.existsSync(path.join(ROOT, 'assets/og', m.og + '.jpg')) ? m.og : 'default', og = `${SITE}/assets/og/${ogName}.jpg`;
  if (!m.noindex) SITEMAP.push([p, m.priority || 0.7]);
  const ld = [ORG_LD, ...(m.ld || [])];
  const t = attr(title), d = attr(desc);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${d}">
<meta name="robots" content="${m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
${m.noindex ? '' : `<link rel="canonical" href="${url}">\n`}<meta name="theme-color" content="#050F27">
<meta name="author" content="EducationMent">
<meta property="og:type" content="website">
<meta property="og:site_name" content="EducationMent">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="${R}assets/educationment-icon-favicon.svg" type="image/svg+xml">
<link rel="icon" href="${R}assets/icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${R}assets/icons/apple-touch-icon.png">
<link rel="manifest" href="${R}site.webmanifest">
<link rel="preload" href="${R}assets/fonts/jakarta-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${R}assets/fonts/jakarta-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}assets/site.css">
${m.home ? LOADER_FLAG + '\n' : ''}${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#top">Skip to content</a>
`;
}

const PARTNER_MENU = [
  ['users', 'Education consultants & agents', 'Referral partnerships for the students you place'],
  ['globe', 'International student offices', 'A trusted resource for your students'],
  ['cap', 'Career & academic support centres', 'Extra capacity when demand peaks'],
  ['layers', 'Colleges & universities in India', 'Project and software help for whole batches'],
];
function header(R, active, quoteHref) {
  const mi = (href, icon, b, small) => `<a class="mi" href="${href}"><span class="mic">${ic(icon)}</span><span><b>${esc(b)}</b><small>${esc(small)}</small></span></a>`;
  const megaSvc = MAIN_SVC.map(s => mi(`${R}services/${s.slug}.html`, s.icon, s.menu, s.short)).join('');
  const megaIndia = INDIA_SVC.map(s => mi(`${R}services/${s.slug}.html`, s.icon, s.menu, s.short)).join('');
  const rl = (href, icon, t) => `<a class="rl" href="${href}">${ic(icon)}<span>${esc(t)}</span></a>`;
  const resCol = (h, links, all) => `<div class="res-col"><span class="mega-label">${h}</span>${links.join('')}${all ? `<a class="rl-all" href="${all[0]}">${all[1]} ${ARR}</a>` : ''}</div>`;
  const GM = Object.fromEntries(GUIDES.map(g => [g.slug, g]));
  const megaRes = resCol('Free guides', ['how-to-write-a-dissertation', 'how-to-write-a-literature-review', 'how-to-write-a-research-proposal', 'harvard-referencing', 'apa-citation-guide', 'spss-data-analysis'].filter(s => GM[s]).map(s => rl(`${R}guides/${s}.html`, GM[s].icon, shortTitle(GM[s]).split(':')[0])), [`${R}guides.html`, 'All guides'])
    + resCol('Free tools', require('./content/student-tools.js').map(t => rl(`${R}student-tools/${t.slug}.html`, t.icon, t.name.charAt(0).toUpperCase() + t.name.slice(1))), [`${R}student-tools.html`, 'All free tools'])
    + resCol('Downloads and ideas', [rl(`${R}topic-finder.html`, 'bulb', 'Free topic finder'), rl(`${R}free-kits.html`, 'layers', 'Free PDF starter kits'), rl(`${R}templates.html`, 'doc', 'Free Word templates'), rl(`${R}topics.html`, 'list', 'Dissertation topic ideas'), rl(`${R}topics.html#projects`, 'gear', 'Final year project ideas'), rl(`${R}guides/final-year-project-ideas.html`, 'target', 'How to choose a project'), rl(`${R}guides/viva-questions.html`, 'chat', 'Viva questions')]);
  const megaPartner = PARTNER_MENU.map(([icon, b, small]) => mi(`${R}partners.html#partner-form`, icon, b, small)).join('');
  const megaSub = SUBJECTS.map(s => mi(`${R}subjects/${s.slug}.html`, s.icon, s.name, s.short)).join('');
  const on = k => active === k ? ' class="on"' : '';
  return `<!--HEADER-->
<div class="progress" aria-hidden="true"></div>
<div class="topbar">
  <div class="wrap">
    <div class="regions"><span><i class="dot"></i><b>Mentors online now</b></span><span class="hide-s">UK · USA · Australia · Dubai · New Zealand · Canada · Europe · India</span></div>
    <a class="tb-partner" href="${R}partners.html">Become a partner <span class="tb-arr" aria-hidden="true">&rarr;</span></a>
    <span>Free Consultation <b style="color:#fff">24/7</b> on WhatsApp</span>
  </div>
</div>
<header class="nav" id="nav">
  <div class="wrap">
    <a href="${R}index.html" class="logo" aria-label="EducationMent home"><img src="${R}assets/educationment-logo-horizontal-reversed.svg" alt="EducationMent"></a>
    <nav aria-label="Main"><ul>
      <li class="has-mega"><a href="${R}services.html"${active === 'services' || active === 'india' ? ' class="on"' : ''}>Services${CARET}</a>
        <div class="mega"><div class="mega-in"><div class="mega-grid">${megaSvc}</div>
          <div class="mega-india-sec"><span class="mega-label">For students at Indian universities</span><div class="mega-grid">${megaIndia}</div></div>
          <div class="mega-foot"><span>Not sure where to start?</span><div><a href="${R}contact.html#quote">Free consultation ${ARR}</a><a href="${R}services.html">All services ${ARR}</a></div></div></div></div></li>
      <li><a href="${R}tools.html"${on('tools')}>Software</a></li>

      <li class="has-mega mega-sub"><a href="${R}subjects.html"${on('subjects')}>Subjects${CARET}</a>
        <div class="mega"><div class="mega-in"><div class="mega-grid">${megaSub}</div>
          <div class="mega-foot"><span>30+ subjects across these disciplines.</span><div><a href="${R}tutors.html">Find a tutor ${ARR}</a><a href="${R}subjects.html">All subjects ${ARR}</a></div></div></div></div></li>
      <li class="has-mega mega-res"><a href="${R}guides.html"${active === 'guides' || active === 'free' ? ' class="on"' : ''}>Resources${CARET}</a>
        <div class="mega"><div class="mega-in"><div class="res-grid">${megaRes}</div>
          <div class="mega-foot"><span>Free for every student, no sign up needed.</span><div><a href="${R}contact.html#quote">Ask a mentor ${ARR}</a></div></div></div></div></li>
      <li><a href="${R}about.html"${on('about')}>About</a></li>
      <li class="has-mega mega-partner"><a href="${R}partners.html"${on('partners')}>Become a partner${CARET}</a>
        <div class="mega"><div class="mega-in"><div class="mega-grid">${megaPartner}</div>
          <div class="mega-foot"><span>Help for the students you support.</span><div><a href="${R}partners.html#partner-form">Become a partner ${ARR}</a></div></div></div></div></li>
      <li><a href="${R}contact.html"${on('contact')}>Contact</a></li>
    </ul></nav>
    <div class="cta">
      <button class="nav-search" type="button" aria-label="Search the site" data-search><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><kbd>Ctrl K</kbd></button>
      <a href="${quoteHref}" class="btn btn-primary magnetic">Free consultation <span class="arr">${ARR}</span></a>
      <button class="burger" aria-label="Open menu"><i></i><i></i></button>
    </div>
  </div>
</header>
<div class="mobile-menu" aria-hidden="true">
  <a href="${R}services.html">Services</a><a href="${R}services.html#india">India programmes</a><a href="${R}tools.html">Software</a><a href="${R}courses.html">Courses</a><a href="${R}guides.html">Free guides</a><a href="${R}student-tools.html">Free tools</a><a href="${R}topic-finder.html">Free topic finder</a><a href="${R}free-kits.html">Free starter kits</a><a href="${R}topics.html">Topic ideas</a><a href="${R}subjects.html">Subjects</a><a href="${R}tutors.html">Find a tutor</a><a href="${R}partners.html">Become a partner</a><a href="${R}become-a-mentor.html">Become a mentor</a><a href="${R}about.html">About</a><a href="${R}contact.html">Contact</a>
  <a href="${quoteHref}" class="btn btn-primary">Book a free consultation</a>
</div>
<!--/HEADER-->`;
}

function footer(R) {
  return `<!--FOOTER-->
<footer>
  <div class="wrap">
    <div class="f-grid f6">
      <div>
        <a href="${R}index.html" class="logo"><img src="${R}assets/educationment-logo-horizontal-reversed.svg" alt="EducationMent"></a>
        <p style="max-width:320px">Mentoring, tutoring and software training for university students across the UK, USA, Australia, Dubai, New Zealand, Canada, Europe and India.</p>
      </div>
      <div><h2 class="f-h">Services</h2><ul>${SERVICES.map(s => `<li><a href="${R}services/${s.slug}.html">${esc(s.menu)}</a></li>`).join('')}</ul></div>
      <div><h2 class="f-h">Subjects</h2><ul>${SUBJECTS.map(s => `<li><a href="${R}subjects/${s.slug}.html">${esc(s.name)}</a></li>`).join('')}</ul></div>
      <div><h2 class="f-h">Company</h2><ul><li><a class="f-hi" href="${R}partners.html">Become a partner</a></li><li><a href="${R}about.html">About us</a></li><li><a href="${R}tools.html">Tools & technologies covered</a></li><li><a href="${R}courses.html">Software courses</a></li><li><a href="${R}tutors.html">Find a tutor</a></li><li><a href="${R}universities.html">Universities we support</a></li><li><a href="${R}become-a-mentor.html">Become a mentor</a></li><li><a href="${R}contact.html">Contact</a></li></ul></div>
      <div><h2 class="f-h">Free resources</h2><ul><li><a href="${R}guides.html">Study guides</a></li><li><a href="${R}student-tools.html">Student tools</a></li><li><a href="${R}templates.html">Templates</a></li><li><a href="${R}free-kits.html">Starter kits</a></li><li><a href="${R}topic-finder.html">Topic finder</a></li><li><a href="${R}topics.html">Dissertation topics</a></li></ul></div>
      <div class="f-contact"><h2 class="f-h">Talk to us</h2>
        <a href="#">${WA}WhatsApp: add number</a>
        <a href="#">${ic('mail', 2)}Email: add address</a>
        <p style="margin-top:6px">Support available 24/7</p>
      </div>
    </div>
    <p class="f-areas"><b>Online tutoring and mentoring in</b>${COUNTRIES.map(k => `<a href="${R}locations/${k.slug}.html">${k.flag} ${k.short}</a>`).join('')}<a href="${R}locations.html">All locations</a><a href="${R}universities.html">Universities</a></p>
    <div class="f-bottom"><span>© 2026 EducationMent. All rights reserved.</span><span class="f-legal"><a href="${R}privacy.html">Privacy</a><a href="${R}terms.html">Terms</a></span><a class="credit" href="https://www.magolabs.in" target="_blank" rel="noopener">Website by <b>Mago Labs</b></a></div>
  </div>
</footer>
<a class="wa" href="#" aria-label="Chat on WhatsApp"><span class="tip">Chat with an expert</span>${WA}</a>
<div class="toast" id="toast"></div>
<!--/FOOTER-->`;
}

// all libraries are self hosted; the globe's map code is loaded by site.js only when it is needed
function scripts(R) {
  return `
<script src="${R}assets/vendor/gsap.min.js" defer></script>
<script src="${R}assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="${R}assets/vendor/lenis.min.js" defer></script>
<script src="${R}assets/site.js" data-root="${R}" defer></script>
</body>
</html>
`;
}

// client change 4: "Plagiarism and AI free" stands out wherever it appears
const PAI = '<mark class="pai">Plagiarism and AI free</mark>';
const CHECK_CHIP = t => `<span>${ic('check', 3)}${t}</span>`;

const BRIEF_FIELD = `<div class="field"><label for="q-brief">What would you like help with?</label><textarea id="q-brief" name="brief" rows="3" placeholder="Your goals, topic, tools or anything else your mentor should know"></textarea></div>`;

// two tabs: academic mentoring, or software & tools training
const TOOLS_OPT = 'Software & Tools Help';
function quoteForm(svc = SERVICES[0].opt, sub = '', title = 'Book a free consultation') {
  const toolsTab = svc === TOOLS_OPT || ['Data Analysis Help', 'Programming Help', 'Engineering Software Help'].includes(svc);
  return `<form class="quote" id="quote">
        <h2 class="q-title">${title}</h2>
        <p class="qsub">Share your requirements, and a mentor will respond with a tailored plan and transparent pricing.</p>
        <div class="tabs" data-i="${toolsTab ? 1 : 0}" role="group" aria-label="Type of help"><button type="button" data-svc="${esc(SERVICES[0].opt)}"${toolsTab ? '' : ' class="on"'}>${ic('cap', 2)}Academic help</button><button type="button" data-svc="${TOOLS_OPT}"${toolsTab ? ' class="on"' : ''}>${ic('monitor', 2)}Software help</button></div>
        <div class="field"><label for="q-svc">Service</label><select id="q-svc" name="service" data-default="${esc(toolsTab ? SERVICES[0].opt : svc)}">${opts(SVC_OPTS, svc)}</select></div>
        <div class="row2">
          <div class="field"><label for="q-sub">Subject</label><select id="q-sub" name="subject">${optsP(SUB_OPTS, sub)}</select></div>
          <div class="field"><label for="q-level">Level</label><select id="q-level" name="level">${optsP(LEVEL_OPTS, /DBA/.test(svc) ? 'DBA' : '')}</select></div>
        </div>
        <div class="row2">
          <div class="field"><label for="q-wa">WhatsApp number</label><input id="q-wa" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="+44 7700 900123"></div>
          <div class="field"><label for="q-email">Email</label><input id="q-email" name="email" type="email" autocomplete="email" placeholder="you@example.com"></div>
        </div>
        <p class="f-hint">WhatsApp or email is enough. We reply on whichever you give us.</p>
        <div class="row2">
          <div class="field"><label for="q-name">Your name <span class="opt">(optional)</span></label><input id="q-name" name="name" type="text" autocomplete="name" placeholder="First name"></div>
          <div class="field"><label for="q-date">Start by <span class="opt">(optional)</span></label><input id="q-date" name="deadline" type="date"></div>
        </div>
        ${BRIEF_FIELD}
        <button class="btn btn-primary" type="submit">Book my free consultation <span class="arr">${ARR}</span></button>
        <div class="fine"><span>${ic('check', 2.5)}Free first session</span><span>${ic('check', 2.5)}<b class="pai-t">Plagiarism & AI free</b></span><span>${ic('check', 2.5)}100% confidential</span></div>
      </form>`;
}

function pageHero({ crumbs, eyebrow, h1, lead, side, solo, ctas = true, R, bg }) {
  const cr = crumbs.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`).join('<i>/</i>');
  return `<section class="hero page-hero">
  ${bg ? `<div class="ph-bg" style="background-image:url('${bg}')" aria-hidden="true"></div>` : ''}
  <canvas class="grid" aria-hidden="true"></canvas>
  <div class="orb o1"></div>
  <div class="wrap ph-grid${solo ? ' solo' : ''}">
    <div>
      <nav class="crumbs ph-in" aria-label="Breadcrumb">${cr}</nav>
      <span class="eyebrow ph-in">${eyebrow}</span>
      <h1 class="ph-in" style="margin-top:18px">${h1}</h1>
      <p class="lead ph-in">${lead}</p>
      ${ctas ? `<div class="hero-ctas ph-in">
        <a href="#quote" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
        <a href="#" class="btn btn-ghost magnetic">${WA.replace('<svg', '<svg width="18" height="18"')}Chat on WhatsApp</a>
      </div>` : ''}
      <div class="ph-chips ph-in">${CHECK_CHIP('Specialist mentors')}${CHECK_CHIP('1:1 and live')}${CHECK_CHIP('<b class="pai-t">Plagiarism & AI free</b>')}${CHECK_CHIP('Confidential')}</div>
    </div>
    ${side ? `<div class="hero-visual">${side}</div>` : ''}
  </div>
</section>`;
}

function photoBand(src, h3, chips) {
  return `<section class="photo-band">
  <div class="wrap">
    <div class="pb-frame reveal">
      <img src="${src}" alt="" loading="lazy" decoding="async">
      <div class="pb-cap">
        <h3>${h3}</h3>
        <div class="chips">${chips.map(c => `<span>${ic('check', 3)}${c}</span>`).join('')}</div>
      </div>
    </div>
  </div>
</section>`;
}

const STATS = `<section class="stats">
  <div class="wrap">
    <div class="stats-grid reveal-group">
      <div class="stat"><div class="num"><span class="count" data-to="5000">0</span><em>+</em></div><p>Students mentored</p><small>Over the last 5 years</small></div>
      <div class="stat"><div class="num"><span class="count" data-to="${ALL_TOOLS.length}">0</span><em>+</em></div><p>Tools & technologies</p><small>Taught by practitioners</small></div>
      <div class="stat"><div class="num"><span class="count" data-to="30">0</span><em>+</em></div><p>Subjects covered</p><small>From nursing to networking</small></div>
      <div class="stat"><div class="num"><span class="count" data-to="8">0</span></div><p>Regions we operate in</p><small>Support in every time zone</small></div>
    </div>
  </div>
</section>`;

// little drawn scenes for the four steps; bars stand in for text so nothing reads as a real message or person
const VIG = {
  '01': `<div class="vig vig-chat" aria-hidden="true"><span class="b in"><i style="width:78%"></i><i style="width:52%"></i></span><span class="b out"><i style="width:64%"></i></span><span class="b in file">${ic('book')}<i style="width:46%"></i></span></div>`,
  '02': `<div class="vig vig-match" aria-hidden="true"><span class="av">${ic('users')}</span><span class="ln"><i style="width:70%"></i><i style="width:44%"></i></span><span class="pill">${ic('check', 3)}Matched</span></div>`,
  '03': `<div class="vig vig-doc" aria-hidden="true"><span class="pg"><i></i><i class="hl"></i><i></i><i style="width:60%"></i></span><span class="cm"><b></b><i></i><i style="width:60%"></i></span></div>`,
  '04': `<div class="vig vig-done" aria-hidden="true"><span class="pg"><i></i><i></i><i style="width:70%"></i></span><span class="ok">${ic('check', 3)}</span><span class="bar"><i></i></span></div>`,
};
const STEP = (n, icon, h, p, tag) => `<div class="step"><div class="node">${n}</div><div class="card"><span class="big" aria-hidden="true">${n}</span>${VIG[n] || `<span class="sic">${ic(icon)}</span>`}<h3>${h}</h3><p>${p}</p><span class="tag">${ic('check', 3)}${tag}</span></div></div>`;
const PROCESS = `<section class="sec process" id="process">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">How it works</span><h2 class="split">From stuck to <span class="serif">confident</span> in four steps.</h2></div>
      <p class="lead reveal">No complicated forms and no chasing. Message us, and a dedicated coordinator sets up your mentoring plan from day one.</p>
    </div>
    <div class="steps" id="steps">
      <div class="rail"><i></i></div>
      ${STEP('01', 'chat', 'Tell us your goals', 'Share your course, brief, tools and deadline through the form or WhatsApp.', 'Takes 2 minutes')}
      ${STEP('02', 'users', 'Meet your mentor', 'A free consultation with a specialist in your subject to map out a plan.', 'First session free')}
      ${STEP('03', 'video', 'Get required help', 'Share your drafts in advance, get detailed feedback and make the required changes before final submission.', 'Feedback before you submit')}
      ${STEP('04', 'award', 'Submit with confidence', 'We help you produce work you understand and can defend, along with skills that last forever.', 'Skills that stay')}
    </div>
  </div>
</section>`;

function faq(items, title = 'Questions? <span class="serif">Answered.</span>', R = '') {
  return `<section class="sec faq" id="faq">
  <div class="wrap faq-grid">
    <div class="faq-left">
      <span class="eyebrow">FAQ</span>
      <h2 class="split" style="margin-top:18px">${title}</h2>
      <p class="lead reveal">Can't find what you're looking for? Our team replies on WhatsApp within minutes, any time of day.</p>
      <a href="#" class="btn btn-dark magnetic reveal">Ask us on WhatsApp <span class="arr">${ARR}</span></a>
    </div>
    <div class="reveal-group">
      ${items.map(([q, a], i) => `<div class="qa${i === 0 ? ' open' : ''}"><button>${q}<i></i></button><div class="a"><p>${a}</p></div></div>`).join('\n      ')}
    </div>
  </div>
</section>`;
}

function cta(R, h2 = 'Your next breakthrough starts with <span class="serif">one message.</span>', quoteHref = '#quote') {
  return `<section class="cta-sec" style="padding-top:clamp(90px,10vw,130px)">
  <div class="wrap">
    <div class="cta-box">
      <canvas class="cta-lines" aria-hidden="true"></canvas>
      <span class="eyebrow">Ready when you are</span>
      <h2 class="split">${h2}</h2>
      <p class="lead">Book a free consultation with a mentor in your subject. No obligation and no pressure, just a clear plan to help you succeed.</p>
      <div class="hero-ctas">
        <a href="${quoteHref}" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
        <a href="#" class="btn btn-ghost magnetic">Chat on WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;
}

const svcCard = (R, s, i) => `<a class="svc tilt" href="${R}services/${s.slug}.html">
        <span class="idx">${String(i + 1).padStart(2, '0')}</span>${s.live ? '<span class="live-pill">LIVE</span>' : ''}
        <span class="ic">${ic(s.icon)}</span>
        <h3>${s.name}</h3>
        <p>${s.short}</p>
        <span class="more">Learn more <i>${ARR}</i></span>
      </a>`;

const subjChips = R => `<div class="chips reveal-group">${SUBJECTS.map(s => `<a href="${R}subjects/${s.slug}.html">${ic(s.icon)}${esc(s.name)}</a>`).join('')}</div>`;

// grouped tool logos; keys = which TOOLS groups to show (null = all); compact = a short teaser with a link to the full page
const COURSE_OF = k => { const { COURSES } = require('./content/landing.js'); const c = COURSES.find(x => x.tools.some(t => t[0] === k)); return c ? c.slug : ''; };
function toolsBlock(R, keys, compact) {
  const groups = keys ? TOOLS.filter(g => keys.includes(g.key)) : TOOLS;
  const head = compact
    ? `<div class="sec-head"><div><span class="eyebrow">Software & tools</span><h2 class="split">${ALL_TOOLS.length}+ tools, taught by <span class="serif">practitioners.</span></h2></div><p class="lead reveal">Hands on training in the software your course and career depend on. <a href="${R}tools.html" class="more-link">See every tool we teach</a></p></div>`
    : `<div class="sec-head"><div><span class="eyebrow">Tools & technologies covered</span><h2 class="split">Learn it in the software <span class="serif">you actually use.</span></h2></div><p class="lead reveal">Screen shared sessions in the tools your course uses, with practice on your own files. <a href="${R}tools.html" class="more-link">See all ${ALL_TOOLS.length}+ tools</a></p></div>`;
  const body = compact ? toolMarquee(R) : `<div class="tool-groups reveal-group">${groups.map(g => `<div class="tg"><div class="tg-h"><span class="tg-ic">${ic(g.icon)}</span><div><h3>${esc(g.name)}</h3><p>${esc(g.blurb)}</p></div></div><div class="tl-grid">${g.items.map(t => { const c = COURSE_OF(t[0]); return c ? toolTile(R, t).replace('<div class="tl">', '<a class="tl" href="' + R + 'courses/' + c + '.html">').replace(/<\/div>$/, '</a>') : toolTile(R, t); }).join('')}</div></div>`).join('')}</div>`;
  return `<section class="sec tools-sec">
  <div class="wrap">
    ${head}
    ${body}
  </div>
</section>`;
}

// India programmes: two feature cards
function indiaBlock(R) {
  const card = s => `<a class="india-card tilt" href="${R}services/${s.slug}.html">
        <span class="india-img" style="background-image:url('${R}assets/img/${s.img}.webp')" aria-hidden="true"></span>
        <span class="ic">${ic(s.icon)}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.short)}</p>
        <ul>${s.incl.slice(0, 4).map(([, h]) => `<li>${ic('check', 3)}${esc(h)}</li>`).join('')}</ul>
        <span class="more">Explore the programme <i>${ARR}</i></span>
      </a>`;
  return `<section class="sec india-sec" id="india">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">India programmes</span><h2 class="split">Built for students at <span class="serif">Indian universities.</span></h2></div>
      <p class="lead reveal">Two mentoring programmes designed around the review, viva and publication requirements of Indian universities, UGC norms and AICTE curricula.</p>
    </div>
    <div class="india-grid reveal-group">
      ${INDIA_SVC.map(card).join('\n      ')}
    </div>
  </div>
</section>`;
}

/* ======================= pages ======================= */
const pages = [];

// keyword content: free guides, subject tutors, software courses, country pages
const GUIDES = [...require('./content/guides-a.js'), ...require('./content/guides-b.js'), ...require('./content/guides-c.js')];
const { TUTORS, COURSES, COUNTRIES } = require('./content/landing.js');
const shortTitle = g => g.title.split(/[:(]/)[0].trim();
const guideCard = (R, g) => `<a class="svc tilt" href="${R}guides/${g.slug}.html">
        <span class="idx">${g.read} min</span>
        <span class="ic">${ic(g.icon)}</span>
        <h3>${esc(shortTitle(g))}</h3>
        <p>${esc(g.lead.split('. ')[0].replace(/\.$/, ''))}.</p>
        <span class="more">Read the free guide <i>${ARR}</i></span>
      </a>`;
// search-led page titles for the service pages
const SVC_TITLE = {
  'dissertation-mentoring': 'Dissertation Help and Thesis Mentoring from Subject Experts',
  'research-writing-coaching': 'Assignment and Essay Help through 1:1 Writing Coaching',
  'research-proposal-guidance': 'Research Proposal Help and PhD Proposal Guidance',
  'data-analysis-training': 'SPSS, R and Stata Help: Data Analysis and Statistics Tutoring',
  'programming-tutoring': 'Programming Help and Coding Tutoring: Python, Java, SQL',
  'engineering-software-training': 'AutoCAD, SolidWorks, ANSYS and MATLAB Training',
  'live-sessions': 'Online Tutoring: 1:1 Live Tutors for University Students',
  'presentation-viva-coaching': 'Viva Preparation, Thesis Defense and Presentation Coaching',
  'career-readiness': 'CV Writing, ATS Resume and Mock Interview Coaching',
  'final-year-project-mentoring': 'Final Year Project Guidance for B.Tech, BE, MCA and MBA',
  'phd-publication-guidance': 'PhD Guidance and Research Paper Publication Support',
};
function svcGuides(R, s) {
  const list = GUIDES.filter(g => g.svc === s.slug).slice(0, 3);
  if (!list.length) return '';
  return `<section class="sec" style="background:#fff">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">Free guides</span><h2 class="split">Start with a <span class="serif">free guide.</span></h2></div>
      <p class="lead reveal"><a href="${R}guides.html" class="more-link">All free guides</a></p>
    </div>
    <div class="svc-grid three">
      ${list.map(g => guideCard(R, g)).join('\n      ')}
    </div>
  </div>
</section>
`;
}

// service pages
SERVICES.forEach((s, idx) => {
  const R = '../';
  const pool = s.india ? [...INDIA_SVC.filter(o => o !== s), ...MAIN_SVC] : MAIN_SVC.filter(o => o !== s);
  const related = s.india ? pool.slice(0, 3) : [0, 1, 2].map(k => pool[(MAIN_SVC.indexOf(s) + k) % pool.length]);
  const body = `${pageHero({ R, crumbs: [['Home', R + 'index.html'], s.india ? ['India programmes', R + 'services.html#india'] : ['Services', R + 'services.html'], [esc(s.menu)]], eyebrow: s.india ? 'For Indian universities' : esc(s.name), h1: s.h1, lead: s.lead, side: quoteForm(s.opt) })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">What you'll learn</span><h2 class="split">Guidance at every step, <span class="serif">from</span> an expert.</h2></div>
      <p class="lead reveal">You are matched to a specialist in your subject who builds the plan around your goals, course and deadline. You do the work; they make sure you do it well.</p>
    </div>
    <div class="incl-grid reveal-group">
      ${s.incl.map(([k, h, p], i) => `<div class="incl tilt"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="ic">${ic(k)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
${photoBand(`${R}assets/img/${s.img}.webp`, 'Built around your goals, <span class="serif">not a template.</span>', ['Specialist mentors', 'Your work, your voice', 'Skills that last'])}
${s.tools ? toolsBlock(R, TOOL_SETS[s.tools]) : ''}
<section class="sec" style="background:#fff">
  <div class="wrap split2">
    <div>
      <span class="eyebrow">Who it's for</span>
      <h2 class="split" style="margin-top:18px">Support at <span class="serif">every</span> level.</h2>
      <p class="lead reveal">Whatever stage you're at, you'll learn from a mentor who has studied or worked at that level or above, in your field.</p>
      <div class="chips reveal-group">${s.levels.map(l => `<span><i class="dot"></i>${esc(l)}</span>`).join('')}</div>
      <p class="lead reveal" style="margin:34px 0 16px;font-size:15px">Available in every subject we cover:</p>
      ${subjChips(R)}
    </div>
    <div class="recv reveal">
      <h3>What you get</h3>
      <ul>${s.recv.map(r => `<li><i></i>${esc(r)}</li>`).join('')}</ul>
      <a href="#quote" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
    </div>
  </div>
</section>
${svcGuides(R, s)}${PROCESS}
${faq([...s.faqs, ...GENERAL_FAQ.slice(0, 3)])}
<section class="sec" style="padding-bottom:0">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">Related services</span><h2 class="split">Students also <span class="serif">explore.</span></h2></div>
      <p class="lead reveal"><a href="${R}services.html" class="more-link">View all services</a></p>
    </div>
    <div class="svc-grid three">
      ${related.map((o) => svcCard(R, o, SERVICES.indexOf(o))).join('\n      ')}
    </div>
  </div>
</section>
${cta(R)}`;
  pages.push([`services/${s.slug}.html`, head(R, `${SVC_TITLE[s.slug] || s.name.replace('&', 'and')} | EducationMent`, esc(s.lead), { path: `/services/${s.slug}`, og: `svc-${s.slug}`, priority: s.india ? 0.95 : 0.9,
    ld: [serviceLD(s.name, s.lead, `/services/${s.slug}`), crumbLD([['Home', '/'], ['Services', '/services'], [s.menu, `/services/${s.slug}`]]), faqLD([...s.faqs, ...GENERAL_FAQ.slice(0, 3)])] }) + header(R, s.india ? 'india' : 'services', '#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
});

// subject pages, laid out like the client's medical page: short hero with three facts and the form,
// "What we cover", every module, "Your mentor" checks with the pledge, FAQ and a closing call to action
const SUBJ_DETAIL = require('./content/subjects-detail.js');
SUBJECTS.forEach(x => { x.lead = SUBJ_DETAIL[x.slug].lead; });
SUBJECTS.forEach((s0) => {
  const s = { ...s0, name: s0.disp || s0.name };
  const d = SUBJ_DETAIL[s0.slug];
  const R = '../';
  const others = SUBJECTS.filter(o => o !== s0);
  const nm = s.name.toLowerCase() === 'it' ? 'IT' : s.name;
  const facts = `<div class="sp-facts ph-in"><div><b>${esc(d.qual)}</b><span>Mentor qualifications</span></div><div><b>1:1</b><span>Live video sessions</span></div><div><b>24/7</b><span>WhatsApp support</span></div></div>`;
  const hero = pageHero({ R, crumbs: [['Home', R + 'index.html'], ['Subjects', R + 'subjects.html'], [esc(s.name)]], eyebrow: `${esc(s.name)} mentors`, h1: `${esc(s.name)} help from <span class="serif">real specialists.</span>`, lead: d.lead, side: quoteForm(SERVICES[1].opt, s.opt), bg: `${R}assets/img/subj-${s0.slug}.webp` })
    .replace(/<div class="ph-chips ph-in">[\s\S]*?<\/div>\n/, facts + '\n');
  const sfaq = [[`Who will my ${nm} mentor be?`, `A specialist with a degree in ${esc(d.field)}, usually at Master's or PhD level, who knows the conventions and expectations of your field.`],
    [`Do you help with DBA research in ${nm}?`, `Yes. DBA candidates work with a doctoral level mentor in their field across every year of the programme, from the research proposal and literature review to methodology, analysis, feedback on each chapter and viva preparation.`], ...GENERAL_FAQ];
  const body = `${hero}
<section class="sec sp-sec sp-cream">
  <div class="wrap">
    <div class="sp-head"><span class="sp-eye">What we cover</span><h2>${esc(d.coverH)}</h2><p>${esc(d.coverP)}</p></div>
    <div class="sp-cover reveal">
      ${d.cover.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec sp-sec">
  <div class="wrap">
    <div class="sp-head"><span class="sp-eye">Modules and topics</span><h2>${d.modules.length}+ ${esc(nm)} modules, and more on request</h2><p>These are the modules students ask us about most. If yours is not listed, just ask and we will match you with the right specialist.</p></div>
    <ul class="sp-mods reveal">${d.modules.map(m => `<li>${ic('check', 3)}${esc(m)}</li>`).join('')}</ul>
    ${TUTORS.some(t => t.subj === s0.slug) ? `<p class="sp-note">Looking for a specific tutor? ${TUTORS.filter(t => t.subj === s0.slug).map(t => `<a href="${R}tutors/${t.slug}.html">Online ${esc(t.name.toLowerCase())}</a>`).join(' · ')}</p>` : ''}
  </div>
</section>
<section class="sec sp-sec sp-sand">
  <div class="wrap sp-mentor">
    <div>
      <div class="sp-head"><span class="sp-eye">Your mentor</span><h2>Matched to a specialist in your exact field</h2></div>
      <ul class="sp-checks reveal">
        <li>${ic('check', 3)}Mentors hold ${esc(d.field)} degrees, often with teaching experience</li>
        <li>${ic('check', 3)}Sessions are live, 1:1 and screen shared</li>
        <li>${ic('check', 3)}Undergraduate, Master's, PhD and DBA levels</li>
        <li>${ic('check', 3)}Strictly confidential, every session</li>
      </ul>
      <p class="sp-note">Referencing in ${s.styles.join(', ')} or any style your module requires.</p>
    </div>
    <div class="sp-pledge reveal">
      <h3>Our integrity pledge</h3>
      <p>We promise ${PAI} help and ${K('tutoring')}, tailored exactly to your requirements, so everything you hand in is genuinely yours.</p>
      <div class="sp-svc">${MAIN_SVC.slice(0, 6).map(o => `<a href="${R}services/${o.slug}.html">${esc(o.menu)}</a>`).join('')}</div>
    </div>
  </div>
</section>
${faq(sfaq)}
<section class="sec sp-sec" style="padding-bottom:0">
  <div class="wrap">
    <div class="sp-head"><span class="sp-eye">Other subjects</span><h2>Studying something else?</h2><p>We cover 30+ subjects. These are the most popular disciplines.</p></div>
    <div class="chips reveal-group">${others.map(o => `<a href="${R}subjects/${o.slug}.html">${ic(o.icon)}${esc(o.name)}</a>`).join('')}</div>
  </div>
</section>
${cta(R, `Ready to work with ${/^[AEIOU]/.test(nm) ? 'an' : 'a'} <span class="serif">${esc(nm === 'IT' ? 'IT' : nm.toLowerCase())} mentor?</span>`)}`;
  pages.push([`subjects/${s.slug}.html`, head(R, `${s.name} Tutoring & Mentoring | EducationMent`, esc(d.lead.replace(/[\u0001\u0002]/g, '')), { path: `/subjects/${s0.slug}`, og: `subj-${s0.slug}`, priority: 0.8,
    ld: [serviceLD(`${s.name} tutoring and mentoring`, d.lead.replace(/[\u0001\u0002]/g, ''), `/subjects/${s0.slug}`), crumbLD([['Home', '/'], ['Subjects', '/subjects'], [s.name, `/subjects/${s0.slug}`]]), faqLD(sfaq)] }) + header(R, 'subjects', '#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
});

// tools page
{
  const R = '';
  const side = `<div class="ph-card"><h3>Popular right now</h3><div class="tl-grid mini">${[['python', 'Python'], ['spss', 'IBM SPSS'], ['powerbi', 'Power BI'], ['rstudio', 'RStudio'], ['solidworks', 'SolidWorks'], ['matlab', 'MATLAB'], ['react', 'React'], ['tableau', 'Tableau'], ['ansys', 'ANSYS']].map(t => toolTile(R, t)).join('')}</div></div>`;
  const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Tools']], eyebrow: 'Software & tools training', h1: ALL_TOOLS.length + '+ tools, taught by <span class="serif">people who use them.</span>', lead: 'From SPSS and Python to SolidWorks and Cisco, learn the software your course and career depend on in live, screen shared sessions, using your own data, code and models.', side })}
${STATS}
${toolsBlock(R, null).replace(`<a href="${R}tools.html" class="more-link">See all ${ALL_TOOLS.length}+ tools</a>`, `<a href="${R}contact.html#quote" class="more-link">Software not listed? Ask us</a>`)}
<section class="sec" style="padding-top:0">
  <div class="wrap">
    <p class="tl-miss reveal">Using software that is not on this list? We teach more tools than we can show here. <a href="https://wa.me/${WA_NUM}?text=${encodeURIComponent('Hi EducationMent, I need help with a software tool that is not on your list: ')}" target="_blank" rel="noopener">Ask us on WhatsApp</a> or <a href="contact.html#quote">book a free consultation</a>.</p>
    <p class="lead reveal" style="margin:0 0 16px;font-size:15px">Prefer a structured course? <a href="courses.html" class="more-link">See all software courses</a></p>
    <div class="chips reveal-group">${COURSES.map(c => `<a href="courses/${c.slug}.html">${ic(c.icon)}${esc(c.name)} course</a>`).join('')}</div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">How training works</span><h2 class="split">Hands on, <span class="serif">from day one.</span></h2></div>
      <p class="lead reveal">Every session is practical. You drive, your trainer guides, and you leave with notes and practice tasks.</p>
    </div>
    <div class="svc-grid three">
      ${MAIN_SVC.filter(s => s.tools).map((o, i) => svcCard(R, o, i)).join('\n      ')}
    </div>
  </div>
</section>
${PROCESS}
${faq([['Do I need to install anything first?', 'Your trainer will help you install the right version before your first session, including free student editions where they exist.'], ['Can I learn a tool from scratch?', 'Yes. Many students start with no experience at all. Sessions start from where you are.'], ['Can you help me with the tool on my own project?', 'Yes. Training on your own dataset, code or model is the fastest way to learn, and it is how most of our sessions work.'], ...GENERAL_FAQ.slice(2, 4)])}
${cta(R)}`;
  pages.push(['tools.html', head(R, 'Software & Tools Training | EducationMent', `Live training in ${ALL_TOOLS.length}+ tools: SPSS, R, Python, Power BI, Tableau, Excel, Java, React, Node.js, MySQL, MongoDB, Cisco, Kali Linux, SolidWorks, CATIA, AutoCAD, ANSYS, MATLAB and more.`, { path: '/tools', priority: 0.9, ld: [crumbLD([['Home', '/'], ['Tools', '/tools']])] }) + header(R, 'tools', '#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
}

// partners page
{
  const R = '';
  const PARTNER_TYPES = [
    ['users', 'Education consultants & agents', 'Referral partner', 'Give the students you place abroad a trusted support resource from arrival through graduation, with a clear referral arrangement and progress updates you can share with families.', ['Dedicated partner coordinator', 'Referral tracking and reporting', 'Cobranded welcome material', 'Priority matching for your students']],
    ['globe', 'International student offices', 'Institutional partner', 'A vetted, integrity first resource to recommend when students are struggling to adjust to new academic expectations, software and assessment styles.', ['Pilot cohort to start', 'Group workshops and one to one sessions', 'Termly impact summaries', 'Aligned with your honour code']],
    ['cap', 'Career & academic support centres', 'Capacity partner', 'Supplemental tutoring capacity when demand peaks, especially for technical software skills your own team cannot always cover.', ['Software training in ' + ALL_TOOLS.length + '+ tools', 'Flexible block bookings', 'Evening and weekend cover', 'Workshops on request']],
    ['layers', 'Colleges & universities in India', 'Campus partner', 'Structured final year project mentoring, software workshops and research methodology training for whole batches, built around your university\'s review and viva calendar.', ['Mentoring for whole batches', 'Practical tool workshops', 'Simple reports for faculty', 'Research methods for PhD scholars']],
  ];
  const pcard = ([icon, h, tag, p, pts]) => '<div class="partner-card tilt"><div class="pc-top"><span class="ic">' + ic(icon) + '</span><span class="pc-tag">' + tag + '</span></div><h3>' + esc(h) + '</h3><p>' + esc(p) + '</p><ul>' + pts.map(x => '<li>' + ic('check', 3) + esc(x) + '</li>').join('') + '</ul></div>';
  const why = '<div class="ph-card pwhy"><h3>Why Work with Us</h3><div class="ph-stats"><div><b>5k<em>+</em></b><span>Students mentored</span></div><div><b>' + ALL_TOOLS.length + '<em>+</em></b><span>Tools & Technologies covered</span></div><div><b>8</b><span>Regions we operate in</span></div></div></div>';
  // 15: the partner form sits at the top of the page, with email and WhatsApp as separate required fields
  const side = `<form class="quote pform" id="partner-form">
        <h3>Become a partner</h3>
        <p class="qsub">Tell us about your organisation and the students you support. We reply within one working day to arrange an intro call.</p>
        <div class="row2">
          <div class="field"><label for="c-name">Your name</label><input id="c-name" type="text" autocomplete="name" placeholder="Full name"></div>
          <div class="field"><label for="p-org">Organisation</label><input id="p-org" type="text" autocomplete="organization" placeholder="Company, university or college"></div>
        </div>
        <div class="row2">
          <div class="field"><label for="p-type">Partnership type</label><select id="p-type" name="partnership">${opts(PARTNER_TYPES.map(t => t[1]).concat('Something else'), PARTNER_TYPES[0][1])}</select></div>
          <div class="field"><label for="p-country">Country</label><select id="p-country" name="country">${opts(['United Kingdom', 'United States', 'Australia', 'UAE', 'New Zealand', 'Canada', 'Europe', 'India', 'Other'], 'India')}</select></div>
        </div>
        <div class="row2">
          <div class="field"><label for="p-email">Work email</label><input id="p-email" name="email" type="email" autocomplete="email" placeholder="you@organisation.com"></div>
          <div class="field"><label for="p-wa">WhatsApp number</label><input id="p-wa" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="+91 98765 43210"></div>
        </div>
        <p class="f-hint">Email or WhatsApp is enough.</p>
        <div class="field"><label for="p-role">Your role</label><input id="p-role" name="role" type="text" placeholder="e.g. Director, Student Success Manager"></div>
        <div class="field"><label for="p-msg">What would you like to achieve?</label><textarea id="p-msg" name="message" rows="3" placeholder="The students you support and what a successful partnership would look like"></textarea></div>
        <button class="btn btn-primary" type="submit">Send partner enquiry <span class="arr">${ARR}</span></button>
        <div class="fine"><span>${ic('check', 2.5)}No obligation</span><span>${ic('check', 2.5)}Reply within one working day</span></div>
      </form>`;
  const STEPP = (n, icon, h, p, tag) => '<div class="step"><div class="node">' + n + '</div><div class="card"><span class="big" aria-hidden="true">' + n + '</span><span class="sic">' + ic(icon) + '</span><h3>' + h + '</h3><p>' + p + '</p><span class="tag">' + ic('check', 3) + tag + '</span></div></div>';
  const PFAQ = [
    ['What does a pilot cohort look like?', 'Typically 5 to 50 students over one term or semester. We agree goals with you up front, run workshops and 1:1 sessions, and share a short impact summary at the end so you can decide whether to continue.'],
    ['How do referral arrangements work for agents?', 'We agree a simple referral arrangement with each partner, track every student you introduce and keep you updated on their progress, with the student\'s consent.'],
    ['Can you run workshops on campus or online?', 'Online workshops are available in every region we serve. On campus sessions can be arranged in India and selected cities; tell us your location and we will confirm.'],
    ['Is student information kept confidential?', 'Yes. We share progress information with partners only with the student\'s consent, and never share files or conversations.'],
  ];
  const body = pageHero({ R, crumbs: [['Home', 'index.html'], ['Partners']], eyebrow: 'Become a partner', h1: 'Let\'s help your students <span class="serif">succeed, together.</span>', lead: 'We partner with education consultants, international student offices, support centres and colleges to give students integrity first tutoring, mentoring and software training, from arrival through graduation.', side, ctas: false }) + `
<section class="sec pwhy-sec">
  <div class="wrap">${why}</div>
</section>
<section class="sec" style="padding-top:60px">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">The challenge</span><h2 class="split">International students face a <span class="serif">steep</span> academic climb.</h2></div>
      <p class="lead reveal">Talented students often struggle for reasons that have nothing to do with ability. The right support at the right moment changes everything.</p>
    </div>
    <div class="incl-grid reveal-group">
      <div class="incl tilt"><span class="n">01</span><span class="ic">${ic('pen')}</span><h3>Language & writing gaps</h3><p>Academic English, citation norms and formal research structure are rarely taught before students arrive.</p></div>
      <div class="incl tilt"><span class="n">02</span><span class="ic">${ic('monitor')}</span><h3>Unfamiliar systems</h3><p>Grading expectations, research methodology and required software differ sharply from what students knew at home.</p></div>
      <div class="incl tilt"><span class="n">03</span><span class="ic">${ic('shield')}</span><h3>No safety net</h3><p>Far from family and unaware of campus resources, a few bad grades can threaten funding or visa status.</p></div>
    </div>
  </div>
</section>
<section class="sec partners-sec">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">Ways to partner</span><h2 class="split">A partnership model for <span class="serif">every</span> organisation.</h2></div>
      <p class="lead reveal">Whether you send students abroad, support them on campus or teach them in India, there is a simple way to work together.</p>
    </div>
    <div class="partner-grid reveal-group">
      ${PARTNER_TYPES.map(pcard).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">What your students get</span><h2 class="split">Real skills, <span class="serif">not shortcuts.</span></h2></div>
      <p class="lead reveal">Every service your students can access through a partnership. <a href="services.html" class="more-link">See all services</a></p>
    </div>
    <div class="svc-grid three">
      ${[MAIN_SVC[6], MAIN_SVC[1], MAIN_SVC[3], MAIN_SVC[4], MAIN_SVC[5], MAIN_SVC[8]].map((o, i) => svcCard(R, o, i)).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec commit-sec">
  <div class="wrap commit-grid">
    <div>
      <span class="eyebrow">Our commitment</span>
      <h2 class="split" style="margin-top:18px">Students always produce their own work. <span class="serif">We make sure they can do it well.</span></h2>
    </div>
    <ul class="commit-list reveal-group">
      <li><span class="ic">${ic('shield')}</span><div><b>No ghostwriting, ever.</b><p>We do not write papers, theses, code or assignments for submission.</p></div></li>
      <li><span class="ic">${ic('edit')}</span><div><b>Feedback and instruction only.</b><p>Tutors mark up drafts, explain gaps and teach the method.</p></div></li>
      <li><span class="ic">${ic('award')}</span><div><b>Aligned with your policies.</b><p>Our guidelines follow university academic integrity and honour code policies.</p></div></li>
    </ul>
  </div>
</section>
<section class="sec process">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">How it works</span><h2 class="split">Start with a <span class="serif">pilot cohort.</span></h2></div>
      <p class="lead reveal">Low commitment, clear goals and measurable results before you decide on anything longer term.</p>
    </div>
    <div class="steps">
      <div class="rail"><i></i></div>
      ${STEPP('01', 'chat', 'Intro call', 'We learn about your students, their programmes and where they struggle most.', '30 minutes')}
      ${STEPP('02', 'target', 'Design the pilot', 'Together we agree a cohort, the services it covers and how success will be measured.', 'Clear goals')}
      ${STEPP('03', 'video', 'Run the cohort', 'Workshops, 1:1 tutoring and software training, with a partner coordinator on hand throughout.', 'One term')}
      ${STEPP('04', 'chart', 'Review & scale', 'A short impact summary, then a plan to continue or expand if it worked for you.', 'Shared results')}
    </div>
  </div>
</section>
<section class="sec" style="padding-top:clamp(70px,8vw,110px)">
  <div class="wrap contact-wrap">
    <div class="side-card dark"><h3>Prefer to talk first?</h3><p>Message our partnerships team on WhatsApp or email and we will set up a short intro call at a time that suits you.</p><div class="hours"><i></i>Typical reply within one working day</div></div>
    <div class="side-card"><h3>Every partnership includes</h3><ul><li>A dedicated partner coordinator</li><li>${PAI} session guidelines</li><li>Progress updates, with student consent</li><li>Flexible online or on campus delivery</li><li>An impact summary for every cohort</li></ul></div>
  </div>
</section>
${faq(PFAQ, 'Partnership questions, <span class="serif">answered.</span>')}
${cta(R, 'Let\'s run a <span class="serif">pilot cohort</span> together.', '#partner-form').replace('Book a free consultation with a mentor in your subject. No obligation and no pressure, just a clear plan to help you succeed.', 'Start small, measure the results and grow from there. Tell us about your students and we will design a pilot around them.').replace('>Book a free consultation <', '>Become a partner <')}`;
  pages.push(['partners.html', head(R, 'Become a Partner | EducationMent', 'Become a partner of EducationMent: integrity first tutoring, mentoring and software training for the students you support. For education consultants, international student offices, support centres and colleges.', { path: '/partners', og: 'partners', priority: 0.8, ld: [crumbLD([['Home', '/'], ['Partners', '/partners']]), faqLD(PFAQ)] }) + header(R, 'partners', '#partner-form') + '\n<main id="top">\n' + body + '\n</main>\n' + footer(R) + scripts(R)]);
}

// services overview
{
  const R = '';
  const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Services']], eyebrow: 'Our services', h1: 'Expert guidance for every stage <span class="serif">of your degree.</span>', lead: 'Mentoring, tutoring and software training from specialists in your exact subject. You stay the author of your work; we help you make it the best it can be.', side: quoteForm() })}
${STATS}
<section class="sec services" style="padding-top:40px">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">All services</span><h2 class="split">Choose the support <span class="serif">you need.</span></h2></div>
      <p class="lead reveal">Every service is available in every subject we cover, at every level from undergraduate to PhD.</p>
    </div>
    <div class="svc-grid three">
      ${MAIN_SVC.map((o, i) => svcCard(R, o, i)).join('\n      ')}
    </div>
  </div>
</section>
${indiaBlock(R)}
${toolsBlock(R, null, true)}
${PROCESS}
${faq(GENERAL_FAQ)}
${cta(R)}`;
  pages.push(['services.html', head(R, 'Mentoring & Tutoring Services | EducationMent', 'Dissertation mentoring, research and writing coaching, data analysis and programming tutoring, engineering software training, live tutoring, viva coaching, plus final year project and PhD publication guidance in India.', { path: '/services', og: 'services', priority: 0.9, ld: [crumbLD([['Home', '/'], ['Services', '/services']]), faqLD(GENERAL_FAQ)] }) + header(R, 'services', '#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
}

// subjects overview
{
  const R = '';
  const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Subjects']], eyebrow: 'Subjects', h1: 'Specialists for <span class="serif">every discipline.</span>', lead: 'You learn from a mentor with a degree in your field, who knows its conventions, its sources and what examiners look for.', side: quoteForm() })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">Our subjects</span><h2 class="split">Find your <span class="serif">subject.</span></h2></div>
      <p class="lead reveal">These are our ten most popular subjects. We cover many more, so if yours isn't here, just ask.</p>
    </div>
    <div class="subj-grid reveal-group">
      ${SUBJECTS.map(s => `<a class="subj" href="subjects/${s.slug}.html"><span class="subj-bg" style="background-image:url('assets/img/subj-${s.slug}-sm.webp')" aria-hidden="true"></span><span class="emo">${ic(s.icon)}</span><div><h3>${esc(s.name)}</h3><ul>${s.topics.slice(0, 4).map(t => `<li>${esc(t)}</li>`).join('')}</ul></div><i class="go">${ARR}</i></a>`).join('\n      ')}
    </div>
    <div class="sub-foot reveal">
      <p>Don't see your subject? <b>We cover far more than these ten.</b> Ask us.</p>
      <a href="#quote" class="btn btn-dark">Check your subject <span class="arr">${ARR}</span></a>
    </div>
  </div>
</section>
${PROCESS}
${cta(R)}`;
  pages.push(['subjects.html', head(R, 'Subjects We Cover | EducationMent', 'Tutoring and mentoring in International Business Management, Computer Science, Medical, Mathematics, Finance, Sciences, Nursing, Law, Engineering and IT.', { path: '/subjects', og: 'subjects', priority: 0.9, ld: [crumbLD([['Home', '/'], ['Subjects', '/subjects']])] }) + header(R, 'subjects', '#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
}

// about
{
  const R = '';
  const side = `<div class="ph-card">
        <h3>EducationMent at a glance</h3>
        <div class="ph-stats">
          <div><b>5<em>+</em></b><span>Years of experience</span></div>
          <div><b>5k<em>+</em></b><span>Students mentored</span></div>
          <div><b>${ALL_TOOLS.length}<em>+</em></b><span>Tools & technologies covered</span></div>
          <div><b>8</b><span>Regions we operate in</span></div>
        </div>
      </div>`;
  const VAL = (k, h, p) => `<div class="incl tilt"><span class="ic">${ic(k)}</span><h3>${h}</h3><p>${p}</p></div>`;
  const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['About']], eyebrow: 'About EducationMent', h1: 'Five years of mentoring, <span class="serif">one student at a time.</span>', lead: 'We are a global team of subject specialists who teach, coach and mentor university students, so they can do their best work themselves.', side, ctas: false })}
${STATS}
<section class="sec" style="padding-top:40px">
  <div class="wrap split2">
    <div class="story">
      <span class="eyebrow">Our story</span>
      <h2 class="split" style="margin:18px 0 26px">Built on one simple <span class="serif">belief.</span></h2>
      <p class="reveal">EducationMent began with a simple belief: <b>every student deserves access to a true expert in their subject.</b> Someone who can explain it clearly, answer the hard questions and show them how it is done.</p>
      <p class="reveal">Over the last five years that belief has grown into a global team of specialists, supporting <b>more than 5,000 students</b> across the UK, USA, Australia, Dubai, New Zealand, Canada, Europe and India.</p>
      <p class="reveal">Today our mentors teach everything from research methods and academic writing to <b>${ALL_TOOLS.length}+ tools</b> like SPSS, Python, Power BI and SolidWorks. We measure success by what our students can do on their own afterwards.</p>
    </div>
    <div class="bigquote photo reveal" style="background-image:linear-gradient(10deg,rgba(5,15,39,.95) 25%,rgba(5,15,39,.2) 100%),url('assets/img/about-campus.webp')">
      <blockquote>Our standard has never changed: <span>we teach, you create.</span> Your work stays yours, and the skills stay with you.</blockquote>
      <cite>The EducationMent team</cite>
    </div>
  </div>
</section>
<section class="sec" style="background:#fff">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">What we stand for</span><h2 class="split">The values behind <span class="serif">every project.</span></h2></div>
      <p class="lead reveal">These principles guide how we hire mentors, plan sessions and look after every student who trusts us.</p>
    </div>
    <div class="incl-grid reveal-group">
      ${VAL('award', 'Expertise first', 'Every mentor holds a degree in the subject they teach, usually at Master\'s or PhD level.')}
      ${VAL('check', 'Plagiarism and AI free', 'Every explanation, example and piece of feedback comes from a real subject expert, never copied or generated by AI.')}
      ${VAL('shield', 'Integrity', 'Honest advice, guidance that respects your university\'s rules and complete confidentiality.')}
      ${VAL('clock', 'Built around you', 'Sessions planned around your deadlines, your time zone and your pace.')}
      ${VAL('chat', 'Always available', 'Real people on WhatsApp around the clock, in every time zone we serve.')}
      ${VAL('target', 'Skills that last', 'We measure success by how confident and capable you are when you work on your own.')}
    </div>
  </div>
</section>
<section class="sec global">
  <div class="wrap global-grid">
    <div>
      <span class="eyebrow">Global reach</span>
      <h2 class="split" style="margin-top:18px">One team. <span class="serif">Eight</span> regions. Every time zone.</h2>
      <p class="lead reveal">We know the marking criteria, referencing styles and academic expectations of universities in every region we serve.</p>
      <div class="regions-list reveal-group" id="regions">
        ${[['UK', 'United Kingdom', 'Harvard · OSCOLA'], ['US', 'United States', 'APA · MLA'], ['AU', 'Australia', 'APA · AGLC'], ['AE', 'Dubai', 'Harvard · APA'], ['NZ', 'New Zealand', 'APA'], ['CA', 'Canada', 'APA · Chicago'], ['EU', 'Europe', 'Harvard · IEEE'], ['IN', 'India', 'APA · IEEE']].map(([c, n, st], i) => `<div class="region" data-i="${i}"><span class="code">${c}</span><span class="rt"><b>${n}</b><small>${st}</small></span><i class="go">${ARR}</i></div>`).join('\n        ')}
      </div>
    </div>
    <div class="globe-wrap"><canvas id="globe" aria-label="Globe showing the eight regions EducationMent serves" role="img"></canvas><span class="globe-hint">Drag to spin · Select a region to fly there</span></div>
  </div>
</section>
${cta(R, 'Join thousands of students who <span class="serif">aim higher.</span>', 'contact.html#quote')}`;
  pages.push(['about.html', head(R, 'About EducationMent: Academic Mentors and Tutors', 'Five years and 5,000+ students mentored across eight regions. Meet the team of subject specialists behind EducationMent.', { path: '/about', og: 'about', priority: 0.7, ld: [crumbLD([['Home', '/'], ['About', '/about']])] }) + header(R, 'about', 'contact.html#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R, true)]);
}

// contact
{
  const R = '';
  const side = `<div class="ph-card ph-contact">
        <h3>Talk to a real person</h3>
        <a href="#"><span class="ci">${WA}</span><span><b>WhatsApp</b><small>Add your number here · fastest reply</small></span></a>
        <a href="#"><span class="ci">${ic('mail', 2)}</span><span><b>Email</b><small>Add your email address here</small></span></a>
        <a href="services/live-sessions.html"><span class="ci">${ic('video', 2)}</span><span><b>Book a live session</b><small>1:1 video call with a mentor</small></span></a>
        <div class="hours"><i></i>Online now · 24/7, every day of the year</div>
      </div>`;
  const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], ['Contact']], eyebrow: 'Contact us', h1: 'Let\'s talk about your <span class="serif">goals.</span>', lead: 'Book a free consultation or message us on WhatsApp. A real person replies within minutes, any time of day or night.', side, ctas: false })}
<section class="sec" id="quote" style="padding-top:80px">
  <div class="wrap contact-wrap">
    <form class="contact-form cf">
      <h2>Book a free consultation</h2>
      <p>Share your requirements, and a mentor will respond with a tailored plan and transparent pricing.</p>
      <div class="cf-grid">
        <div><label for="c-name">Your name</label><input id="c-name" name="name" type="text" autocomplete="name" placeholder="Full name"></div>
        <div><label for="c-wa">WhatsApp number</label><input id="c-wa" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="+44 7700 900123"></div>
        <div><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" placeholder="you@example.com"></div>
        <p class="f-hint full">WhatsApp or email is enough. We reply on whichever you give us.</p>
        <div><label for="c-svc">Service</label><select id="c-svc" name="service">${opts(SVC_OPTS, SERVICES[0].opt)}</select></div>
        <div><label for="c-sub">Subject</label><select id="c-sub" name="subject">${optsP(SUB_OPTS, '')}</select></div>
        <div><label for="c-level">Level</label><select id="c-level" name="level">${optsP(LEVEL_OPTS, '')}</select></div>
        <div><label for="c-country">Country</label><select id="c-country" name="country">${optsP(['United Kingdom', 'United States', 'Australia', 'Dubai', 'New Zealand', 'Canada', 'Europe', 'India', 'Other'], '')}</select></div>
        <div><label for="c-mode">Preferred format</label><select id="c-mode" name="format">${opts(['Live 1:1 sessions', 'Written feedback', 'Both', 'Not sure yet'], 'Live 1:1 sessions')}</select></div>
        <div><label for="c-date">Start by <span class="opt">(optional)</span></label><input id="c-date" name="deadline" type="date"></div>
        <div class="full"><label for="c-msg">Project details</label><textarea id="c-msg" name="message" placeholder="Your course, topic, tools and what you would like to learn or improve"></textarea></div>
        <div class="cf-drop cf-note full">${ic('upload', 2)}<span><b style="color:var(--ink)">Have a course outline, rubric or draft?</b><br>Send this form first, then share your files with your mentor on WhatsApp or by email reply.</span></div>
      </div>
      <div class="cf-foot">
        <small>Free first session · <b class="pai-t">Plagiarism & AI free</b> · 100% confidential</small>
        <button class="btn btn-primary" type="submit">Book a free consultation <span class="arr">${ARR}</span></button>
      </div>
    </form>
    <div class="side-stack">
      <div class="side-card dark"><h3>What happens next?</h3><p>Our coordinator reviews your goals, matches you with a specialist in your subject and sets up a free consultation. There is no obligation to go ahead.</p><div class="hours"><i></i>Typical reply in minutes</div></div>
      <div class="side-card"><h3>Every mentoring plan includes</h3><ul><li>A mentor matched to your subject</li><li>Live sessions and written feedback</li><li>Training in your course's software</li><li>Complete confidentiality</li><li>WhatsApp support 24/7</li></ul></div>
      <div class="side-card"><h3>Regions we serve</h3><p>UK · USA · Australia · Dubai · New Zealand · Canada · Europe · India</p></div>
    </div>
  </div>
</section>
${faq(GENERAL_FAQ)}`;
  pages.push(['contact.html', head(R, 'Contact Us | EducationMent', 'Book a free consultation with EducationMent, or talk to a mentor on WhatsApp 24/7, about tutoring, dissertation mentoring or software training.', { path: '/contact', og: 'contact', priority: 0.8, ld: [crumbLD([['Home', '/'], ['Contact', '/contact']]), faqLD(GENERAL_FAQ)] }) + header(R, 'contact', '#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
}

// legal drafts
const LEGAL_UPDATED = require('./content/legal.js').UPDATED;
function legal(file, title, intro, sections) {
  const R = '';
  const body = `${pageHero({ R, crumbs: [['Home', 'index.html'], [title]], eyebrow: 'Legal', h1: title, lead: intro, solo: true, ctas: false })}
<section class="sec legal-sec" style="padding-top:80px">
  <div class="wrap legal">
    <p class="updated">Last updated: ${LEGAL_UPDATED}</p>
    <nav class="legal-toc" aria-label="On this page"><b>On this page</b><ol>${sections.map(([h], i) => `<li><a href="#s${i + 1}">${h.replace(/^\d+\.\s*/, '')}</a></li>`).join('')}</ol></nav>
    ${sections.map(([h, ps], i) => `<h2 id="s${i + 1}">${h}</h2>${ps.map(p => Array.isArray(p) ? `<ul>${p.map(li => `<li>${li}</li>`).join('')}</ul>` : `<p>${p}</p>`).join('')}`).join('\n    ')}
  </div>
</section>`;
  const p = '/' + file.replace('.html', '');
  pages.push([file, head(R, `${title} | EducationMent`, intro, { path: p, priority: 0.3, ld: [crumbLD([['Home', '/'], [title, p]]), { '@context': 'https://schema.org', '@type': 'WebPage', name: title, url: SITE + p, dateModified: '2026-12-10', publisher: { '@id': SITE + '/#org' } }] }) + header(R, '', 'contact.html#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
}
const LEGAL = require('./content/legal.js');
LEGAL.PAGES.forEach(L => legal(L.file, L.title, L.intro, L.sections));

/* ======================= homepage: one time split + shared header/footer ======================= */
let home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const extra = fs.readFileSync(path.join(__dirname, 'pages.css'), 'utf8');
if (home.includes('<style>')) {
  const css = home.slice(home.indexOf('<style>') + 7, home.indexOf('</style>'));
  W('assets/site.css', css.trim() + '\n' + extra);
  home = home.slice(0, home.indexOf('<style>')) + '<link rel="stylesheet" href="assets/site.css">' + home.slice(home.indexOf('</style>') + 8);
  console.log('moved homepage CSS to assets/site.css');
} else {
  // keep site.css in sync with pages.css: replace everything after the marker
  const cssPath = path.join(ROOT, 'assets/site.css');
  let css = fs.readFileSync(cssPath, 'utf8');
  const mark = '/* =================== shared inner page components';
  css = css.slice(0, css.indexOf(mark) >= 0 ? css.indexOf(mark) : css.length).trimEnd() + '\n' + extra.trimStart();
  fs.writeFileSync(cssPath, css);
}
// homepage inline script -> shared file
const inline = home.lastIndexOf('<script>\n');
if (inline > -1) { home = home.slice(0, inline) + '<script src="assets/site.js"></script>\n</body>\n</html>\n'; console.log('moved homepage JS to assets/site.js'); }
// first run: wrap header/footer in markers
if (!home.includes('<!--HEADER-->')) {
  const a = home.indexOf('<div class="progress"'), b = home.indexOf('<main id="top">');
  home = home.slice(0, a) + '<!--HEADER--><!--/HEADER-->\n\n' + home.slice(b);
  const c = home.indexOf('<footer>'), d = home.indexOf('<div class="toast" id="toast"></div>') + '<div class="toast" id="toast"></div>'.length;
  home = home.slice(0, c) + '<!--FOOTER--><!--/FOOTER-->' + home.slice(d);
}
home = home.replace(/<!--HEADER-->[\s\S]*?<!--\/HEADER-->/, header('', '', '#quote'));
home = home.replace(/<!--FOOTER-->[\s\S]*?<!--\/FOOTER-->/, footer(''));
home = home.split('href="index.html#process"').join('href="#process"').split('href="index.html#why"').join('href="#why"');
// homepage: link service cards and subject tiles to their pages, wire form names
SERVICES.forEach(s => {
  const re = new RegExp(`(<h3>${esc(s.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h3>[\\s\\S]*?<a class="more" href=")#quote(")`);
  home = home.replace(re, `$1services/${s.slug}.html$2`);
});
SUBJECTS.forEach(s => {
  const re = new RegExp(`<div class="sub">(<span class="emo">[\\s\\S]*?<h3>${esc(s.name)}</h3>[\\s\\S]*?</ul>)</div>`);
  home = home.replace(re, `<a class="sub" href="subjects/${s.slug}.html">$1</a>`);
});
// homepage photos: subject tile hover images and one wide image band
SUBJECTS.forEach(s => {
  const open = `<a class="sub" href="subjects/${s.slug}.html">`;
  if (home.includes(open) && !home.includes(`subj-${s.slug}-sm.webp`)) home = home.replace(open, `${open}<span class="sub-bg" style="background-image:url('assets/img/subj-${s.slug}-sm.webp')" aria-hidden="true"></span>`);
});
home = home.replace(/<section class="photo-band">[\s\S]*?<\/section>\s*/, '');
{
  home = home.replace('<!-- ================= PROCESS ================= -->', photoBand('assets/img/home-library.webp', 'Real research. Real sources. <span class="serif">Real experts.</span>', ['30+ subjects', '8 regions', 'Plagiarism & AI free']) + '\n\n<!-- ================= PROCESS ================= -->');
}
// homepage quote form: requirements box above the submit button
if (!home.includes('name="brief"')) {
  home = home.replace('<button class="btn btn-primary" type="submit">Book a free consultation', BRIEF_FIELD.replace('<label>', '<label for="f-brief">').replace('<textarea ', '<textarea id="f-brief" ') + '\n        <button class="btn btn-primary" type="submit">Book a free consultation');
}
home = home.replace('<select id="f-svc">', '<select id="f-svc" name="service">').replace('<select id="f-sub">', '<select id="f-sub" name="subject">');
home = home.replace(/<form class="quote" onsubmit="[^"]*">/, '<form class="quote">');
home = home.replace('<canvas id="ctaCanvas" aria-hidden="true">', '<canvas class="cta-lines" aria-hidden="true">');
// homepage form fields: names used by validation and autofill
home = home.replace('<input id="f-wa" type="text"', '<input id="f-wa" name="contact" type="text" autocomplete="email"');
home = home.replace('<input id="f-date" type="date">', '<input id="f-date" name="deadline" type="date">');
home = home.replace('<input id="f-words" type="number" placeholder="e.g. 3000" min="0">', '<input id="f-words" name="words" type="number" inputmode="numeric" placeholder="e.g. 3000" min="1">');

/* ======================= homepage sections (rebuilt from data on every run) ======================= */
const SEC = n => '<!-- ================= ' + n + ' ================= -->';
function swapSection(name, html) {
  const a = home.indexOf(SEC(name)); if (a < 0) throw new Error('homepage section not found: ' + name);
  let z = home.indexOf('<!-- =================', a + 10); const m = home.indexOf('</main>', a);
  if (z < 0 || m < z) z = m;
  home = home.slice(0, a) + SEC(name) + '\n' + html.trim() + '\n\n' + home.slice(z);
}
const HOME_FAQ = [
  GENERAL_FAQ[0], GENERAL_FAQ[1],
  ['What are live sessions?', 'Live sessions are 1:1 video calls with a subject mentor. Use them to understand a difficult topic, get feedback on your own draft, learn a piece of software or prepare for an exam or viva.'],
  ['Which software and tools do you teach?', 'More than ' + ALL_TOOLS.length + ', including SPSS, R, Python, Power BI, Tableau, Excel, Java, React, Node.js, MySQL, MongoDB, Cisco, Kali Linux, SolidWorks, CATIA, AutoCAD, ANSYS and MATLAB.'],
  ['Do you support students at Indian universities?', 'Yes. We run dedicated final year project mentoring for B.Tech, BE, BCA, MCA, M.Tech, MBA and M.Sc students, and research and publication guidance for PhD scholars.'],
  GENERAL_FAQ[2], GENERAL_FAQ[3],
];
{
  // hero copy
  home = home.replace(/<span class="line"><span>Academic work,<\/span><\/span>\s*<span class="line"><span>done to a<\/span><\/span>\s*<span class="line"><span><span class="serif">distinction(<svg[\s\S]*?<\/svg>)<\/span> standard\.<\/span><\/span>/,
    '<span class="line"><span>Learn from experts.</span></span>\n        <span class="line"><span>Do your own</span></span>\n        <span class="line"><span><span class="serif">best$1</span> work.</span></span>');
  home = home.replace(/<p class="lead h-fade">[\s\S]*?<\/p>/, '<p class="lead h-fade">1:1 help for assignments, dissertations, final year projects, DBA and PhD research, with ' + K('tutoring') + ' available in <b>30+ subjects</b>, ' + K('training') + ' in ' + ALL_TOOLS.length + '+ software tools and career prep. ' + PAI + ' support for work you can proudly call your own.</p>');
  home = home.replace(/(<div class="hero-ctas h-fade">\s*<a href="#quote" class="btn btn-primary magnetic">)[^<]*/, '$1Book a free consultation ');
  // hero filter: visitors pick their level and subject; the site then shows the services and subjects that fit them
  { const lv = LEVEL_OPTS.filter(o => o !== 'Other'), so = SUBJECTS.map(x => [x.slug, x.name]);
    const pf = '<form class="pfilter h-fade" data-pfilter aria-label="Show help for your course"><span class="pf-lbl">Show me help for</span><label class="pf-sel"><span class="sr-only">Your level</span><select name="level"><option value="">My level</option>' + lv.map(o => '<option>' + esc(o) + '</option>').join('') + '<option value="other">Something else</option></select></label><label class="pf-sel"><span class="sr-only">Your subject</span><select name="subject"><option value="">My subject</option>' + so.map(([v, n]) => '<option value="' + v + '">' + esc(n) + '</option>').join('') + '<option value="other">My subject is not listed</option></select></label><button class="pf-go" type="submit">Show my help <span class="arr">' + ARR + '</span></button><p class="pf-on" hidden><span class="pf-txt"></span><button type="button" class="pf-clear">Clear</button></p></form>';
    if (/<form class="pfilter[\s\S]*?<\/form>/.test(home)) home = home.replace(/<form class="pfilter[\s\S]*?<\/form>/, () => pf);
    else home = home.replace(/(<div class="hero-ctas h-fade">[\s\S]*?<\/div>)(\s*<div class="hero-proof h-fade">)/, '$1\n      ' + pf + '$2'); }
  home = home.replace(/<div class="hero-proof h-fade">[\s\S]*?<\/div>\s*<\/div>\s*<div class="hero-visual"/, '<div class="hero-proof h-fade">\n        <div><b>5k<em>+</em></b><span>Students mentored</span></div>\n        <div><b>' + ALL_TOOLS.length + '<em>+</em></b><span>Tools & technologies covered</span></div>\n        <div><b>24<em>/7</em></b><span>WhatsApp support</span></div>\n      </div>\n    </div>\n    <div class="hero-visual"');
  // client change 19: no "Integrity first" floating card over the form
  home = home.replace(/\s*<div class="float-card fc-human">[\s\S]*?<\/div>\s*<\/div>/, '');
  home = home.replace(/<form class="quote"[\s\S]*?<\/form>/, quoteForm().replace(' id="quote"', '').replace(/\n {8}/g, '\n        '));
  home = home.replace('<span class="lbl">Your project <em>On track</em></span><strong id="stage">Brief reviewed</strong>', '<span class="lbl">Your progress <em>On track</em></span><strong id="stage">Goals mapped</strong>');
  home = home.split(encodeURIComponent("Hi EducationMent, I'd like a quote for my assignment.").replace(/'/g, "'")).join(encodeURIComponent(WA_TEXT));

  swapSection('STATS', STATS);
  home = home.replace(/\d+\+ tools, taught by/g, ALL_TOOLS.length + '+ tools, taught by');
  // "Your plan": shown under the hero once a visitor picks a level or subject. The data is inlined here;
  // the script builds the panel from it, and every link is checked to exist at build time.
  { const ROOTDIR = path.join(__dirname, '..');
    const must = u => { if (!fs.existsSync(path.join(ROOTDIR, u))) throw new Error('plan link missing: ' + u); return u; };
    const TL = Object.fromEntries(ALL_TOOLS.map(([k, l]) => [k, [l, LOGO_BADGE[k] ? '' : 'assets/img/tools/' + k + '.' + (LOGO_EXT[k] || 'svg')]]));
    const SUB = {
      'international-business-management': { tools: ['excel', 'spss', 'powerbi', 'tableau'], more: ['topics/business-management-dissertation-topics.html', 'topics/marketing-dissertation-topics.html', 'topics/hrm-dissertation-topics.html'] },
      'computer-science': { tools: ['python', 'java', 'react', 'mysql'], more: ['tutors/coding-tutor.html', 'tutors/python-tutor.html', 'topics/computer-science-dissertation-topics.html'] },
      'medical': { tools: ['spss', 'rstudio', 'excel', 'jamovi'], more: ['tutors/statistics-tutor.html', 'guides/spss-data-analysis.html', 'guides/thematic-analysis.html'] },
      'mathematics': { tools: ['matlab', 'python', 'rstudio', 'excel'], more: ['tutors/math-tutor.html', 'tutors/statistics-tutor.html', 'courses/matlab-course.html'] },
      'finance': { tools: ['excel', 'eviews', 'python', 'powerbi'], more: ['tutors/finance-tutor.html', 'tutors/economics-tutor.html', 'topics/finance-dissertation-topics.html'] },
      'sciences': { tools: ['rstudio', 'spss', 'python', 'matlab'], more: ['tutors/chemistry-tutor.html', 'tutors/physics-tutor.html', 'tutors/statistics-tutor.html'] },
      'nursing': { tools: ['spss', 'excel', 'jamovi'], more: ['tutors/nursing-tutor.html', 'topics/nursing-dissertation-topics.html', 'guides/reflective-essay.html'] },
      'law': { tools: [], more: ['tutors/law-tutor.html', 'topics/law-dissertation-topics.html', 'guides/harvard-referencing.html'] },
      'engineering': { tools: ['autocad', 'solidworks', 'matlab', 'ansys'], more: ['courses/autocad-course.html', 'courses/solidworks-course.html', 'topics/mechanical-final-year-project-ideas.html'] },
      'it': { tools: ['python', 'mysql', 'cisco', 'ubuntu'], more: ['tutors/coding-tutor.html', 'courses/cybersecurity-course.html', 'courses/sql-course.html'] },
    };
    const LV = {
      'Diploma or college course': ['first-university-assignment', 'harvard-referencing', 'reflective-essay', 'ats-friendly-resume'],
      'Undergraduate': ['first-university-assignment', 'harvard-referencing', 'how-to-write-a-research-paper', 'reflective-essay'],
      "Master's / MBA": ['how-to-write-a-dissertation', 'masters-dissertation-timeline', 'how-to-write-a-literature-review', 'dissertation-methodology'],
      'PhD': ['how-to-write-a-research-proposal', 'scopus-indexed-journals', 'thematic-analysis', 'viva-questions'],
      'DBA': ['how-to-write-a-research-proposal', 'dissertation-methodology', 'thematic-analysis', 'viva-questions'],
      'B.Tech / BE / BCA': ['final-year-project-ideas', 'viva-questions', 'ats-friendly-resume', 'interview-preparation'],
      'MCA / M.Tech': ['final-year-project-ideas', 'interview-preparation', 'ats-friendly-resume', 'statement-of-purpose'],
      'Working professional': ['ats-friendly-resume', 'interview-preparation', 'spss-data-analysis', 'statement-of-purpose'],
    };
    const strip = t => String(t).replace(/[\u0001\u0002]/g, '');
    const titleOf = u => { const h = fs.readFileSync(path.join(ROOTDIR, u), 'utf8').match(/<h1[^>]*>([\s\S]*?)<\/h1>/); if (!h) throw new Error('plan: no h1 in ' + u); return h[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/&amp;/g, '&').trim().replace(/\.$/, ''); };
    const link = u => [titleOf(must(u)), u];
    const data = {
      wa: WA_NUM,
      svc: Object.fromEntries(SERVICES.map(v => [v.slug, [v.name, must('services/' + v.slug + '.html'), v.short || '', ic(v.icon || 'cap')]])),
      sub: Object.fromEntries(SUBJECTS.map(x => { const m = SUB[x.slug]; if (!m) throw new Error('plan: no data for ' + x.slug); return [x.slug, { n: x.name, u: must('subjects/' + x.slug + '.html'), img: 'assets/img/subj-' + x.slug + '-sm.webp', mods: ((SUBJ_DETAIL[x.slug] || {}).modules || []).slice(0, 5).map(strip), tools: m.tools.filter(k => TL[k]).map(k => TL[k]), more: m.more.map(link) }]; })),
      lv: Object.fromEntries(Object.entries(LV).map(([k, g]) => [k, g.map(x => link('guides/' + x + '.html'))])),
    };
    home = home.replace('<section class="stats">', '<section class="sec pf-plan" id="pf-plan" hidden aria-live="polite"><div class="wrap" data-plan></div><script type="application/json" id="pf-data">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script></section>\n<section class="stats">'); }

  const feat = MAIN_SVC[0];
  // the DBA card shares its page photo with Research Proposal; give it a different one on the homepage only
  const photo = s => { const im = s.slug === 'dba-research-help' ? 'svc-case-studies' : s.img; const sm = 'assets/img/' + im + '-sm.webp'; return fs.existsSync(path.join(ROOT, sm)) ? sm : 'assets/img/' + im + '.webp'; };
  const card = (s, i) => '<article class="svc tilt has-photo">\n        <span class="svc-photo" style="background-image:url(\'' + photo(s) + '\')" aria-hidden="true"></span>\n        <span class="idx">' + String(i + 1).padStart(2, '0') + '</span>' + (s.live ? '\n        <span class="live-pill">LIVE</span>' : '') + '\n        <span class="ic">' + ic(s.icon) + '</span>\n        <h3>' + esc(s.name) + '</h3>\n        <p>' + esc(s.short) + '</p>\n        <a class="more" href="services/' + s.slug + '.html">' + (s.live ? 'Book a session' : 'Learn more') + '<span class="sr-only"> about ' + esc(s.name) + '</span> <i>' + ARR + '</i></a>\n      </article>';
  swapSection('SERVICES', '<section class="sec services" id="services" style="background:var(--paper)">\n  <div class="wrap">\n    <div class="sec-head">\n      <div><span class="eyebrow">What we do</span><h2 class="split">Expert guidance for <span class="serif">every</span> stage of your degree.</h2></div>\n      <p class="lead reveal">Mentoring, tutoring and software training from a specialist in your exact subject. You stay the author of your work; we help you make it the best it can be.</p>\n    </div>\n    <div class="svc-grid">\n      <article class="svc feature tilt">\n        <span class="idx">01</span>\n        <span class="ic">' + ic(feat.icon) + '</span>\n        <h3>' + esc(feat.name) + '</h3>\n        <p>A mentor with a PhD or Master\'s in your field guides you from proposal to viva: shaping your question and method, training you in your analysis software and giving detailed feedback on every chapter you write.</p>\n        <ul class="chapters" aria-hidden="true">\n          <li class="ok"><i></i>Research question agreed<small>Done</small></li>\n          <li class="ok"><i></i>Literature map reviewed<small>Done</small></li>\n          <li class="ok"><i></i>Methodology session<small>Done</small></li>\n          <li class="now"><i></i>SPSS analysis training<small>This week</small></li>\n          <li><i></i>Mock viva<small>Next</small></li>\n        </ul>\n        <div class="tags"><span>Undergraduate</span><span>Master\'s</span><span>PhD</span><span>Viva prep</span></div>\n        <a class="more" href="services/' + feat.slug + '.html" style="margin-top:26px">Meet your mentor <i>' + ARR + '</i></a>\n      </article>\n      ' + MAIN_SVC.slice(1).map((s, i) => card(s, i + 1)).join('\n      ') + '\n    </div>\n  </div>\n</section>\n\n' + indiaBlock(''));

  // 'Our standard' line now lives in the Why us intro; drop its own section
  { const m = SEC('STATEMENT'), a = home.indexOf(m); if (a >= 0) { const s = home.indexOf('<section class="statement"', a); if (s > -1 && home.slice(a + m.length, s).trim() === '') { const z = home.indexOf('</section>', s) + '</section>'.length; home = home.slice(0, a + m.length) + '\n' + home.slice(z).replace(/^\s*\n/, '\n'); } } }

  swapSection('PROCESS', PROCESS);
  // client change 10: more modules under every discipline
  // subjects: one large card at a time; each slides over the last while a sticky index tracks the current one
  { const N = SUBJECTS.length, pad = n => String(n).padStart(2, '0');
    const idx = SUBJECTS.map((x, i) => '<li><a href="subjects/' + x.slug + '.html" data-i="' + i + '"><span>' + pad(i + 1) + '</span>' + esc(x.name) + '</a></li>').join('');
    const cards = SUBJECTS.map((x, i) => { const m = SUBJ_DETAIL[x.slug].modules, lead = SUBJ_DETAIL[x.slug].lead.replace(/[\u0001\u0002]/g, ''); return '<article class="bcard" id="subj-' + x.slug + '" style="--i:' + i + '" data-subj="' + x.slug + '"><a class="bcard-img" href="subjects/' + x.slug + '.html" tabindex="-1" aria-hidden="true"><span class="bcard-ph" style="background-image:url(\'assets/img/subj-' + x.slug + '.webp\')"></span><span class="emo">' + ic(x.icon) + '</span></a><div class="bcard-body"><span class="bcard-n">' + pad(i + 1) + ' <i>/ ' + pad(N) + '</i></span><h3><a href="subjects/' + x.slug + '.html">' + esc(x.name) + '</a></h3><p>' + esc(lead) + '</p><ul>' + m.slice(0, 7).map(t => '<li>' + esc(t) + '</li>').join('') + '<li class="more"><span class="n-d">+' + (m.length - 7) + '</span><span class="n-m">+' + (m.length - 4) + '</span> more modules</li>' + '</ul><a class="btn btn-dark bcard-go" href="subjects/' + x.slug + '.html">Explore this subject <span class="arr">' + ARR + '</span></a></div></article>'; }).join('\n        ');
    swapSection('SUBJECTS', '<section class="sec subjects" id="subjects">\n  <div class="wrap">\n    <div class="sec-head">\n      <div><span class="eyebrow">Subjects</span><h2 class="split">Specialists for <span class="serif">every</span> discipline.</h2></div>\n      <p class="lead reveal">30+ subjects and hundreds of modules, each with a mentor who holds a degree in the field and knows what examiners look for.</p>\n    </div>\n    <div class="sstack">\n      <nav class="sstack-idx" aria-label="Subjects"><b class="sstack-count"><span>01</span> / ' + pad(N) + '</b><ol>' + idx + '</ol></nav>\n      <div class="sstack-cards">\n        ' + cards + '\n      </div>\n    </div>\n    <div class="sub-foot reveal">\n      <p>Don\'t see your subject? <b>We cover 30+ subjects, including DBA research.</b> Ask us.</p>\n      <a href="#quote" class="btn btn-dark">Check your subject <span class="arr">' + ARR + '</span></a>\n    </div>\n  </div>\n</section>'); }
  home = home.replace("<p class=\"lead reveal\">Your work is only ever handled by an expert with a degree in your field, who knows its conventions, its sources and what examiners look for.</p>", "<p class=\"lead reveal\">You learn from a mentor with a degree in your field, who knows its conventions, its sources and what examiners look for.</p>");

  // a drawn 1:1 session: shared screen with a chart and margin notes, two call tiles, controls. No faces or names.
  const SESSION = '<div class="why-item wide session" aria-hidden="true"><div class="ss-top"><span class="ss-live"><i></i>Live · 1:1</span><span class="ss-dots"><i></i><i></i><i></i></span></div><div class="ss-body"><div class="ss-screen"><div class="ss-chart">' + [38, 62, 48, 80, 56, 92, 70].map((h, i) => '<i style="height:' + h + '%"' + (i === 5 ? ' class="on"' : '') + '></i>').join('') + '</div><div class="ss-note"><b></b><i></i><i style="width:58%"></i></div><div class="ss-cursor">' + ic('edit') + '</div></div><div class="ss-side"><div class="ss-tile"><span>' + ic('award') + '</span><small>Mentor</small></div><div class="ss-tile you"><span>' + ic('users') + '</span><small>You</small></div></div></div><div class="ss-bar"><span>' + ic('chat') + '</span><span>' + ic('video') + '</span><span class="on">' + ic('monitor') + '</span><span class="end">' + ic('edit') + '</span></div></div>';
  const seal = (home.match(/<svg class="seal"[\s\S]*?<\/svg>/) || [''])[0].split('PASS GUARANTEE').join('INTEGRITY FIRST');
  const why = (k, h, p) => '<div class="why-item"><span class="ic">' + ic(k) + '</span><h3>' + h + '</h3><p>' + p + '</p></div>';
  swapSection('WHY', '<section class="sec why" id="why">\n  <div class="wrap why-grid">\n    <div class="why-left">\n      <span class="eyebrow">Why EducationMent</span>\n      <h2 class="split" style="margin-top:18px">Mentoring you can <span class="serif">trust,</span> by design.</h2>\n      <p class="lead reveal">Students and parents choose us because we are clear about what we do, and what we never do. Five years, thousands of students across eight regions, and one standard we never lower: <b class="acc-line">we teach, you create.</b></p>\n      <div class="guarantee reveal">\n        ' + seal + '\n        <h3>Our integrity promise</h3>\n        <p>We promise ' + PAI + ' help and ' + K('tutoring') + ', tailored exactly to your requirements, so everything you hand in is genuinely yours.</p>\n      </div>\n    </div>\n    <div class="why-list reveal-group">\n      ' + SESSION + '\n      ' + [
    why('award', 'Real specialists', 'Mentors with Master\'s and PhD degrees, matched to your exact subject and level.'),
    why('video', 'Live and 1:1', 'Screen shared sessions where you learn by doing, at a time that suits your time zone.'),
    why('monitor', ALL_TOOLS.length + '+ tools', 'From SPSS and Python to SolidWorks and Cisco, taught by people who use them every day.'),
    why('shield', 'Strictly confidential', 'Your identity, files and conversations stay private and are never shared.'),
    why('edit', 'Feedback that teaches', 'Detailed comments on your own drafts and code, with clear next steps.'),
    why('chat', '24/7 support', 'Real people on WhatsApp around the clock, in every time zone we serve.'),
  ].join('\n      ') + '\n      <div class="why-item wide">\n        <span class="ic">' + ic('check') + '</span>\n        <table class="compare">\n          <thead><tr><th scope="row"></th><th scope="col">EducationMent</th><th scope="col">Typical sites</th></tr></thead>\n          <tbody>\n            <tr><th scope="row">Mentor in your subject</th><td>Always</td><td>Generalists</td></tr>\n            <tr><th scope="row">Live 1:1 teaching</th><td>Included</td><td>Rarely</td></tr>\n            <tr><th scope="row">You stay the author</th><td>Always</td><td>Not always</td></tr>\n            <tr><th scope="row">Direct WhatsApp access</th><td>24/7</td><td>Ticket queues</td></tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n</section>');

  swapSection('FAQ', faq(HOME_FAQ).replace('<a href="#" class="btn btn-dark', '<a href="' + WA_URL + '" target="_blank" rel="noopener" class="btn btn-dark'));
  swapSection('CTA', cta('').replace(' style="padding-top:clamp(90px,10vw,130px)"', '').replace('<a href="#" class="btn btn-ghost', '<a href="' + WA_URL + '" target="_blank" rel="noopener" class="btn btn-ghost'));
}
// homepage head (SEO, social, structured data) and self hosted scripts, regenerated on every build
const homeFaq = [...home.matchAll(/<div class="qa[^"]*"><button>([\s\S]*?)<i><\/i><\/button><div class="a"><p>([\s\S]*?)<\/p>/g)].map(m => [m[1], m[2]]);
let bodyRest = home.slice(home.indexOf('<body>') + 6).replace(/^\s*<a class="skip"[^>]*>[^<]*<\/a>\s*/, '\n');
bodyRest = bodyRest.slice(0, bodyRest.indexOf('<script src=')).trimEnd() + '\n' + scripts('');
home = head('', 'EducationMent | Academic Mentoring, Tutoring & Software Training',
  `Dissertation mentoring, writing coaching and hands on training in ${ALL_TOOLS.length}+ tools, from SPSS and Python to SolidWorks, with subject specialists. Final year project and PhD publication guidance for Indian universities.`,
  { path: '/', og: 'default', priority: 1.0, home: true, ld: [WEBSITE_LD, faqLD(homeFaq)] }) + bodyRest.replace(/^\n+/, '');
fs.writeFileSync(path.join(ROOT, 'index.html'), sizeImages(dewords(finalize(home), 'index.html')));

/* ======================= 404 page (served by Vercel for any unknown address) ======================= */
{
  const R = '/';
  const body = `${pageHero({ R, crumbs: [['Home', '/index.html'], ['Page not found']], eyebrow: 'Error 404', h1: 'This page has <span class="serif">moved on.</span>', lead: 'The page you were looking for does not exist or has moved. Here are the most useful places to go next.', solo: true, ctas: false })}
<section class="sec nf">
  <div class="wrap">
    <div class="nf-actions reveal">
      <a href="/index.html" class="btn btn-dark magnetic">Back to the homepage <span class="arr">${ARR}</span></a>
      <a href="/contact.html#quote" class="btn btn-primary magnetic">Book a free consultation <span class="arr">${ARR}</span></a>
    </div>
    <h2 class="nf-h">Popular services</h2>
    <div class="chips reveal-group"><a href="/tools.html">${ic('monitor')}Tools & technologies covered</a>${SERVICES.map(s => `<a href="/services/${s.slug}.html">${ic(s.icon)}${esc(s.menu)}</a>`).join('')}</div>
    <h2 class="nf-h">Subjects</h2>
    <div class="chips reveal-group">${SUBJECTS.map(s => `<a href="/subjects/${s.slug}.html">${ic(s.icon)}${esc(s.name)}</a>`).join('')}</div>
  </div>
</section>`;
  pages.push(['404.html', head(R, 'Page not found | EducationMent', 'The page you were looking for does not exist or has moved. Find EducationMent services, subjects, guides and contact details here.', { path: '/404', noindex: true }) + header(R, '', '/contact.html#quote') + `\n<main id="top">\n${body}\n</main>\n` + footer(R) + scripts(R)]);
}

require('./seo-pages.js')({ pages, head, header, footer, scripts, pageHero, quoteForm, faq, cta, ic, esc, ARR, WA, STATS, PROCESS, SERVICES, SUBJECTS,
  GENERAL_FAQ, crumbLD, faqLD, serviceLD, svcCard, toolTile, TOOLS_OPT, SITE, GUIDES, TUTORS, COURSES, COUNTRIES, guideCard, shortTitle, opts });
pages.forEach(([f, html]) => W(f, sizeImages(html)));
console.log('wrote', pages.length, 'pages');

/* ======================= sitemap, robots, llms.txt, web manifest ======================= */
const today = new Date().toISOString().slice(0, 10);
const urls = [...new Map(SITEMAP.map(([p, pr]) => [p, pr])).entries()].sort((a, b) => b[1] - a[1]);
W('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, pr]) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`);
W('robots.txt', `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
W('llms.txt', `# EducationMent

> EducationMent provides academic mentoring, tutoring and software training for university students. Subject specialists coach students through dissertations, research and writing, and teach ${ALL_TOOLS.length}+ tools from SPSS and Python to SolidWorks. Students are served in the United Kingdom, United States, Australia, Dubai (UAE), New Zealand, Canada, Europe and India, with dedicated final year project and PhD publication programmes for Indian universities.

Key facts:

* 5,000+ students mentored over the last 5 years
* Live 1:1 sessions, written feedback on students' own drafts, and hands on software training
* Students always produce and submit their own work; EducationMent does not write assignments, theses or papers for submission
* First consultation free
* Support on WhatsApp 24/7

## Services

${SERVICES.map(s => `* [${s.name}](${SITE}/services/${s.slug}): ${strip(s.short)}`).join('\n')}

## Subjects

${SUBJECTS.map(s => `* [${s.disp || s.name}](${SITE}/subjects/${s.slug}): ${s.topics.slice(0, 4).join(', ')} and more`).join('\n')}

## Free guides

${GUIDES.map(g => `* [${shortTitle(g)}](${SITE}/guides/${g.slug}): ${g.lead.split('. ')[0].replace(/\.$/, '')}`).join('\n')}

## Online tutors

${TUTORS.map(t => `* [Online ${t.name.toLowerCase()}](${SITE}/tutors/${t.slug}): ${t.topics.slice(0, 4).join(', ')} and more`).join('\n')}

## Software courses

${COURSES.map(c => `* [${c.name} course](${SITE}/courses/${c.slug}): ${c.modules.map(m => m[0]).slice(0, 4).join(', ')}`).join('\n')}

## Free tools, templates and topic ideas

* [Free student tools](${SITE}/student-tools): CGPA to percentage converter, SGPA to CGPA calculator, UK degree classification calculator, WAM and GPA calculator (Australia), Harvard and APA reference generator, dissertation timeline planner, word count to pages converter
* [Free topic finder](${SITE}/topic-finder): a mentor sends 3 tailored dissertation, thesis or final year project topic ideas, free, usually within 24 hours
* [Free PDF starter kits](${SITE}/free-kits): Dissertation Starter Kit, Final Year Project Kit with 100 viva questions, Study Abroad SOP and CV Pack
* [Free Word templates](${SITE}/templates): dissertation template, research proposal template, literature review matrix, ATS friendly CV template
* [Dissertation topics and final year project ideas](${SITE}/topics): business, marketing, HRM, finance, nursing, psychology, education, law, computer science, and CSE, ECE, mechanical and civil engineering project ideas

## Locations

* [Universities and colleges](${SITE}/universities): independent coaching for students at universities and colleges across the UK, Canada, Australia, USA, UAE and New Zealand (not affiliated)
* [All locations](${SITE}/locations): every country and city we serve, all online
${COUNTRIES.map(k => `* [${k.name}](${SITE}/locations/${k.slug}): ${k.title}`).join('\n')}

## Company

* [About EducationMent](${SITE}/about): story, values and the regions served
* [Tools & technologies covered](${SITE}/tools): every software package and technology, grouped by field
* [Become a mentor](${SITE}/become-a-mentor): online tutoring jobs for subject experts, researchers and software trainers; teaching and feedback only, never writing students' work
* [Become a partner](${SITE}/partners): partnerships for education consultants, international student offices, support centres and colleges
* [Contact](${SITE}/contact): book a free consultation or message the team
* [Privacy policy](${SITE}/privacy)
* [Terms and conditions](${SITE}/terms)

## Contact

* WhatsApp: ${WA_DISPLAY} (https://wa.me/${WA_NUM})
* Email: ${EMAIL}
`);
W('site.webmanifest', JSON.stringify({
  name: 'EducationMent', short_name: 'EducationMent', description: 'Academic mentoring, tutoring and software training for university students.',
  start_url: '/', display: 'standalone', background_color: '#050F27', theme_color: '#050F27',
  icons: [{ src: '/assets/icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }],
}, null, 2) + '\n');
console.log('wrote sitemap.xml (' + urls.length + ' urls), robots.txt, llms.txt, site.webmanifest');

/* ======================= social preview images + app icons (run: node build/build.js --og) ======================= */
if (process.argv.includes('--og')) (async () => {
  const LB = process.env.OG_LIBS || path.join(ROOT, '../educationment-logos/final/build/node_modules');
  const sharp = require(path.join(LB, 'sharp'));
  const opentype = require(path.join(LB, 'opentype.js'));
  const FD = path.join(LB, '@fontsource/plus-jakarta-sans/files');
  const loadFont = f => { const b = fs.readFileSync(path.join(FD, f)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
  const F800 = loadFont('plus-jakarta-sans-latin-800-normal.woff');
  const F700 = loadFont('plus-jakarta-sans-latin-700-normal.woff');
  const rd = p => fs.readFileSync(path.join(ROOT, p));
  const wr = (p, b) => { fs.mkdirSync(path.dirname(path.join(ROOT, p)), { recursive: true }); fs.writeFileSync(path.join(ROOT, p), b); };
  const W0 = 1200, H0 = 630;
  const wrap = (text, font, size, max) => { const out = []; let line = ''; for (const w of text.split(' ')) { const t = line ? line + ' ' + w : w; if (font.getAdvanceWidth(t, size) > max && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
  const textPath = (str, font, x, y, size, fill, track = 0) => { if (!track) return `<path d="${font.getPath(str, x, y, size).toPathData(2)}" fill="${fill}"/>`; let d = '', cx = x; for (const ch of str) { d += font.getPath(ch, cx, y, size).toPathData(2); cx += font.getAdvanceWidth(ch, size) + track; } return `<path d="${d}" fill="${fill}"/>`; };
  const logo = await sharp(rd('assets/educationment-logo-horizontal-reversed.svg'), { density: 300 }).resize({ height: 92 }).png().toBuffer();
  // same word rules as the pages, so the cards match the client's wording; & goes through as an entity
  const T = t => dewords(t.replace(/&/g, '&amp;'), 'og').replace(/&amp;/g, '&');
  async function card(name, eyebrow, title, photo, cta = 'Free consultation') {
    eyebrow = T(eyebrow); title = T(title);
    const bw = Math.round(F700.getAdvanceWidth(cta, 22) + 68);
    let size = 70, lines = wrap(title, F800, size, 760);
    while (lines.length > 3 && size > 50) { size -= 4; lines = wrap(title, F800, size, 760); }
    const lh = size * 1.08, top = 330 - (lines.length * lh) / 2 + size * 0.8;
    let dots = ''; for (let x = 20; x < W0; x += 34) for (let y = 20; y < H0; y += 34) dots += `<circle cx="${x}" cy="${y}" r="1.2" fill="rgba(160,190,240,0.12)"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W0}" height="${H0}">
      <defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0.38" stop-color="#050F27" stop-opacity="1"/><stop offset="0.75" stop-color="#050F27" stop-opacity="0.55"/><stop offset="1" stop-color="#050F27" stop-opacity="0.25"/></linearGradient>
      <radialGradient id="glow" cx="0.85" cy="0.1" r="0.7"><stop offset="0" stop-color="#1C4AA0" stop-opacity="0.55"/><stop offset="1" stop-color="#050F27" stop-opacity="0"/></radialGradient></defs>
      <rect width="100%" height="100%" fill="url(#fade)"/><rect width="100%" height="100%" fill="url(#glow)"/>${dots}
      ${textPath(eyebrow.toUpperCase(), F700, 72, top - size - 18, 22, '#F57C1F', 3)}
      ${lines.map((l, i) => textPath(l, F800, 72, top + i * lh, size, '#FFFFFF')).join('')}
      <rect x="72" y="${H0 - 92}" width="300" height="2" fill="rgba(255,255,255,0.15)"/>
      ${textPath('Specialist mentors  ·  1:1 and live  ·  Plagiarism & AI free', F700, 72, H0 - 54, 22, 'rgba(255,255,255,0.75)')}
      <rect x="${W0 - 72 - bw}" y="${H0 - 92}" width="${bw}" height="56" rx="28" fill="#F57C1F"/>
      ${textPath(cta, F700, W0 - 72 - bw + 34, H0 - 56, 22, '#FFFFFF')}
    </svg>`;
    const base = photo
      ? await sharp(rd(photo)).resize(W0, H0, { fit: 'cover' }).modulate({ saturation: 0.6, brightness: 0.75 }).toBuffer()
      : await sharp({ create: { width: W0, height: H0, channels: 3, background: '#050F27' } }).png().toBuffer();
    const out = await sharp(base).composite([{ input: Buffer.from(svg) }, { input: logo, left: 56, top: 40 }]).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    wr(`assets/og/${name}.jpg`, out);
  }
  await card('default', 'Academic & software help', 'Better grades start with the right mentor.', 'assets/img/home-library.webp');
  await card('services', 'Our services', 'Expert help for every stage of your degree.', 'assets/img/svc-research-papers.webp');
  await card('subjects', '30+ subjects', 'Specialists for every discipline.', 'assets/img/subj-mathematics.webp');
  await card('about', 'About EducationMent', 'Five years of guiding students, one at a time.', 'assets/img/about-campus.webp');
  await card('contact', 'Contact us', 'Book a free consultation with a mentor.', 'assets/img/svc-live-sessions.webp');
  for (const s of SERVICES) await card(`svc-${s.slug}`, s.name, strip(s.h1), `assets/img/${s.img}.webp`);
  await card('partners', 'Become a partner', 'Let\'s help your students succeed, together.', 'assets/img/about-campus.webp');
  await card('tools', 'Software & tools help', `${ALL_TOOLS.length}+ tools, taught by people who use them.`, 'assets/img/subj-computer-science.webp');
  await card('free-tools', 'Free student tools', 'CGPA, degree and WAM calculators, plus a free reference generator.', 'assets/img/subj-mathematics.webp', 'Use them free');
  await card('topics', 'Free topic ideas', '400+ dissertation topics and final year project ideas.', 'assets/img/svc-research-proposals.webp', 'Browse ideas');
  await card('topic-finder', 'Free topic finder', 'Get 3 topic ideas from a mentor, free.', 'assets/img/svc-research-papers.webp', 'Get my ideas');
  await card('free-kits', 'Free PDF starter kits', 'Dissertation, final year project and study abroad kits.', 'assets/img/svc-annotated-bibliography.webp', 'Download free');
  await card('templates', 'Free Word templates', 'Dissertation, proposal and CV templates, ready to use.', 'assets/img/svc-thesis-dissertation-writing.webp', 'Download free');
  await card('guides', 'Free study guides', 'Clear, practical guides for every stage of your degree.', 'assets/img/home-library.webp', 'Read free');
  await card('tutors', 'Online tutors', 'Expert tutors for maths, coding, nursing, law and more.', 'assets/img/svc-live-sessions.webp');
  await card('courses', 'Software courses', 'Hands on courses in Python, SQL, Power BI and more.', 'assets/img/subj-computer-science.webp');
  await card('locations', 'Students worldwide', 'Online help for students in 8 regions.', 'assets/img/about-campus.webp');
  await card('universities', 'Independent support', 'Help for students at your university or college.', 'assets/img/about-campus.webp');
  await card('become-a-mentor', 'Teach with us', 'Mentor students in the subject you know best.', 'assets/img/svc-presentations-posters.webp', 'Apply to teach');
  for (const s of SUBJECTS) await card(`subj-${s.slug}`, `${s.disp || s.name} experts`, `${s.disp || s.name} help from real specialists.`, `assets/img/subj-${s.slug}.webp`);
  // app icons from the navy rounded square icon
  const iconFile = path.join(ROOT, '../educationment-logos/final/png/educationment-icon-app-1024px.png');
  const icon = fs.existsSync(iconFile) ? fs.readFileSync(iconFile) : null;
  if (icon) for (const [f, s] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180], ['favicon-32.png', 32]]) wr(`assets/icons/${f}`, await sharp(icon).resize(s, s).png().toBuffer());
  console.log('wrote', fs.readdirSync(path.join(ROOT, 'assets/og')).length, 'social preview images', icon ? 'and 4 icons' : '(app icons skipped: source not found)');
})();

/* ======================= site search index: one small record per page, loaded by the nav search on first use ======================= */
{
  const TYPE = { services: 'Service', subjects: 'Subject', guides: 'Guide', courses: 'Course', locations: 'Location', universities: 'University', tutors: 'Tutors', topics: 'Topic ideas', 'student-tools': 'Free tool' };
  const strip = h => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const out = []; (function walk(d, rel) { for (const f of fs.readdirSync(d)) { if (['build', 'node_modules', '.git', 'assets'].includes(f)) continue; const fp = path.join(d, f), r = rel ? rel + '/' + f : f; if (fs.statSync(fp).isDirectory()) walk(fp, r); else if (f.endsWith('.html')) {
    const h = fs.readFileSync(fp, 'utf8'); if (/name="robots" content="noindex/.test(h)) continue;
    const title = strip((h.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1]).replace(/\s*\|\s*EducationMent\s*$/, '');
    const desc = strip((h.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1]);
    const main = h.replace(/<!--HEADER-->[\s\S]*?<!--\/HEADER-->/, '').replace(/<footer[\s\S]*$/, '');
    const heads = [...main.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/g), ...main.matchAll(/<div class="qa"><button>([\s\S]*?)<i>/g)].map(m => strip(m[1])).filter(Boolean);
    const top = r.includes('/') ? r.split('/')[0] : '';
    out.push({ u: r === 'index.html' ? '' : r, t: title, d: desc.slice(0, 180), k: [...new Set(heads)].join(' · ').slice(0, 360), y: TYPE[top] || 'Page' });
  } } })(ROOT, '');
  // universities in the directory without their own page: open the consultation form with the university filled in
  { const I = require('./content/institutions.js'), live = new Set(I.LIVE || []), have = new Set(out.map(o => o.u));
    const CN = Object.fromEntries(COUNTRIES.map(k => [k.slug, k.name]));
    for (const [c, list] of Object.entries(I)) { if (c === 'LIVE' || !Array.isArray(list)) continue;
      for (const o of list) { if (live.has(o[0]) && have.has('universities/' + o[0] + '.html')) continue;
        out.push({ u: 'contact.html?uni=' + encodeURIComponent(o[1]) + '#quote', t: o[1], d: (o[3] ? o[3] + ', ' : '') + (CN[c] || c) + '. Ask us about mentoring and tutoring for students here.', k: [o[2], o[3], CN[c]].filter(Boolean).join(' · '), y: 'University' }); } } }
  // questions people type that no page title answers
  out.push({ u: 'index.html#faq', t: 'Prices: how much does it cost?', d: 'It depends on the subject, level and how much support you want. Your first consultation is free, and you get a clear, fixed price before anything starts.', k: 'price · prices · cost · fees · pricing · quote · how much · payment', y: 'FAQ' });
  out.sort((x, y) => x.u.localeCompare(y.u));
  fs.writeFileSync(path.join(ROOT, 'assets/search-index.json'), JSON.stringify(out));
  console.log('search index:', out.length, 'pages,', Math.round(fs.statSync(path.join(ROOT, 'assets/search-index.json')).size / 1024), 'KB');
}

/* ======================= cache busting: tag site.css and site.js with a content hash ======================= */
{
  const crypto = require('crypto');
  const hash = f => crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
  const v = { css: hash('assets/site.css'), js: hash('assets/site.js') };
  const htmls = []; (function walk(d) { for (const f of fs.readdirSync(d)) { if (['build', 'node_modules', '.git'].includes(f)) continue; const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) htmls.push(p); } })(ROOT);
  let fixedQ = 0;
  for (const p of htmls) {
    const h = fs.readFileSync(p, 'utf8');
    let n = h.replace(/(assets\/site\.(css|js))(\?v=[a-f0-9]+)?"/g, (m, file, ext) => `${file}?v=${v[ext]}"`);
    // heading order: side cards and calculator subheads sit directly under the page h1
    n = n.replace(/(<div class="ph-card[^"]*"[^>]*>\s*)<h3([^>]*)>([\s\S]*?)<\/h3>/g, '$1<h2 class="ph-h"$2>$3</h2>').replace(/(<div class="kit[ "][^>]*>[\s\S]{0,400}?)<h3>([\s\S]*?)<\/h3>/g, '$1<h2 class="kit-h">$2</h2>').replace(/(<form class="quote pform"[^>]*>(?:<input[^>]*>)*\s*)<h3>([\s\S]*?)<\/h3>/, '$1<h2 class="q-title">$2</h2>').replace(/<h3 class="calc-sub">([\s\S]*?)<\/h3>/g, '<h2 class="calc-sub">$1</h2>');
    // without JavaScript, every enquiry form posts to the form service (with JavaScript the script sends it and this is ignored)
    n = n.replace(/<form class="((?:quote|contact-form|lead-form|lf-grid)[^"]*)"([^>]*)>/g, (m, cls, rest) => /action=/.test(rest) ? m : `<form class="${cls}"${rest} method="post" action="https://api.web3forms.com/submit"><input type="hidden" name="access_key" value="${WEB3_KEY}"><input type="hidden" name="subject" value="Website enquiry (sent without JavaScript)"><input type="hidden" name="from_name" value="EducationMent website">`);
    // a consultation button on a page without the form goes to the contact page form
    if (!/id="quote"/.test(n) && n.includes('href="#quote"')) { const up = '../'.repeat(path.relative(ROOT, p).split(path.sep).length - 1); n = n.split('href="#quote"').join('href="' + up + 'contact.html#quote"'); fixedQ++; }
    if (n !== h) fs.writeFileSync(p, n);
  }
  console.log('versioned site.css', v.css, 'and site.js', v.js, 'in', htmls.length, 'pages;', fixedQ, 'pages had consultation buttons pointed at the contact form');
}
