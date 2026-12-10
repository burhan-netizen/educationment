// Free student tools. Each tool: markup (html), a browser function (run) inlined on its page,
// explanatory sections, FAQs, and links to related guides and services.
// Formulas follow commonly published university conversions; every page tells students to check their own regulations.

const row = (cells) => `<div class="row">${cells}</div>`;
const field = (label, input) => `<div><label>${label}${input}</label></div>`;

module.exports = [
  {
    slug: 'cgpa-to-percentage', icon: 'sigma', svc: 'final-year-project-mentoring', name: 'CGPA to percentage converter',
    title: 'CGPA to Percentage Converter (CBSE, VTU, GTU, Anna University)',
    h1: 'CGPA to percentage <span class="serif">converter.</span>',
    lead: 'Convert your CGPA or SGPA on a 10-point scale to a percentage using your university\'s formula, or turn a percentage back into CGPA. Free, instant and private.',
    desc: 'Free CGPA to percentage converter with CBSE (×9.5), VTU, GTU and Anna University formulas, plus percentage to CGPA. Instant results.',
    html: `${row(field('Your CGPA (10-point scale)', '<input id="cg" type="number" inputmode="decimal" step="0.01" min="0" max="10" value="8.2">') + field('Conversion formula', `<select id="fm">
      <option value="95">CGPA × 9.5 (CBSE and many universities)</option>
      <option value="10">CGPA × 10 (Anna University and others)</option>
      <option value="gtu">(CGPA − 0.5) × 10 (GTU)</option>
      <option value="vtu">(CGPA − 0.75) × 10 (VTU)</option>
      <option value="custom">Custom multiplier</option></select>`) + `<div id="cw" hidden>${field('Multiplier', '<input id="cm" type="number" step="0.01" value="9.5">')}</div>`)}
    <div class="out"><span class="ol">Your percentage</span><span class="big" id="pc">77.90%</span><span class="os" id="pf">8.2 × 9.5</span></div>
    <h3 class="calc-sub">Percentage to CGPA</h3>
    ${row(field('Your percentage', '<input id="pp" type="number" inputmode="decimal" step="0.01" min="0" max="100" value="75">'))}
    <div class="out"><span class="ol">Equivalent CGPA (same formula)</span><span class="big" id="rc">7.89</span></div>`,
    run() {
      const $ = id => document.getElementById(id);
      const f = () => { const v = $('fm').value; $('cw').hidden = v !== 'custom';
        if (v === '95') return [x => x * 9.5, p => p / 9.5, 'CGPA × 9.5'];
        if (v === '10') return [x => x * 10, p => p / 10, 'CGPA × 10'];
        if (v === 'gtu') return [x => (x - 0.5) * 10, p => p / 10 + 0.5, '(CGPA − 0.5) × 10'];
        if (v === 'vtu') return [x => (x - 0.75) * 10, p => p / 10 + 0.75, '(CGPA − 0.75) × 10'];
        const m = parseFloat($('cm').value) || 0; return [x => x * m, p => m ? p / m : 0, 'CGPA × ' + m]; };
      const go = () => { const [to, from, label] = f(); const c = parseFloat($('cg').value);
        const p = isNaN(c) ? 0 : Math.max(0, Math.min(100, to(c)));
        $('pc').textContent = isNaN(c) ? '–' : p.toFixed(2) + '%'; $('pf').textContent = isNaN(c) ? '' : label.replace('CGPA', c);
        const pp = parseFloat($('pp').value); $('rc').textContent = isNaN(pp) ? '–' : Math.max(0, Math.min(10, from(pp))).toFixed(2); };
      ['cg', 'fm', 'cm', 'pp'].forEach(id => { $(id).addEventListener('input', go); $(id).addEventListener('change', go); }); go();
    },
    how: [
      ['How CGPA to percentage conversion works', `<p>Indian universities that grade on a 10-point scale publish their own formula for turning CGPA into a percentage. The most widely used is <b>CGPA × 9.5</b>, which CBSE introduced and many universities follow. Others use different formulas, so always check the one printed on your marksheet or in your university's regulations.</p>
      <ul><li><b>CBSE and many universities:</b> Percentage = CGPA × 9.5</li><li><b>Anna University and several others:</b> Percentage = CGPA × 10</li><li><b>GTU (Gujarat Technological University):</b> Percentage = (CGPA − 0.5) × 10</li><li><b>VTU (Visvesvaraya Technological University):</b> Percentage = (CGPA − 0.75) × 10</li></ul>`],
      ['Example', `<p>A CGPA of 8.2 is 77.9% with the CBSE formula (8.2 × 9.5), 82% with the ×10 formula, 77% with the GTU formula and 74.5% with the VTU formula. The same CGPA can give quite different percentages, which is why employers and universities abroad usually ask for the formula your university uses.</p>`],
      ['Applying abroad?', `<p>Universities in the UK, USA, Canada and Australia often ask for your CGPA as it appears on your transcript, sometimes with a conversion certificate from your university. Many convert grades themselves using services such as WES. Send what the application asks for, and attach your university's official conversion letter if you have one.</p>`],
    ],
    faqs: [
      ['How do I convert CGPA to percentage?', 'Multiply your CGPA by 9.5 if your university follows the CBSE formula. If your university publishes a different formula, such as (CGPA − 0.75) × 10 for VTU, use that instead.'],
      ['What is 8 CGPA in percentage?', 'With the ×9.5 formula, 8 CGPA is 76%. With ×10 it is 80%, with the GTU formula 75% and with the VTU formula 72.5%.'],
      ['How do I convert percentage to CGPA?', 'Reverse your university\'s formula. With the ×9.5 formula, divide your percentage by 9.5: 75% is about 7.89 CGPA.'],
      ['Is SGPA the same as CGPA?', 'No. SGPA is your grade point average for one semester; CGPA is the cumulative average across all semesters. Use our SGPA to CGPA calculator to combine them.'],
    ],
    guides: ['final-year-project-ideas', 'statement-of-purpose', 'ats-friendly-resume'],
  },
  {
    slug: 'sgpa-to-cgpa-calculator', icon: 'chart', svc: 'final-year-project-mentoring', name: 'SGPA to CGPA calculator',
    title: 'SGPA to CGPA Calculator (Credit-Weighted, All Semesters)',
    h1: 'SGPA to CGPA <span class="serif">calculator.</span>',
    lead: 'Enter the SGPA for each semester, with credits if your university weights them, and get your CGPA and the equivalent percentage instantly.',
    desc: 'Free SGPA to CGPA calculator. Add each semester\'s SGPA and credits to get your cumulative CGPA and percentage instantly.',
    html: `<div class="rows" id="rw"></div>
    <div class="calc-actions"><button type="button" class="btn btn-dark" id="ad">Add semester</button><label class="chk"><input type="checkbox" id="uc"> My university weights semesters by credits</label></div>
    <div class="out"><span class="ol">Your CGPA</span><span class="big" id="cg">–</span><span class="os" id="cp"></span></div>`,
    run() {
      const $ = id => document.getElementById(id), rw = $('rw');
      const add = (s = '', c = '') => { const n = rw.children.length + 1; if (n > 12) return;
        rw.insertAdjacentHTML('beforeend', '<div class="row r"><div><label>Semester ' + n + ' SGPA<input type="number" inputmode="decimal" step="0.01" min="0" max="10" class="s" value="' + s + '"></label></div><div class="cr"><label>Credits<input type="number" inputmode="decimal" min="0" class="c" value="' + c + '"></label></div></div>');
        go(); };
      const go = () => { const w = $('uc').checked; rw.querySelectorAll('.cr').forEach(e => e.hidden = !w);
        let t = 0, n = 0; rw.querySelectorAll('.r').forEach(r => { const s = parseFloat(r.querySelector('.s').value), c = w ? parseFloat(r.querySelector('.c').value) : 1;
          if (!isNaN(s) && !isNaN(c) && c > 0) { t += s * c; n += c; } });
        const v = n ? t / n : NaN; $('cg').textContent = isNaN(v) ? '–' : v.toFixed(2);
        $('cp').textContent = isNaN(v) ? 'Enter at least one SGPA' : 'About ' + (v * 9.5).toFixed(2) + '% using CGPA × 9.5'; };
      rw.addEventListener('input', go); $('uc').addEventListener('change', go); $('ad').addEventListener('click', () => add());
      [['8.1', '22'], ['7.6', '24'], ['8.4', '22'], ['', '']].forEach(([s, c]) => add(s, c));
    },
    how: [
      ['How CGPA is calculated from SGPA', `<p>Your CGPA is the average of your semester grade point averages. If every semester carries the same weight, it is a simple average: add your SGPAs and divide by the number of semesters.</p>
      <p>Many universities weight each semester by its credits instead: <b>CGPA = Σ(SGPA × credits) ÷ Σ credits</b>. Tick the credits box if your marksheet shows semester credits, so semesters with more credits count for more.</p>`],
      ['Example', `<p>Three semesters with SGPAs of 8.1 (22 credits), 7.6 (24 credits) and 8.4 (22 credits) give a credit-weighted CGPA of 8.02, or a simple average of 8.03.</p>`],
    ],
    faqs: [
      ['How do I calculate CGPA from SGPA?', 'Add the SGPA of each semester and divide by the number of semesters. If your university weights by credits, multiply each SGPA by that semester\'s credits, add them up and divide by the total credits.'],
      ['How do I convert my CGPA to a percentage?', 'Use the formula your university publishes, often CGPA × 9.5. Our CGPA to percentage converter includes the common formulas.'],
      ['Does this match my official CGPA?', 'It will match if you use the same method as your university. Small differences can come from rounding or from courses that are excluded, so your official transcript is always final.'],
    ],
    guides: ['final-year-project-ideas', 'statement-of-purpose', 'ats-friendly-resume'],
  },
  {
    slug: 'uk-degree-classification-calculator', icon: 'award', svc: 'research-writing-coaching', name: 'UK degree classification calculator',
    title: 'UK Degree Classification Calculator: First, 2:1 or 2:2?',
    h1: 'UK degree classification <span class="serif">calculator.</span>',
    lead: 'Work out whether you are on track for a First, 2:1, 2:2 or Third from your module marks and credits, using your university\'s year weighting. Master\'s mode shows Distinction, Merit or Pass.',
    desc: 'Free UK degree calculator: enter module marks and credits to see if you are on track for a First, 2:1, 2:2, or a Master\'s Distinction or Merit.',
    html: `${row(field('Degree type', '<select id="mode"><option value="ug">Bachelor\'s (honours)</option><option value="pg">Master\'s (taught)</option></select>') + `<div id="wwrap">${field('Year weighting (Year 2 : Year 3)', '<select id="wt"><option value="0.2">20 : 80</option><option value="0.25">25 : 75</option><option value="0.3">30 : 70</option><option value="0.3333">1 : 2 (33 : 67)</option><option value="0.5">50 : 50</option><option value="0">Final year only</option></select>')}</div>`)}
    <div class="yr" id="y2"><h3 class="calc-sub">Year 2 (Level 5) modules</h3><div class="rows"></div><button type="button" class="btn btn-dark ad">Add module</button></div>
    <div class="yr" id="y3"><h3 class="calc-sub" id="y3h">Final year (Level 6) modules</h3><div class="rows"></div><button type="button" class="btn btn-dark ad">Add module</button></div>
    <div class="out"><span class="ol">Weighted average</span><span class="big" id="av">–</span><span class="os" id="cl"></span></div>`,
    run() {
      const $ = id => document.getElementById(id);
      const add = (box, m = '', c = '20') => { const rows = box.querySelector('.rows'); if (rows.children.length >= 12) return;
        rows.insertAdjacentHTML('beforeend', '<div class="row r"><div><label>Module mark (%)<input type="number" inputmode="decimal" min="0" max="100" class="m" value="' + m + '"></label></div><div><label>Credits<input type="number" inputmode="decimal" min="0" class="c" value="' + c + '"></label></div></div>'); };
      const avg = box => { let t = 0, n = 0; box.querySelectorAll('.r').forEach(r => { const m = parseFloat(r.querySelector('.m').value), c = parseFloat(r.querySelector('.c').value); if (!isNaN(m) && c > 0) { t += m * c; n += c; } }); return n ? t / n : NaN; };
      const go = () => { const pg = $('mode').value === 'pg', w = parseFloat($('wt').value);
        $('wwrap').hidden = pg; $('y2').hidden = pg || w === 0; $('y3h').textContent = pg ? 'Your modules (including dissertation)' : 'Final year (Level 6) modules';
        const a3 = avg($('y3')), a2 = avg($('y2'));
        let v = pg || w === 0 ? a3 : (isNaN(a2) ? a3 : (isNaN(a3) ? a2 : a2 * w + a3 * (1 - w)));
        $('av').textContent = isNaN(v) ? '–' : v.toFixed(1) + '%';
        const cls = pg ? (v >= 70 ? 'Distinction' : v >= 60 ? 'Merit' : v >= 50 ? 'Pass' : 'Below pass mark')
          : (v >= 70 ? 'First-class honours (1st)' : v >= 60 ? 'Upper second (2:1)' : v >= 50 ? 'Lower second (2:2)' : v >= 40 ? 'Third-class honours' : 'Below honours pass mark');
        const edge = !isNaN(v) && [40, 50, 60, 70].some(b => v < b && v >= b - 2) ? ' · within 2% of the next boundary, so check your university\'s borderline rules' : '';
        $('cl').textContent = isNaN(v) ? 'Enter your marks' : cls + edge; };
      document.querySelectorAll('.yr .ad').forEach(b => b.addEventListener('click', () => { add(b.closest('.yr')); go(); }));
      ['mode', 'wt'].forEach(id => $(id).addEventListener('change', go)); document.querySelector('.calc').addEventListener('input', go);
      [['62'], ['58'], ['66'], ['61'], ['55'], ['64']].forEach(([m]) => add($('y2'), m)); [['68'], ['64'], ['71'], ['63']].forEach(([m]) => add($('y3'), m)); add($('y3'), '67', '40'); go();
    },
    how: [
      ['How UK degree classifications are worked out', `<p>Most UK universities calculate a weighted average of your Level 5 (second year) and Level 6 (final year) marks, weighting each module by its credits. The final year usually counts for more. Common weightings are 20:80, 25:75, 30:70 and 1:2, and some universities count the final year only. Your first year usually does not count.</p>
      <ul><li><b>First:</b> 70% and above</li><li><b>Upper second (2:1):</b> 60–69%</li><li><b>Lower second (2:2):</b> 50–59%</li><li><b>Third:</b> 40–49%</li></ul>
      <p>For taught Master's degrees, all modules including the dissertation are averaged by credits: 70% and above is usually a Distinction, 60–69% a Merit and 50–59% a Pass.</p>`],
      ['Borderline marks and other rules', `<p>Many universities also look at the <b>preponderance</b> of your marks (for example, whether at least half of your final-year credits are in the higher band) or discount your lowest module marks. If your average is within about 2% of a boundary, check your programme regulations or ask your personal tutor how borderline cases are decided.</p>`],
    ],
    faqs: [
      ['What percentage is a 2:1?', 'A 2:1 (upper second-class honours) is an average of 60–69%. A First is 70% or above.'],
      ['Does first year count towards my degree?', 'At most UK universities, no. First-year marks usually only need to be passed. Scottish four-year degrees and some programmes are different, so check your regulations.'],
      ['How is a Master\'s Distinction calculated?', 'Usually an average of 70% or more across all modules, weighted by credits, and often with a minimum mark on the dissertation. Rules vary by university.'],
      ['Can a mentor help me move up a classification?', 'Yes. A mentor can teach you what the higher marking bands look for and give feedback on your own drafts, especially on your dissertation, which often carries the most credits.'],
    ],
    guides: ['how-to-write-a-dissertation', 'masters-dissertation-timeline', 'first-university-assignment'],
  },
  {
    slug: 'wam-gpa-calculator', icon: 'target', svc: 'research-writing-coaching', name: 'WAM and GPA calculator (Australia)',
    title: 'WAM and GPA Calculator for Australian Universities',
    h1: 'WAM and GPA <span class="serif">calculator.</span>',
    lead: 'Calculate your weighted average mark (WAM) and 7-point GPA from your unit marks and credit points, with High Distinction, Distinction, Credit and Pass bands.',
    desc: 'Free WAM and GPA calculator for Australian universities. Enter unit marks and credit points to get your WAM, 7-point GPA and grade.',
    html: `<div class="rows" id="rw"></div>
    <div class="calc-actions"><button type="button" class="btn btn-dark" id="ad">Add unit</button></div>
    <div class="out two"><div><span class="ol">WAM</span><span class="big" id="wm">–</span><span class="os" id="gb"></span></div><div><span class="ol">GPA (7-point)</span><span class="big" id="gp">–</span><span class="os">HD 7 · D 6 · C 5 · P 4 · F 0</span></div></div>`,
    run() {
      const $ = id => document.getElementById(id), rw = $('rw');
      const add = (m = '', c = '6') => { if (rw.children.length >= 24) return; rw.insertAdjacentHTML('beforeend', '<div class="row r"><div><label>Unit mark (%)<input type="number" inputmode="decimal" min="0" max="100" class="m" value="' + m + '"></label></div><div><label>Credit points<input type="number" inputmode="decimal" min="0" class="c" value="' + c + '"></label></div></div>'); };
      const band = m => m >= 85 ? ['High Distinction', 7] : m >= 75 ? ['Distinction', 6] : m >= 65 ? ['Credit', 5] : m >= 50 ? ['Pass', 4] : ['Fail', 0];
      const go = () => { let t = 0, g = 0, n = 0; rw.querySelectorAll('.r').forEach(r => { const m = parseFloat(r.querySelector('.m').value), c = parseFloat(r.querySelector('.c').value); if (!isNaN(m) && c > 0) { t += m * c; g += band(m)[1] * c; n += c; } });
        const w = n ? t / n : NaN; $('wm').textContent = isNaN(w) ? '–' : w.toFixed(2); $('gp').textContent = isNaN(w) ? '–' : (g / n).toFixed(2); $('gb').textContent = isNaN(w) ? 'Enter your unit marks' : band(w)[0] + ' average'; };
      rw.addEventListener('input', go); $('ad').addEventListener('click', () => { add(); go(); });
      ['78', '68', '84', '72'].forEach(m => add(m)); add(); go();
    },
    how: [
      ['How WAM is calculated', `<p>Your weighted average mark is the average of your unit marks, weighted by credit points: <b>WAM = Σ(mark × credit points) ÷ Σ credit points</b>. Some universities also weight units by year level, or exclude failed or ungraded units, so check your university's WAM rules.</p>`],
      ['How the 7-point GPA works', `<p>Most Australian universities convert each grade to grade points: High Distinction 7, Distinction 6, Credit 5, Pass 4 and Fail 0. Your GPA is the credit-weighted average of those points. A few universities use a 4-point scale instead.</p>
      <ul><li><b>High Distinction (HD):</b> 85–100</li><li><b>Distinction (D):</b> 75–84</li><li><b>Credit (C):</b> 65–74</li><li><b>Pass (P):</b> 50–64</li><li><b>Fail (N/F):</b> below 50</li></ul>`],
    ],
    faqs: [
      ['What is a good WAM?', 'A WAM of 75 or more (Distinction average) is strong, and 65 or more (Credit average) is often required for honours or postgraduate entry. Requirements vary by course.'],
      ['Is WAM the same as GPA?', 'No. WAM averages your actual marks; GPA averages grade points (such as 7 for an HD). Two students can have the same GPA but different WAMs.'],
      ['Do failed units count in my WAM?', 'At most universities, yes. Some exclude units that were later repeated and passed. Check your university\'s policy.'],
    ],
    guides: ['first-university-assignment', 'academic-writing-international-students', 'reflective-essay'],
  },
  {
    slug: 'reference-generator', icon: 'quote', mail: { label: 'Email me this reference', source: '#ro, #ri', need: '#ro', what: 'your reference and in-text citation' }, svc: 'research-writing-coaching', name: 'Harvard and APA reference generator',
    title: 'Free Harvard and APA 7 Reference Generator',
    h1: 'Harvard and APA <span class="serif">reference generator.</span>',
    lead: 'Create a reference list entry and in-text citation for a book, journal article or website in Harvard (Cite Them Right) or APA 7th edition. Copy it straight into your document.',
    desc: 'Free reference generator for Harvard (Cite Them Right) and APA 7. Books, journal articles and websites, with in-text citations. Copy in one click.',
    html: `${row(field('Referencing style', '<select id="st"><option value="h">Harvard (Cite Them Right)</option><option value="a">APA 7th edition</option></select>') + field('Source type', '<select id="ty"><option value="j">Journal article</option><option value="b">Book</option><option value="w">Website or web page</option></select>'))}
    ${row(field('Authors (one per line: Surname, Initials)', '<textarea id="au" rows="3">Braun, V.\nClarke, V.</textarea>') + field('Year', '<input id="yr" value="2006">'))}
    ${row(field('Title', '<input id="ti" value="Using thematic analysis in psychology">'))}
    <div data-t="j">${row(field('Journal name', '<input id="jn" value="Qualitative Research in Psychology">') + field('Volume', '<input id="vo" value="3">') + field('Issue', '<input id="is" value="2">') + field('Pages', '<input id="pg" value="77-101">'))}</div>
    <div data-t="b">${row(field('Edition (leave blank for 1st)', '<input id="ed">') + field('Place of publication', '<input id="pl">') + field('Publisher', '<input id="pb">'))}</div>
    <div data-t="w">${row(field('Website name', '<input id="ws">') + field('Date accessed', '<input id="ac" type="date">'))}</div>
    ${row(field('DOI or URL', '<input id="ur" value="https://doi.org/10.1191/1478088706qp063oa">'))}
    <div class="out ref"><span class="ol">Reference list entry</span><p class="refout" id="ro"></p><span class="ol">In-text citation</span><p class="refout" id="ri"></p><button type="button" class="btn btn-primary" id="cp">Copy reference</button></div>`,
    run() {
      const $ = id => document.getElementById(id), v = id => $(id).value.trim();
      const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
      if (!$('ac').value) $('ac').valueAsDate = new Date();
      const go = () => { const st = v('st'), ty = v('ty'); document.querySelectorAll('[data-t]').forEach(e => e.hidden = e.dataset.t !== ty);
        const A = v('au').split('\n').map(s => s.trim()).filter(Boolean), Y = v('yr') || 'n.d.', T = esc(v('ti')), U = v('ur'), sur = A.map(a => esc(a.split(',')[0]));
        let list, cite;
        if (st === 'h') {
          list = A.length > 3 ? esc(A[0]) + ' <i>et al.</i>' : A.length > 1 ? A.slice(0, -1).map(esc).join(', ') + ' and ' + esc(A[A.length - 1]) : esc(A[0] || v('ws') || 'Anon.');
          cite = '(' + (A.length > 3 ? sur[0] + ' <i>et al.</i>' : A.length ? sur.slice(0, -1).join(', ') + (A.length > 1 ? ' and ' : '') + sur[sur.length - 1] : (v('ws') || 'Anon.')) + ', ' + esc(Y) + ')';
        } else {
          list = A.length > 20 ? A.slice(0, 19).map(esc).join(', ') + ', . . . ' + esc(A[A.length - 1]) : A.length > 1 ? A.slice(0, -1).map(esc).join(', ') + ', &amp; ' + esc(A[A.length - 1]) : esc(A[0] || v('ws') || 'Anonymous');
          cite = '(' + (A.length > 2 ? sur[0] + ' et al.' : A.length === 2 ? sur[0] + ' &amp; ' + sur[1] : (sur[0] || v('ws') || 'Anonymous')) + ', ' + esc(Y) + ')';
        }
        const d = $('ac').value ? new Date($('ac').value + 'T12:00') : new Date(), acc = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        const link = U ? (/^10\./.test(U) ? 'https://doi.org/' + U : U) : '';
        let out = '';
        if (st === 'h') {
          if (ty === 'j') out = list + ' (' + esc(Y) + ') ‘' + T + '’, <i>' + esc(v('jn')) + '</i>, ' + esc(v('vo')) + (v('is') ? '(' + esc(v('is')) + ')' : '') + (v('pg') ? ', pp. ' + esc(v('pg').replace('-', '–')) : '') + '.' + (link ? ' Available at: ' + esc(link) + '.' : '');
          if (ty === 'b') out = list + ' (' + esc(Y) + ') <i>' + T + '</i>.' + (v('ed') ? ' ' + esc(v('ed')) + ' edn.' : '') + ' ' + (v('pl') ? esc(v('pl')) + ': ' : '') + esc(v('pb')) + '.';
          if (ty === 'w') out = list + ' (' + esc(Y) + ') <i>' + T + '</i>.' + (link ? ' Available at: ' + esc(link) : '') + ' (Accessed: ' + acc + ').';
        } else {
          if (ty === 'j') out = list + ' (' + esc(Y) + '). ' + T + '. <i>' + esc(v('jn')) + ', ' + esc(v('vo')) + '</i>' + (v('is') ? '(' + esc(v('is')) + ')' : '') + (v('pg') ? ', ' + esc(v('pg').replace('-', '–')) : '') + '.' + (link ? ' ' + esc(link) : '');
          if (ty === 'b') out = list + ' (' + esc(Y) + '). <i>' + T + '</i>' + (v('ed') ? ' (' + esc(v('ed')) + ' ed.)' : '') + '. ' + esc(v('pb')) + '.' + (link ? ' ' + esc(link) : '');
          if (ty === 'w') out = list + ' (' + esc(Y) + '). <i>' + T + '</i>.' + (v('ws') && A.length ? ' ' + esc(v('ws')) + '.' : '') + (link ? ' ' + esc(link) : '');
        }
        $('ro').innerHTML = out.replace(/\s+/g, ' ').replace(/\.\./g, '.'); $('ri').innerHTML = cite; };
      document.querySelector('.calc').addEventListener('input', go); document.querySelector('.calc').addEventListener('change', go);
      $('cp').addEventListener('click', async () => { const h = $('ro').innerHTML, t = $('ro').textContent;
        try { await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([h], { type: 'text/html' }), 'text/plain': new Blob([t], { type: 'text/plain' }) })]); }
        catch (e) { try { await navigator.clipboard.writeText(t); } catch (e2) { } }
        $('cp').textContent = 'Copied'; setTimeout(() => $('cp').textContent = 'Copy reference', 1500); });
      go();
    },
    how: [
      ['How to use it', `<p>Choose your style and source type, then fill in the details exactly as they appear on the source. Enter each author on a new line as <b>Surname, Initials</b>, for example <i>Clarke, V.</i> The reference list entry keeps its italics when you paste it into Word or Google Docs.</p>`],
      ['Always check the result', `<p>Universities use slightly different versions of Harvard, so compare the result with your module handbook. Check capitalisation of titles, which the generator keeps as you type them. Our <a href="../guides/harvard-referencing.html">Harvard referencing guide</a> and <a href="../guides/apa-citation-guide.html">APA 7 guide</a> explain every rule with examples.</p>`],
    ],
    faqs: [
      ['Is this reference generator free?', 'Yes. It runs in your browser, with no sign-up, and nothing you type is sent to us.'],
      ['What is the difference between Harvard and APA?', 'Both are author-date styles. Harvard (Cite Them Right) puts the year in brackets without a full stop after it and uses "Available at:" for links; APA 7 puts a full stop after the year, italicises the journal volume and gives DOIs as links.'],
      ['How do I cite a source with more than three authors?', 'In Harvard (Cite Them Right), four or more authors become the first author followed by et al. In APA 7, in-text citations use et al. for three or more authors, and the reference list names up to 20 authors.'],
    ],
    guides: ['harvard-referencing', 'apa-citation-guide', 'annotated-bibliography'],
  },
  {
    slug: 'dissertation-planner', icon: 'clock', mail: { label: 'Email me my plan', source: '#sum, #tool .ptable', need: '#pt tr', what: 'your dated dissertation plan' }, svc: 'dissertation-mentoring', name: 'Dissertation timeline planner',
    title: 'Dissertation Timeline Planner: Week by Week Plan to Your Deadline',
    h1: 'Dissertation timeline <span class="serif">planner.</span>',
    lead: 'Enter your start date and submission deadline to get a dated, week by week plan for your dissertation, from proposal and ethics to final proofreading. Print it or save it as a PDF.',
    desc: 'Free dissertation planner: enter your start date and deadline to get a dated plan for every stage, from proposal and ethics to proofreading.',
    html: `${row(field('Start date', '<input id="sd" type="date">') + field('Submission deadline', '<input id="dd" type="date">') + field('Does your project need ethics approval?', '<select id="et"><option value="1">Yes, I will collect data from people</option><option value="0">No, secondary data or desk research</option></select>'))}
    <div class="out plan"><span class="ol" id="sum">Your plan</span><table class="ptable"><thead><tr><th>Stage</th><th>From</th><th>To</th></tr></thead><tbody id="pt"></tbody></table><button type="button" class="btn btn-dark" id="pr">Print or save as PDF</button></div>`,
    run() {
      const $ = id => document.getElementById(id), day = 864e5;
      const s0 = new Date(), d0 = new Date(Date.now() + 98 * day); if (!$('sd').value) $('sd').valueAsDate = s0; if (!$('dd').value) $('dd').valueAsDate = d0;
      const F = d => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
      const go = () => { const s = $('sd').valueAsDate, e = $('dd').valueAsDate; const tb = $('pt'); tb.innerHTML = '';
        if (!s || !e || e <= s) { $('sum').textContent = 'Choose a deadline after your start date'; return; }
        const span = (e - s) / day, et = $('et').value === '1';
        const st = [['Choose your topic and agree your question with your supervisor', 0, .08], ['Write and submit your research proposal', .05, .13]]
          .concat(et ? [['Apply for ethics approval', .12, .22]] : [])
          .concat([['Literature review: search, read and write', .1, .38], ['Methodology chapter', .3, .42], [et ? 'Collect your data (surveys, interviews, experiments)' : 'Gather and prepare your data', et ? .22 : .38, .6], ['Analyse your data', .55, .72], ['Write findings and discussion', .66, .84], ['Write introduction, conclusion and abstract', .82, .9], ['Check references, formatting and appendices', .88, .95], ['Proofread and final read-through', .93, .98], ['Submit (leave time for upload problems)', .98, 1]]);
        st.forEach(([n, a, b]) => { const x = new Date(+s + Math.round(span * a) * day), y = new Date(+s + Math.round(span * b) * day);
          tb.insertAdjacentHTML('beforeend', '<tr><td>' + n + '</td><td>' + F(x) + '</td><td>' + F(y) + '</td></tr>'); });
        $('sum').textContent = 'Your plan: ' + Math.round(span / 7) + ' weeks (' + Math.round(span) + ' days)' + (span < 56 ? ' · this is tight, so agree a realistic scope with your supervisor' : ''); };
      ['sd', 'dd', 'et'].forEach(id => $(id).addEventListener('change', go)); $('pr').addEventListener('click', () => window.print()); go();
    },
    how: [
      ['How the plan is built', `<p>The planner divides the time between your start date and deadline using the proportions most supervisors recommend: roughly a quarter on reading and your literature review, a third on collecting and analysing data, a quarter on writing up, and the last week or two on editing, referencing and proofreading. Stages overlap, because in practice you keep reading while you collect data.</p>`],
      ['Make it work for you', `<ul><li>Add your supervisor meetings and any chapter deadlines they set.</li><li>Ethics approval can take several weeks, so apply as early as possible.</li><li>Plan around exams, holidays and part-time work.</li><li>Leave a buffer: most students underestimate the time editing takes.</li></ul><p>For a full explanation of each stage, read our <a href="../guides/masters-dissertation-timeline.html">Master's dissertation timeline</a> and <a href="../guides/how-to-write-a-dissertation.html">how to write a dissertation</a> guides.</p>`],
    ],
    faqs: [
      ['How long does it take to write a dissertation?', 'Most undergraduate dissertations take 4 to 8 months alongside other modules. On a one-year Master\'s, the main writing period is usually 3 to 4 months over the summer.'],
      ['How many words should I write per day?', 'Writing 300 to 500 good words a day is realistic for most students, with extra days for reading, analysis and editing.'],
      ['Can a mentor keep me on track?', 'Yes. Dissertation mentoring includes regular sessions with deadlines, feedback on the chapters you write and help when you get stuck.'],
    ],
    guides: ['masters-dissertation-timeline', 'how-to-write-a-dissertation', 'how-to-write-a-research-proposal'],
  },
  {
    slug: 'word-count-to-pages', icon: 'doc', svc: 'research-writing-coaching', name: 'Word count to pages converter',
    title: 'Word Count to Pages Converter (and Speaking Time)',
    h1: 'Word count to pages <span class="serif">converter.</span>',
    lead: 'See how many pages your word count fills in Times New Roman, Arial or Calibri at single, 1.5 or double spacing, and how long it takes to read aloud for a presentation.',
    desc: 'Free word count to pages converter: pages in Times New Roman, Arial or Calibri at single, 1.5 or double spacing, plus speaking time.',
    html: `${row(field('Word count', '<input id="wc" type="number" inputmode="numeric" min="0" value="2000">') + field('Font (12 pt)', '<select id="fo"><option value="500">Times New Roman</option><option value="440">Arial</option><option value="470">Calibri</option></select>') + field('Line spacing', '<select id="sp"><option value="1">Single</option><option value="1.5">1.5</option><option value="2" selected>Double</option></select>'))}
    <div class="out two"><div><span class="ol">Pages (A4, 2.5 cm margins)</span><span class="big" id="pg">–</span><span class="os" id="pw"></span></div><div><span class="ol">Speaking time</span><span class="big" id="tm">–</span><span class="os">At about 130 words a minute</span></div></div>`,
    run() {
      const $ = id => document.getElementById(id);
      const go = () => { const w = parseFloat($('wc').value) || 0, per = parseFloat($('fo').value) / parseFloat($('sp').value), p = w / per;
        $('pg').textContent = w ? (p < 10 ? p.toFixed(1) : Math.round(p)) + ' pages' : '–'; $('pw').textContent = w ? 'About ' + Math.round(per) + ' words per page' : '';
        const m = w / 130; $('tm').textContent = w ? (m < 1 ? Math.round(m * 60) + ' sec' : Math.floor(m) + ' min ' + Math.round((m % 1) * 60) + ' sec') : '–'; };
      ['wc', 'fo', 'sp'].forEach(id => { $(id).addEventListener('input', go); $(id).addEventListener('change', go); }); go();
    },
    how: [
      ['How many words is a page?', `<p>On A4 paper with 2.5 cm margins and 12-point text, a single-spaced page holds roughly 440 to 500 words depending on the font, and a double-spaced page about half that. Headings, paragraphs, tables and references all change the real number, so treat the result as an estimate.</p>
      <ul><li><b>1,000 words:</b> about 2 pages single-spaced, 4 pages double-spaced</li><li><b>2,000 words:</b> about 4 pages single-spaced, 8 pages double-spaced</li><li><b>10,000 words:</b> about 20 pages single-spaced, 40 pages double-spaced</li></ul>`],
      ['Word count rules', `<p>Most universities set limits by words, not pages, and many allow 10% either side. Check whether your reference list, tables and appendices are included. Presenting? A 10-minute presentation is roughly 1,300 words spoken at a steady pace.</p>`],
    ],
    faqs: [
      ['How many pages is 1,500 words?', 'About 3 pages single-spaced or 6 pages double-spaced in 12-point Times New Roman.'],
      ['How many words is a 10-minute presentation?', 'About 1,300 words at a comfortable 130 words a minute. Leave time for slides, pauses and questions.'],
      ['Does the reference list count towards the word count?', 'Usually not, but rules vary. Check your module handbook.'],
    ],
    guides: ['first-university-assignment', 'how-to-write-a-research-paper', 'reflective-essay'],
  },
];
