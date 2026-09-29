"""Provide official publisher/source access at the bottom of each identifiable book page."""
from pathlib import Path
from html import escape
root=Path(__file__).parent
urls={
 'egyptian':('Egyptian Ministry of Education','https://moe.gov.eg/ar/elearningenterypage/e-learning/'),
 'saudi':('Saudi Ministry of Education','https://www.moe.gov.sa/ar/knowledgecenter/eservices/pages/courses.aspx'),
 'british':('Cambridge International','https://www.cambridgeinternational.org/programmes-and-qualifications/maths/'),
 'savvas':('Savvas Learning Company','https://www.savvas.com/solutions/mathematics'),
 'mcgraw-hill':('McGraw Hill Education','https://www.mheducation.com/prek-12/subject/math.html'),
 'obelas':('OBELAS Mathematics','https://obelas.com/programs/mathematics')}
count=0
for p in (root/'books').glob('*.html'):
 if p.name in ('all-series.html','mcgraw-hill-reveal-math-6-8-contents.html','collins-igcse-maths-4e.html'):continue
 key=next((x for x in urls if p.stem.startswith(x+'-')),None)
 if not key:continue
 s=p.read_text()
 if 'class="publisher-source"' in s:continue
 name,url=urls[key]
 if key=='obelas' and ('-ksa' in p.stem or 'ksa-mathematics' in p.stem):url='https://obelas.com/programs/saudi/mathematics'
 ar='lang="ar"' in s[:150]
 label='صفحة الناشر / الجهة الرسمية' if ar else 'Publisher / official curriculum source'
 panel=f'<footer class="publisher-source"><span>{label}</span><a href="{escape(url)}" target="_blank" rel="noopener">{escape(name)} ↗</a></footer>'
 css='.publisher-source{margin-top:32px;padding:20px 23px;border-radius:16px;background:#e6f5f1;border:1px solid #bde6da;border-inline-start:5px solid #24a697;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.publisher-source span{font-weight:800;color:#315363}.publisher-source a{color:#0c6672;font-weight:900;text-decoration:underline;text-underline-offset:4px}'
 if '</style>' in s:s=s.replace('</style>',css+'</style>',1)
 if '</main>' not in s:continue
 s=s.replace('</main>',panel+'</main>',1)
 p.write_text(s);count+=1
print('Publisher links:',count)
