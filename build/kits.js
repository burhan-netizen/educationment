// Free PDF starter kits. Run: node build/kits.js  (writes HTML to build/.kits, then prints PDFs to assets/downloads with Edge or Chrome)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const TMP = path.join(__dirname, '.kits');
const OUT = path.join(ROOT, 'assets', 'downloads');
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const logo = fs.readFileSync(path.join(ROOT, 'assets', 'educationment-logo-horizontal-reversed.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ol = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const checks = a => `<ul class="chk">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const table = (head, rows) => `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const tip = t => `<div class="tip">${t}</div>`;

const CSS = `@page{size:A4;margin:18mm 16mm 20mm}
*{box-sizing:border-box}body{font-family:'Segoe UI',Arial,sans-serif;color:#0B1630;font-size:10.5pt;line-height:1.55;margin:0}
.cover{height:257mm;display:flex;flex-direction:column;justify-content:space-between;background:#071434;color:#fff;margin:-18mm -16mm 0;padding:22mm 18mm;page-break-after:always}
.cover svg{height:15mm;width:auto}.cover .k{font-size:10pt;letter-spacing:.18em;text-transform:uppercase;color:#FF9A4D;font-weight:700}
.cover h1{font-size:34pt;line-height:1.08;margin:6mm 0 5mm;letter-spacing:-.02em}.cover p{font-size:13pt;color:rgba(255,255,255,.8);max-width:140mm}
.cover .bar{height:3px;width:40mm;background:#F57C1F;margin:8mm 0}
.cover .foot{font-size:9.5pt;color:rgba(255,255,255,.65)}
h2{font-size:17pt;margin:0 0 3mm;color:#0B1630;letter-spacing:-.01em;page-break-after:avoid}
h2 .n{color:#F57C1F;margin-right:6px}
h3{font-size:12pt;margin:5mm 0 1.5mm;page-break-after:avoid}
section{page-break-before:always}section.first{page-break-before:auto}
p{margin:0 0 2.5mm}ul,ol{margin:0 0 3mm;padding-left:6mm}li{margin:0 0 1.2mm}
ul.chk{list-style:none;padding-left:0}ul.chk li{padding-left:7mm;position:relative}ul.chk li:before{content:'';position:absolute;left:0;top:1.2mm;width:3.2mm;height:3.2mm;border:1.4px solid #F57C1F;border-radius:1mm}
table{width:100%;border-collapse:collapse;margin:2mm 0 4mm;font-size:9.5pt;page-break-inside:auto}tr{page-break-inside:avoid}
th{text-align:left;background:#0B1630;color:#fff;padding:2mm 2.5mm;font-weight:600}td{padding:2mm 2.5mm;border-bottom:1px solid #DCE2EC;vertical-align:top}
tr:nth-child(even) td{background:#F6F4EF}
.tip{background:#FFF1E6;border-left:3px solid #F57C1F;padding:3mm 4mm;margin:3mm 0 4mm;border-radius:0 2mm 2mm 0;font-size:10pt}
.lines{border-bottom:1px solid #C9D1DE;height:8mm}
.qs{columns:2;column-gap:8mm;font-size:9.6pt}.qs li{break-inside:avoid}
.qh{font-weight:700;color:#F57C1F;margin:3mm 0 1mm;font-size:10pt;break-after:avoid}
.end{margin-top:8mm;padding:5mm;border-radius:3mm;background:#071434;color:#fff}.end b{color:#FF9A4D}
.small{font-size:9pt;color:#5A6A86}`;

const integrity = `<div class="tip"><b>Your work, your words.</b> This kit gives you structure, checklists and questions to think about. Everything you submit must be researched and written by you, following your university's handbook and academic integrity rules.</div>`;
const endBox = `<div class="end"><b>Want a mentor alongside you?</b><br>EducationMent mentors give live 1:1 coaching and feedback on your own drafts, projects and applications. Book a free consultation at educationment.com or message us on WhatsApp: +91 88497 24179.</div>`;

const doc = (title, kicker, sub, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)} | EducationMent</title><style>${CSS}</style></head><body>
<div class="cover"><div>${logo}</div><div><div class="k">${kicker}</div><h1>${title}</h1><div class="bar"></div><p>${sub}</p></div>
<div class="foot">Free resource from EducationMent · educationment.com · Independent academic mentoring, tutoring and software training.<br>You may share this PDF unchanged. © EducationMent</div></div>
${body}</body></html>`;

/* ---------------- 1. Dissertation Starter Kit ---------------- */
const dissertation = doc('Dissertation Starter Kit', 'Free kit · Undergraduate and Master\'s',
  'Choose a strong topic, plan your time, know what goes in every chapter and check your work before you submit.', `
<section class="first"><h2><span class="n">01</span>How to use this kit</h2>
<p>Most dissertation problems start in the first month: a topic that is too broad, a question that cannot be answered with the data available, or a plan that leaves no time for editing. This kit helps you avoid them.</p>
${ol(['Work through the <b>topic checklist</b> before you agree your topic with your supervisor.', 'Write your research question with the <b>question builder</b>.', 'Fill in the <b>12-week plan</b> with real dates (or use our free planner at educationment.com/student-tools/dissertation-planner).', 'Keep the <b>chapter guide</b> open while you write each chapter.', 'Use the <b>supervisor meeting</b> sheet before every meeting.', 'Run the <b>pre-submission checklist</b> in your final week.'])}
${integrity}
<h3>Your dissertation at a glance</h3>
${table(['Item', 'Your details'], [['Working title', ''], ['Supervisor', ''], ['Word limit', ''], ['Referencing style', ''], ['Ethics approval needed?', ''], ['Submission deadline', '']].map(r => [r[0], '<div class="lines"></div>']))}
</section>

<section><h2><span class="n">02</span>Topic checklist</h2>
<p>Tick each line before you commit to a topic. If you cannot tick at least eight, narrow or change it.</p>
${checks(['It genuinely interests me: I could read about it for six months.', 'It links to my course and at least one module I did well in.', 'It is narrow: one population, sector, place or time period.', 'There is enough recent research (from the last 5–10 years) to review.', 'I can get the data: survey access, interviews, a dataset or published reports.', 'I can collect and analyse that data within my timeframe and word limit.', 'It does not need ethics approval I cannot get in time.', 'There is a gap or debate I can contribute to.', 'My supervisor has agreed it is appropriate.', 'It could help my career or next application.'])}
<h3>Narrowing a broad idea</h3>
${table(['Too broad', 'Better', 'Focused enough'], [['Social media marketing', 'Influencer marketing and young consumers', 'How micro-influencer credibility affects purchase intention among UK university students'], ['AI in business', 'AI adoption in accounting firms', 'Barriers to AI adoption in small accounting firms in Gujarat'], ['Nurse burnout', 'Burnout in acute care nurses', 'Interventions that reduce burnout among ICU nurses: a literature review']])}
${tip('Need ideas? We publish free topic lists for 13 subjects at educationment.com/topics, and our free Topic Finder sends you three tailored ideas from a mentor.')}
</section>

<section><h2><span class="n">03</span>Research question builder</h2>
<p>A good research question is specific, answerable with your data, and points to your method.</p>
${table(['Question starter', 'Suits', 'Example'], [['How does X affect Y among Z?', 'Quantitative (survey, statistics)', 'How does flexible working affect job satisfaction among IT employees in Pune?'], ['What are the experiences of Z regarding X?', 'Qualitative (interviews)', 'What are international students\' experiences of academic writing support in UK universities?'], ['To what extent does X explain Y?', 'Regression, secondary data', 'To what extent does board diversity explain firm performance in FTSE 350 companies?'], ['What does the evidence say about X for Z?', 'Literature-based review', 'What does the evidence say about nurse-led interventions for falls prevention in older inpatients?']])}
<h3>Write yours</h3>
<p>Topic: <span class="lines" style="display:block"></span></p>
<p>Population or setting: <span class="lines" style="display:block"></span></p>
<p>Main research question: <span class="lines" style="display:block"></span><span class="lines" style="display:block"></span></p>
<p>Two or three objectives (start with verbs such as identify, examine, evaluate, compare):</p>
<div class="lines"></div><div class="lines"></div><div class="lines"></div>
</section>

<section><h2><span class="n">04</span>12-week plan</h2>
<p>Adjust the weeks to your own deadline. Keep at least one week at the end for editing and proofreading only.</p>
${table(['Week', 'Main task', 'Done by (date)', '✓'], [['1', 'Agree topic and question; set up reference manager', '', ''], ['2', 'Research proposal; ethics application if needed', '', ''], ['3', 'Search databases; read and note key sources', '', ''], ['4', 'Write literature review draft', '', ''], ['5', 'Methodology chapter; finalise survey or interview guide', '', ''], ['6', 'Collect data (pilot first)', '', ''], ['7', 'Collect data; start cleaning and coding', '', ''], ['8', 'Analyse data', '', ''], ['9', 'Write findings', '', ''], ['10', 'Write discussion and conclusion', '', ''], ['11', 'Introduction and abstract; full read-through', '', ''], ['12', 'References, formatting, proofreading, submit early', '', '']])}
${tip('Writing 300–500 good words a day is realistic. Book supervisor meetings for weeks 2, 5, 8 and 10 now, before calendars fill up.')}
</section>

<section><h2><span class="n">05</span>Chapter by chapter guide</h2>
${table(['Chapter', 'Share of words', 'What it must do', 'Common mistakes'], [
  ['Introduction', 'About 10%', 'Background, problem, aim, objectives, research questions, why it matters, chapter outline.', 'Too much general background; no clear aim.'],
  ['Literature review', '25–30%', 'Organise sources by theme; compare and critique; identify the gap your study fills.', 'Summarising one source per paragraph; no critique.'],
  ['Methodology', 'About 15%', 'Philosophy, approach, design, data collection, sampling, analysis, ethics, limitations, each justified.', 'Describing methods without saying why they fit.'],
  ['Findings', 'About 20%', 'Present results clearly with numbered tables, figures and quotes, organised by research question.', 'Interpreting too early; unlabelled tables.'],
  ['Discussion', '15–20%', 'Explain what results mean and compare them with your literature review.', 'Repeating findings without linking to theory.'],
  ['Conclusion', '5–10%', 'Answer each question, give recommendations, limitations and future research.', 'Introducing new data or sources.']])}
<h3>The abstract (write it last)</h3>
${ul(['200–300 words, one paragraph, no references.', 'One or two sentences each on: the problem, your aim, your method, your key findings, and what they mean.'])}
</section>

<section><h2><span class="n">06</span>Supervisor meeting sheet</h2>
<p>Copy this for every meeting. Send your questions and any draft at least three working days before.</p>
${table(['Before the meeting', ''], [['Date and meeting number', '<div class="lines"></div>'], ['What I have done since last time', '<div class="lines"></div><div class="lines"></div>'], ['Questions I need answered', '<div class="lines"></div><div class="lines"></div><div class="lines"></div>'], ['Draft sent (section and date)', '<div class="lines"></div>']])}
${table(['After the meeting', ''], [['Feedback in my own words', '<div class="lines"></div><div class="lines"></div><div class="lines"></div>'], ['Actions and deadlines', '<div class="lines"></div><div class="lines"></div>'], ['Next meeting', '<div class="lines"></div>']])}
</section>

<section><h2><span class="n">07</span>Pre-submission checklist</h2>
${checks(['Title page has every detail your university requires.', 'Signed declaration of originality is included.', 'Abstract is within the word limit and summarises findings.', 'Contents, tables and figures lists update automatically.', 'Every objective is answered in the conclusion.', 'Every table and figure is numbered, titled and referred to in the text.', 'Every in-text citation is in the reference list, and the other way round.', 'Referencing style is consistent (check our free generator and guides).', 'Direct quotes have page numbers.', 'Appendices are labelled and referred to.', 'Word count is within the limit and stated where required.', 'Headings are consistent (Heading 1 for chapters, Heading 2 for sections).', 'Page numbers, margins, font and spacing follow the handbook.', 'Spelling set to the right English (UK or US) and checked.', 'Read aloud at least once to catch errors.', 'Similarity report checked and any issues fixed by rewriting in your own words and citing.', 'File named as required and saved as PDF if asked.', 'Uploaded at least a day before the deadline, and the receipt saved.'])}
${endBox}
</section>`);

/* ---------------- 2. Final-Year Project Kit + 100 viva questions ---------------- */
const viva = [
  ['Your project in brief', ['Explain your project in two minutes.', 'Why did you choose this project?', 'What problem does it solve, and for whom?', 'What is new or different about your approach?', 'What were your objectives? Did you meet all of them?', 'What is the scope of your project, and what is outside it?', 'Who would use this system in real life?', 'What was your individual contribution in the team?', 'Which part of the project are you most proud of?', 'If you started again, what would you change?']],
  ['Background and literature', ['Which existing systems or papers did you study?', 'How is your project better than existing solutions?', 'What gap did you find in the literature?', 'Name one key paper and explain its findings.', 'What technologies do similar systems use?', 'Why is this problem still not fully solved?', 'Which standards or guidelines apply to your domain?', 'How did you search for related work?', 'What limitations did previous work have?', 'How does your work build on previous work?']],
  ['Requirements and design', ['What are the functional requirements?', 'What are the non-functional requirements?', 'Explain your system architecture with a diagram.', 'Why did you choose this architecture?', 'Draw and explain your data flow diagram (DFD).', 'Explain your use case diagram.', 'Explain your ER diagram or database schema.', 'Why did you choose this database?', 'How do the modules communicate with each other?', 'What design patterns did you use?', 'How did you design the user interface?', 'What alternatives did you consider and reject?', 'How would your design change for 10 times more users?', 'Which software development model did you follow, and why?', 'How did you estimate time and cost?']],
  ['Implementation', ['Why did you choose this programming language?', 'Which frameworks and libraries did you use, and why?', 'Walk us through the most important function in your code.', 'How does your algorithm work, step by step?', 'What is the time complexity of your main algorithm?', 'How do you handle invalid input?', 'How did you store and secure user data?', 'How did you handle authentication and passwords?', 'What APIs did you use or build?', 'How did you manage versions of your code?', 'What was the hardest bug you fixed?', 'What would break first if the system failed?', 'Show us where a particular feature is in your code.', 'How is your project deployed or run?', 'What hardware and software are needed to run it?']],
  ['Machine learning and data (if relevant)', ['Where did your dataset come from, and how big is it?', 'How did you clean and pre-process the data?', 'How did you split training, validation and test data?', 'Why did you choose this model?', 'What other models did you compare?', 'What is overfitting, and how did you avoid it?', 'Which evaluation metrics did you use, and why?', 'Explain your confusion matrix.', 'What is the difference between precision and recall?', 'How would you improve the accuracy?']],
  ['Hardware and electronics (if relevant)', ['Why did you choose this microcontroller?', 'Explain your circuit diagram.', 'Which sensors did you use, and what are their ranges?', 'How did you power the system?', 'How did you calibrate the sensors?', 'What communication protocol did you use (I2C, SPI, UART, Wi-Fi, GSM)?', 'What safety measures did you include?', 'What was the total cost of components?', 'How did you simulate the design before building it?', 'What happens if a sensor fails?']],
  ['Testing and results', ['How did you test your project?', 'What is the difference between unit, integration and system testing?', 'Show us one test case and its result.', 'How did you measure performance?', 'What results did you get, and what do they mean?', 'How do your results compare with existing systems?', 'Were there any unexpected results?', 'How did you validate accuracy or correctness?', 'Did real users test it? What did they say?', 'What are the known bugs or failure cases?']],
  ['Limitations, ethics and future work', ['What are the main limitations of your project?', 'What future enhancements would you add?', 'How could this become a real product?', 'What ethical or privacy issues does your project raise?', 'How would you make it more secure?', 'How would you scale it for more users or data?', 'What did you learn from this project?', 'What would you do with six more months?', 'Is your project patentable or publishable?', 'How does your project help society or industry?']],
  ['Fundamentals examiners often ask', ['What is the difference between a compiler and an interpreter?', 'Explain the OOP concepts you used.', 'What is normalisation in databases?', 'What is the difference between SQL and NoSQL databases?', 'What is an API?', 'What is the difference between HTTP and HTTPS?', 'Explain client-server architecture.', 'What is cloud computing? Did you use it?', 'What is the difference between RAM and ROM?', 'What is an operating system\'s role in your project?']],
];
const total = viva.reduce((n, g) => n + g[1].length, 0);
let qn = 0;
const project = doc('Final-Year Project Kit', 'Free kit · B.Tech, BE, BCA, MCA, B.Sc and diploma',
  `Choose a project you can finish, structure your report, prepare your demo, and practise with ${total} real viva questions.`, `
<section class="first"><h2><span class="n">01</span>Choosing a project you can finish</h2>
${checks(['I understand the core technology, or can learn it in two to three weeks.', 'The project solves a real problem I can explain in one sentence.', 'There is a "minimum version" I can definitely finish, with extras if time allows.', 'Data, hardware or APIs I need are available and affordable.', 'Each team member has a clear, separate role.', 'My guide has approved the title and scope.', 'I can demo it live, reliably, in under ten minutes.', 'I can explain every part of the code or circuit myself.'])}
${tip('Examiners test understanding, not size. A small project you can explain completely scores better than a big one you cannot. Never submit a bought or copied project: it is easy to spot in the viva and can lead to failure.')}
<h3>Minimum version vs extras</h3>
${table(['Must have (minimum version)', 'Nice to have (if time allows)'], [['<div class="lines"></div>', '<div class="lines"></div>'], ['<div class="lines"></div>', '<div class="lines"></div>'], ['<div class="lines"></div>', '<div class="lines"></div>']])}
</section>

<section><h2><span class="n">02</span>Report structure</h2>
${table(['Chapter', 'What to include'], [['Certificate, declaration, acknowledgement, abstract', 'As your university format requires. Abstract: 150–250 words.'], ['1. Introduction', 'Background, problem statement, objectives, scope, organisation of the report.'], ['2. Literature survey', 'Existing systems and papers, comparison table, the gap your project fills.'], ['3. Requirements and analysis', 'Functional and non-functional requirements, feasibility study, hardware and software requirements.'], ['4. System design', 'Architecture, DFD, UML diagrams (use case, class, sequence), ER diagram, circuit diagram.'], ['5. Implementation', 'Modules, key algorithms, screenshots, important code explained (not pasted in full).'], ['6. Testing', 'Test plan, test cases table, results.'], ['7. Results and discussion', 'Outputs, performance, comparison with existing work.'], ['8. Conclusion and future scope', 'What you achieved, limitations, improvements.'], ['References and appendices', 'IEEE style is common for engineering. Code and datasheets go in appendices.']])}
</section>

<section><h2><span class="n">03</span>Semester plan and demo day</h2>
${table(['Phase', 'Weeks', 'Output'], [['Idea, title approval, literature survey', '1–3', 'Synopsis or proposal'], ['Requirements and design', '4–6', 'Diagrams, design review'], ['Build the minimum version', '7–11', 'Working core features'], ['Testing and improvements', '12–13', 'Test cases, fixes, extras'], ['Report writing', '10–15 (in parallel)', 'Full report draft'], ['Demo and viva practice', '15–16', 'Slides, rehearsed demo']])}
<h3>Demo day checklist</h3>
${checks(['Project runs on the demo machine, offline if the network is unreliable.', 'A backup: screen recording of the demo, and the code on a USB drive and cloud.', 'Sample inputs ready that show every feature.', 'Slides: problem, objectives, architecture, demo, results, limitations, future scope (10–12 slides).', 'Each team member can explain the whole project, not only their part.', 'You have practised answering the questions on the next pages aloud.'])}
</section>

<section><h2><span class="n">04</span>${total} viva questions to practise</h2>
<p class="small">Practise answering aloud in under a minute each. Questions in the machine learning and hardware groups apply only if they fit your project.</p>
<div class="qs">${viva.map(([g, qs]) => `<div class="qh">${g}</div><ol start="${qn + 1}">${qs.map(q => { qn++; return `<li>${q}</li>`; }).join('')}</ol>`).join('')}</div>
${endBox}
</section>`);

/* ---------------- 3. Study abroad SOP and CV pack ---------------- */
const abroad = doc('Study Abroad SOP and CV Pack', 'Free kit · UK, USA, Canada, Australia, Europe',
  'Plan a statement of purpose in your own voice, build an application CV, request strong recommendation letters and keep your applications on track.', `
<section class="first"><h2><span class="n">01</span>What admissions teams look for</h2>
${ul(['<b>Fit:</b> why this course, at this university, makes sense for you.', '<b>Evidence:</b> specific projects, results, work and experiences, not adjectives.', '<b>Direction:</b> a realistic career goal the course helps you reach.', '<b>Readiness:</b> that you can cope with the academic level and living abroad.', '<b>Your voice:</b> honest, specific writing. Universities use detection tools and interviews, and template or AI-written statements are easy to spot.'])}
${tip('Write your SOP yourself. A mentor can help you plan, ask the right questions and give feedback on your drafts, but the words and experiences must be yours.')}
</section>

<section><h2><span class="n">02</span>SOP structure, paragraph by paragraph</h2>
${table(['Paragraph', 'Purpose', 'Ask yourself'], [['1. Opening', 'Show what drew you to the field, through a specific moment, project or problem.', 'When did I first realise I wanted to study this? What exactly happened?'], ['2. Academic background', 'Relevant modules, projects, dissertation, grades and what you learned.', 'Which two or three academic experiences prove I am ready?'], ['3. Practical experience', 'Internships, jobs, research, volunteering, skills used and results.', 'What did I do, what changed because of it, and what did it teach me?'], ['4. Why this course', 'Specific modules, faculty research, facilities, placements.', 'Which three things about this course can I name that I cannot get elsewhere?'], ['5. Why this university and country', 'Reasons that are true for you, not rankings alone.', 'What does studying here give my career that studying at home does not?'], ['6. Career goals', 'Short-term and long-term goals, realistic and specific.', 'What role do I want in 2 and 5 years, and how does this course get me there?'], ['7. Closing', 'Bring it together briefly and confidently.', 'What should the reader remember about me?']])}
<h3>Do and don't</h3>
${table(['Do', 'Don\'t'], [['Use specific examples with numbers and outcomes.', 'Start with a famous quote or "Since childhood…".'], ['Tailor paragraphs 4 and 5 to each university.', 'Send the same SOP to every university.'], ['Keep within the word limit (often 500–1,000 words).', 'Repeat your CV as a list.'], ['Explain gaps or low grades briefly and honestly.', 'Exaggerate, invent achievements or copy samples.'], ['Ask someone to read it aloud to you.', 'Use words you would not use in conversation.']])}
</section>

<section><h2><span class="n">03</span>SOP planning worksheet</h2>
<p>Answer these in note form first. Your SOP is built from these notes.</p>
${['The course I am applying for and why it fits my background:', 'A specific moment or project that sparked my interest:', 'My strongest academic achievement and what it shows:', 'My most relevant work or project experience (what I did, the result):', 'Three specific things about this course or university:', 'My goal 2 years after graduating:', 'My goal 5–10 years after graduating:', 'Anything I need to explain (gap, grade, change of field):'].map(q => `<p><b>${q}</b></p><div class="lines"></div><div class="lines"></div>`).join('')}
</section>

<section><h2><span class="n">04</span>Application CV</h2>
${table(['Section', 'What to include'], [['Contact details', 'Name, city and country, phone with country code, professional email, LinkedIn.'], ['Education', 'Degree, university, dates, grade (CGPA and percentage if the university asks), dissertation or final-year project title.'], ['Projects and research', 'Title, tools used, what you did, result. Link to GitHub or a portfolio.'], ['Work experience and internships', 'Role, organisation, dates, two or three bullet points starting with action verbs and showing results.'], ['Skills', 'Technical skills and software, languages with level, relevant certifications.'], ['Achievements and activities', 'Awards, scholarships, publications, leadership, volunteering.']])}
<h3>Action verbs that show impact</h3>
<p>Analysed · Built · Coordinated · Designed · Developed · Evaluated · Improved · Implemented · Increased · Led · Managed · Optimised · Presented · Reduced · Researched · Trained · Automated · Published · Launched · Organised</p>
${tip('Use our free ATS-friendly CV template at educationment.com/templates, and our CGPA to percentage converter if a university asks for a percentage.')}
</section>

<section><h2><span class="n">05</span>Recommendation letters and timeline</h2>
<h3>Asking for a strong recommendation</h3>
${checks(['Choose referees who know your work well (a project guide is often better than a head of department who barely knows you).', 'Ask at least four to six weeks before the deadline.', 'Send your CV, SOP draft, course list and deadlines in one email.', 'Remind them of two or three specific things you did in their class or project.', 'Never write the letter yourself for them to sign.', 'Send a polite reminder one week before, and thank them afterwards.'])}
<h3>12-month application timeline</h3>
${table(['When', 'What to do'], [['12–10 months before', 'Shortlist countries, courses and universities; check entry requirements and budgets.'], ['10–8 months', 'Prepare for and book IELTS, TOEFL, PTE, GRE or GMAT as required.'], ['8–6 months', 'Plan your SOP; request recommendation letters; update your CV.'], ['6–4 months', 'Submit applications; apply for scholarships.'], ['4–2 months', 'Interviews; accept an offer; pay deposits; start visa documents.'], ['2–0 months', 'Visa application, accommodation, travel, pre-departure checklist.']])}
<h3>Document checklist</h3>
${checks(['Passport (valid for the full course)', 'Transcripts and degree certificate', 'English test score report', 'SOP and CV', 'Recommendation letters', 'Financial documents', 'Portfolio or writing sample if requested'])}
${endBox}
</section>`);

const KITS = [['dissertation-starter-kit', dissertation], ['final-year-project-kit', project], ['study-abroad-sop-cv-pack', abroad]];
const browsers = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];
const browser = browsers.find(b => fs.existsSync(b));
if (!browser) throw new Error('Edge or Chrome is needed to print the PDFs');
KITS.forEach(([name, html]) => {
  const src = path.join(TMP, name + '.html'), pdf = path.join(OUT, name + '.pdf');
  fs.writeFileSync(src, html);
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--user-data-dir=' + path.join(TMP, 'profile-' + name), '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, 'file:///' + src.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 90000 });
  const t0 = Date.now(); while (!fs.existsSync(pdf) && Date.now() - t0 < 60000) execFileSync(process.execPath, ['-e', 'setTimeout(()=>{},500)']);
  if (!fs.existsSync(pdf)) throw new Error('PDF not written: ' + name);
  console.log('wrote', path.relative(ROOT, pdf), Math.round(fs.statSync(pdf).size / 1024) + ' KB');
});
console.log('viva questions:', total);
