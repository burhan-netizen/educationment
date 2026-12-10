"""Generate the free Word templates in assets/downloads/. Run: python build/templates.py"""
from pathlib import Path
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.shared import Cm, Pt, RGBColor

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'downloads'
OUT.mkdir(parents=True, exist_ok=True)
GREY = RGBColor(0x5A, 0x6A, 0x86)
ORANGE = RGBColor(0xF5, 0x7C, 0x1F)


def base(title):
    d = Document()
    st = d.styles['Normal']
    st.font.name = 'Calibri'
    st.font.size = Pt(12)
    st.paragraph_format.space_after = Pt(6)
    st.paragraph_format.line_spacing = 1.5
    for s in d.sections:
        s.top_margin = s.bottom_margin = s.left_margin = s.right_margin = Cm(2.5)
        f = s.footer.paragraphs[0]
        f.text = 'Free template from EducationMent · educationment.com · Delete this footer before you submit.'
        f.runs[0].font.size = Pt(8)
        f.runs[0].font.color.rgb = GREY
    d.core_properties.title = title
    d.core_properties.author = 'EducationMent'
    return d


def guide(d, text):
    """Grey italic guidance note the student deletes."""
    p = d.add_paragraph()
    r = p.add_run('Guidance: ' + text)
    r.italic = True
    r.font.size = Pt(10)
    r.font.color.rgb = GREY
    return p


def placeholder(d, text):
    p = d.add_paragraph()
    r = p.add_run('[' + text + ']')
    r.font.color.rgb = ORANGE
    return p


def page_break(d):
    d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)


def note_box(d):
    guide(d, 'This template gives you a structure only. All the writing must be your own, and your university\'s handbook, '
             'word limits and formatting rules always come first. Delete every grey guidance note before you submit.')


# ---------------- dissertation ----------------
d = base('Dissertation template')
for _ in range(4):
    d.add_paragraph()
t = d.add_paragraph()
t.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = t.add_run('[Dissertation title: specific, and showing your topic, context and approach]')
r.bold = True
r.font.size = Pt(20)
for line in ['[Your name]', '[Student number]', '[Degree title, e.g. MSc International Business Management]', '[University and school or department]',
             '[Supervisor: name]', '[Month and year of submission]', '[Word count: excluding references and appendices]']:
    p = d.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run(line)
p = d.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.add_run('This dissertation is submitted in partial fulfilment of the requirements for the degree of [degree].').italic = True
note_box(d)
page_break(d)

d.add_heading('Declaration', level=1)
guide(d, 'Most universities require a signed statement that the work is your own. Use the exact wording from your handbook.')
placeholder(d, 'Paste your university\'s declaration here and sign it')
d.add_heading('Acknowledgements', level=1)
guide(d, 'Optional. Thank your supervisor, participants and anyone who supported you. Keep it to a short paragraph.')
d.add_heading('Abstract', level=1)
guide(d, 'Write this last. 200–300 words in one paragraph: the problem, your aim, your method, key findings and what they mean. No references.')
placeholder(d, 'Abstract')
page_break(d)
d.add_heading('Table of contents', level=1)
guide(d, 'In Word: References > Table of Contents > Automatic table. Use Heading 1 for chapters and Heading 2 for sections so it updates automatically.')
d.add_heading('List of tables and figures', level=1)
guide(d, 'In Word: References > Insert Table of Figures. Add captions with References > Insert Caption.')
page_break(d)

