"""Give every generated lesson a right-hand resource rail and coordinated resource pages."""
from pathlib import Path
import re
root=Path(__file__).parent
lesson_css='''
/* Lesson workspace */
body{background:radial-gradient(circle at 12% 10%,#cbf4ed 0,transparent 31%),radial-gradient(circle at 92% 30%,#e4e4fc 0,transparent 36%),#f6f8fc}
main{max-width:1240px}main>h1{color:#102d53}main>.tag{display:inline-block;background:#d9f7ed;color:#09695e;padding:5px 12px;border-radius:100px}.lesson-layout{display:grid;grid-template-columns:minmax(0,1fr) 290px;grid-template-areas:"body sidebar";gap:28px;align-items:start;margin-top:24px}.lesson-main{grid-area:body;min-width:0}.lesson-sidebar{grid-area:sidebar;position:sticky;top:18px;margin:0!important;padding:18px!important;background:#102d49!important;border:0!important;border-radius:23px!important;box-shadow:0 22px 45px #0c2d4540}.lesson-sidebar h2{color:#fff!important;font-size:1.3rem!important;margin:0 0 15px}.lesson-sidebar .bar,.lesson-sidebar>div{display:grid!important;grid-template-columns:1fr!important;gap:10px!important;margin:0!important}.lesson-sidebar a{display:flex!important;align-items:center!important;gap:11px!important;min-height:54px!important;padding:10px 12px!important;color:#143249!important;background:#fff!important;border:1px solid #d7e9ee!important;border-radius:13px!important;text-decoration:none!important;font-size:.93rem!important;font-weight:800!important;line-height:1.35!important;box-shadow:none!important}.lesson-sidebar a:hover{background:#eafbf6!important;transform:translateY(-2px)}.lesson-sidebar a:before{content:"✦";display:grid;place-items:center;flex:none;width:31px;height:31px;border-radius:10px;background:#b5eee1;color:#105c62;font-size:1.2rem}.lesson-sidebar a:nth-child(2):before{content:"▣";background:#ffdfa8;color:#694313}.lesson-sidebar a:nth-child(3):before{content:"✎";background:#d4d4fb;color:#3c3d82}.lesson-sidebar a:nth-child(4):before{content:"✓";background:#c5e7ff;color:#225d89}.lesson-sidebar a:nth-child(5):before{content:"⇩";background:#f8d8e5;color:#92455f}.lesson-sidebar a:nth-child(6):before{content:"⚙";background:#d9f2ad;color:#526d16}.lesson-sidebar a:nth-child(7):before{content:"◇";background:#ffe5ad;color:#76550d}.lesson-sidebar a:nth-child(8):before{content:"★";background:#ffd8d0;color:#874335}.lesson-main .content,.lesson-main .step,.lesson-main .panel{background:#fff;border-radius:19px;box-shadow:0 10px 30px #163b600c;border:1px solid #dfebef;padding:23px 26px}.lesson-main .content:nth-child(3n+1),.lesson-main .step:nth-child(3n+1){border-inline-start:5px solid #46b6aa}.lesson-main .content:nth-child(3n+2),.lesson-main .step:nth-child(3n+2){border-inline-start:5px solid #e7aa4a}.lesson-main .content:nth-child(3n),.lesson-main .step:nth-child(3n){border-inline-start:5px solid #8384d9}.lesson-main h2{color:#144b68}.lesson-main textarea{max-width:100%}html[dir=rtl] .lesson-layout{grid-template-columns:290px minmax(0,1fr);grid-template-areas:"sidebar body"}@media(max-width:840px){.lesson-layout,html[dir=rtl] .lesson-layout{grid-template-columns:1fr;grid-template-areas:"sidebar" "body"}.lesson-sidebar{position:static}.lesson-sidebar .bar,.lesson-sidebar>div{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media(max-width:560px){.lesson-sidebar .bar,.lesson-sidebar>div{grid-template-columns:1fr!important}.lesson-main .content,.lesson-main .step,.lesson-main .panel{padding:18px}}@media print{.lesson-sidebar{display:none}.lesson-layout,html[dir=rtl] .lesson-layout{display:block}}
'''
pattern=re.compile(r'<section class="content(?: lesson-sidebar)?"[^>]*>\s*<h2>(?:ملفات الدرس|Lesson resources)</h2>.*?</section>',re.S)
count=0
for folder in ('books','american-lessons'):
 for p in (root/folder).glob('*.html'):
  s=p.read_text();matches=list(pattern.finditer(s))
  if not matches:continue
  panel=matches[-1].group(0).replace('class="content lesson-sidebar"','class="content"',1)
  if 'class="lesson-layout"' in s:
   s=pattern.sub('',s)
   panel=panel.replace('class="content"','class="content lesson-sidebar"',1)
   s=s.replace('<div class="lesson-layout">','<div class="lesson-layout">'+panel,1)
   p.write_text(s)
   continue
  m=matches[0]
  s=s[:m.start()]+s[m.end():]
  first=s.find('<section class="content"')
  if first<0:first=s.find('<section class="step"')
  if first<0:first=s.find('<section class="panel"')
  if first<0:continue
  closing=s.rfind('</main>')
  if closing<first:continue
  panel=panel.replace('class="content"','class="content lesson-sidebar"',1)
  s=s[:first]+'<div class="lesson-layout">'+panel+'<div class="lesson-main">'+s[first:closing]+'</div></div>'+s[closing:]
  s=s.replace('</style>',lesson_css+'</style>',1)
  p.write_text(s);count+=1
for folder in ('explanations','worksheets','exams','generators','activities'):
 for p in (root/folder).glob('*.html'):
  s=p.read_text()
  if 'lesson-polish.css' not in s:
   if '</style>' in s:s=s.replace('</style>','</style><link rel="stylesheet" href="/lesson-polish.css">',1)
   else:s=s.replace('</head>','<link rel="stylesheet" href="/lesson-polish.css"></head>',1)
  source_map={'egyptian':('Egyptian Ministry of Education','https://moe.gov.eg/ar/elearningenterypage/e-learning/'),'saudi':('Saudi Ministry of Education','https://www.moe.gov.sa/ar/knowledgecenter/eservices/pages/courses.aspx'),'british':('Cambridge International','https://www.cambridgeinternational.org/programmes-and-qualifications/maths/'),'savvas':('Savvas Learning Company','https://www.savvas.com/solutions/mathematics')}
  source=next((v for k,v in source_map.items() if p.stem.startswith(k+'-')),None)
  if source and 'class="publisher-source"' not in s and '</main>' in s:
   name,url=source
   label='صفحة الجهة الرسمية' if 'lang="ar"' in s[:120] else 'Official publisher / curriculum source'
   s=s.replace('</main>',f'<footer class="publisher-source"><span>{label}</span><a href="{url}" target="_blank" rel="noopener">{name} ↗</a></footer></main>',1)
  p.write_text(s)
print('Polished lesson pages:',count)