chapters = [
    ('Chapter 1: Introduction', 'About 10% of your word count.', [
        ('1.1 Background and context', 'Introduce the topic and why it matters now. Use recent sources and statistics.'),
        ('1.2 Research problem', 'What gap, problem or debate does your study address?'),
        ('1.3 Aim and objectives', 'One overall aim, then three or four specific objectives that start with verbs such as "to examine", "to evaluate".'),
        ('1.4 Research questions or hypotheses', 'Clear questions that your findings will answer.'),
        ('1.5 Significance of the study', 'Who benefits from your findings, and how?'),
        ('1.6 Structure of the dissertation', 'One or two sentences per chapter.')]),
    ('Chapter 2: Literature review', 'About 25–30% of your word count.', [
        ('2.1 Introduction', 'Explain how you searched (databases, keywords, dates) and how the chapter is organised.'),
        ('2.2 Theme 1', 'Organise by themes or debates, not source by source. Compare and critique studies, do not just describe them.'),
        ('2.3 Theme 2', 'Show where authors agree, disagree and what is missing.'),
        ('2.4 Theoretical or conceptual framework', 'The theory or model that shapes your study.'),
        ('2.5 Research gap and summary', 'End by stating the gap your study fills and linking back to your research questions.')]),
    ('Chapter 3: Methodology', 'About 15% of your word count.', [
        ('3.1 Research philosophy and approach', 'For example, positivism or interpretivism; deductive or inductive. Justify your choice.'),
        ('3.2 Research design', 'Quantitative, qualitative or mixed methods, and why.'),
        ('3.3 Data collection', 'Survey, interviews, experiments or secondary data. Describe your instrument and how it was developed.'),
        ('3.4 Sampling', 'Who took part, how they were chosen and how many.'),
        ('3.5 Data analysis', 'For example, SPSS tests or thematic analysis, with justification.'),
        ('3.6 Ethical considerations', 'Consent, anonymity, data storage and your ethics approval reference.'),
        ('3.7 Limitations of the method', 'Be honest about the limits of your approach.')]),
    ('Chapter 4: Findings / Results', 'About 20% of your word count.', [
        ('4.1 Overview of the data', 'Response rate, participant profile, data cleaning.'),
        ('4.2 Findings for research question 1', 'Present results clearly with numbered tables and figures. Describe, do not yet interpret.'),
        ('4.3 Findings for research question 2', 'Use quotes for qualitative data and test statistics for quantitative data.')]),
    ('Chapter 5: Discussion', 'About 15–20% of your word count.', [
        ('5.1 Interpreting the findings', 'What do your results mean? Compare them with the studies in your literature review.'),
        ('5.2 Implications', 'Practical and theoretical implications.'),
        ('5.3 Limitations', 'Limits of your study and how they affect your conclusions.')]),
    ('Chapter 6: Conclusion and recommendations', 'About 5–10% of your word count.', [
        ('6.1 Summary of findings against each objective', 'Answer each research question directly.'),
        ('6.2 Recommendations', 'For practice, policy or organisations, based on your findings.'),
        ('6.3 Recommendations for future research', 'What should the next study investigate?')]),
]
for title, size, secs in chapters:
    d.add_heading(title, level=1)
    guide(d, size)
    for h, g in secs:
        d.add_heading(h, level=2)
        guide(d, g)
        placeholder(d, 'Your writing')
    page_break(d)
d.add_heading('References', level=1)
guide(d, 'List every source you cited, in your required style (often Harvard or APA 7), in alphabetical order. Use a hanging indent.')
d.add_heading('Appendices', level=1)
guide(d, 'Appendix A: participant information sheet and consent form. Appendix B: survey or interview questions. Appendix C: ethics approval. Refer to each appendix in the main text.')
d.save(OUT / 'dissertation-template.docx')

# ---------------- research proposal ----------------
d = base('Research proposal template')
t = d.add_paragraph()
r = t.add_run('Research proposal: [working title]')
r.bold = True
r.font.size = Pt(18)
for line in ['[Your name and student number]', '[Programme]', '[Proposed supervisor, if known]', '[Date]']:
    d.add_paragraph(line)
note_box(d)
for h, g in [
    ('1. Working title', 'Specific and descriptive, e.g. "The impact of X on Y among Z in [country]". You can refine it later.'),
    ('2. Background and rationale', '300–500 words. Introduce the topic, why it matters now and what is already known, citing key sources.'),
    ('3. Research aim and objectives', 'One aim and three or four objectives starting with verbs such as "to identify", "to evaluate".'),
    ('4. Research questions or hypotheses', 'Two or three focused questions, or testable hypotheses for quantitative work.'),
    ('5. Preliminary literature review', '500–800 words. Summarise the main themes and debates and identify the gap your study will fill.'),
    ('6. Methodology', 'Your approach (quantitative, qualitative or mixed), data collection method, sample and analysis plan. Explain why each suits your questions.'),
    ('7. Ethical considerations', 'Consent, anonymity, data protection, risks to participants and whether you need ethics approval.'),
    ('8. Timeline', 'Use the table below, or our free Dissertation Planner at educationment.com.'),
]:
    d.add_heading(h, level=1)
    guide(d, g)
    if not h.startswith('8'):
        placeholder(d, 'Your writing')
tb = d.add_table(rows=1, cols=3)
tb.style = 'Light Grid Accent 1'
for c, txt in zip(tb.rows[0].cells, ['Stage', 'Start', 'Finish']):
    c.text = txt
for s in ['Literature review', 'Ethics approval', 'Data collection', 'Data analysis', 'Writing chapters', 'Editing and proofreading', 'Submission']:
    cells = tb.add_row().cells
    cells[0].text = s
d.add_heading('9. Expected contribution', level=1)
guide(d, 'What new understanding or practical value will your study offer?')
placeholder(d, 'Your writing')
d.add_heading('10. References', level=1)
guide(d, 'All sources cited in the proposal, in your required referencing style.')
d.save(OUT / 'research-proposal-template.docx')

# ---------------- literature review matrix ----------------
d = base('Literature review matrix')
sec = d.sections[0]
sec.orientation = WD_ORIENT.LANDSCAPE
sec.page_width, sec.page_height = sec.page_height, sec.page_width
sec.left_margin = sec.right_margin = Cm(1.5)
t = d.add_paragraph()
r = t.add_run('Literature review matrix')
r.bold = True
r.font.size = Pt(18)
guide(d, 'Record one row per source as you read. When you have 15–30 rows, look across the "Key findings" and "Themes" columns to find patterns, '
         'agreements and gaps, then organise your literature review by theme rather than by source.')
cols = ['Reference (author, year)', 'Aim / research question', 'Method and sample', 'Key findings', 'Strengths and limitations', 'Themes', 'Relevance to my study']
tb = d.add_table(rows=1, cols=len(cols))
tb.style = 'Light Grid Accent 1'
for c, txt in zip(tb.rows[0].cells, cols):
    c.text = txt
    for run in c.paragraphs[0].runs:
        run.font.size = Pt(10)
        run.bold = True
ex = ['Braun and Clarke (2006)', 'Explain how to do thematic analysis', 'Methods paper; no sample', 'Six-phase process for identifying themes in qualitative data',
      'Clear and widely cited; later updated as reflexive TA', 'Qualitative analysis', 'Justifies my analysis method in Chapter 3']
cells = tb.add_row().cells
for c, txt in zip(cells, ex):
    c.text = txt
    for run in c.paragraphs[0].runs:
        run.font.size = Pt(9)
        run.italic = True
for _ in range(14):
    tb.add_row()
d.save(OUT / 'literature-review-matrix.docx')

# ---------------- ATS CV ----------------
d = base('ATS-friendly CV template')
st = d.styles['Normal']
st.font.size = Pt(11)
st.paragraph_format.line_spacing = 1.15
st.paragraph_format.space_after = Pt(3)
p = d.add_paragraph()
r = p.add_run('[FIRST NAME LAST NAME]')
r.bold = True
r.font.size = Pt(20)
d.add_paragraph('[City, Country] | [Phone] | [Email] | [LinkedIn URL] | [Portfolio or GitHub, if relevant]')
guide(d, 'Keep one column, standard headings and no tables, text boxes, photos or icons, so applicant tracking systems (ATS) can read every line. Save as .docx or PDF as the employer asks. Delete these notes.')
sections = [
    ('PROFESSIONAL SUMMARY', ['[Two or three lines: who you are, your strongest skills and the role you want. Use keywords from the job advert.]']),
    ('EDUCATION', ['[Degree, e.g. MSc Data Science] | [University] | [Month Year – Month Year]', '[Classification or expected grade, e.g. Expected 2:1 / CGPA 8.2]', '[Relevant modules or dissertation title]']),
    ('SKILLS', ['Technical: [e.g. Python, SQL, Power BI, Excel, AutoCAD]', 'Analytical: [e.g. data analysis, statistics, research]', 'Languages: [e.g. English (fluent), Hindi (native)]']),
    ('EXPERIENCE', ['[Job title] | [Organisation] | [City] | [Month Year – Month Year]',
                    '• [Start with an action verb and include a result: e.g. "Built a Power BI dashboard that cut weekly reporting time by 40%."]',
                    '• [Second achievement with a number where possible]', '• [Third achievement]']),
    ('PROJECTS', ['[Project name] | [Tools used] | [Link]', '• [What you built or analysed and what it achieved]']),
    ('CERTIFICATIONS AND ACHIEVEMENTS', ['[Certification] | [Issuer] | [Year]', '[Award, scholarship, competition or leadership role]']),
]
for h, lines in sections:
    hp = d.add_paragraph()
    hr = hp.add_run(h)
    hr.bold = True
    hr.font.size = Pt(12)
    hp.paragraph_format.space_before = Pt(10)
    for line in lines:
        d.add_paragraph(line)
d.save(OUT / 'ats-cv-template.docx')
print('wrote', sorted(x.name for x in OUT.iterdir()))
