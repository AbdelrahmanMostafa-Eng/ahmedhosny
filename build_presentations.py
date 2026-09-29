import json,html,re
from pathlib import Path
root=Path(__file__).parent
resources=json.loads((root/'seed.json').read_text())
out=root/'presentations';out.mkdir(exist_ok=True)
for r in resources:
 if r['kind']!='lesson':continue
 ar=r['language']=='ar';title=r['title'];body=r['body'];questions=r['questions'];
 words={'ar':['الهدف من الدرس','الفكرة الأساسية','خطوات الفهم','مثال محلول','فكّر قبل الإجابة','تدريب ١','تدريب ٢','تدريب ٣','الإجابات والمراجعة','ورقة العمل'], 'en':['Learning goal','Core idea','How it works','Worked example','Think before answering','Practice 1','Practice 2','Practice 3','Answers and review','Worksheet']}['ar' if ar else 'en']
 sentences=[x.strip() for x in re.split(r'(?<=[.!؟])\s+',body) if x.strip()]
 if len(sentences)<3: sentences=[body[:len(body)//2],body[len(body)//2:]]
 concept=sentences[0];method=' '.join(sentences[1:-1]) or sentences[-1];worked=sentences[-1]
 q=questions
 slides=[]
 def add(kicker,heading,content,extra=''):
  slides.append(f'<section class="slide"><div class="eyebrow">{html.escape(kicker)}</div><h1>{html.escape(heading)}</h1><div class="matter">{content}</div>{extra}</section>')
 def para(text):return '<p>'+html.escape(text)+'</p>'
 add(r['grade'],title,para(r['topic'])+'<p class="sub">'+html.escape('عرض رياضيات تفاعلي' if ar else 'Interactive mathematics lesson')+'</p>')
 add('01',words[0],para(('بنهاية هذا الدرس ستشرح فكرة ' if ar else 'By the end, explain ') + r['topic'] + (' وتحل مسائل عليها وتتحقق من إجابتك.' if ar else ', solve related problems and check your answer.')))
 add('02',words[1],para(concept))
 add('03',words[2],para(method))
 add('04',words[3],para(worked)+'<p class="tip">'+html.escape('أعد تنفيذ الخطوات بنفسك قبل الانتقال.' if ar else 'Repeat the steps yourself before moving on.')+'</p>')
 add('05',words[4],para(q[0]['prompt'])+'<p class="tip">'+html.escape('توقف لحظة وحدد العملية أو القاعدة المناسبة.' if ar else 'Pause and identify the rule or operation first.')+'</p>')
 for i,question in enumerate(q):
  options=''.join(f'<li><span>{j+1}</span>{html.escape(option)}</li>' for j,option in enumerate(question['options']))
  add(f'{i+6:02}',words[5+i],para(question['prompt'])+'<ol class="options">'+options+'</ol>')
 answers=''.join(f'<li><strong>{i+1}.</strong> {html.escape(question["options"][question["answer"]])}</li>' for i,question in enumerate(q))
 add('09',words[8],'<ol class="answers">'+answers+'</ol>'+para('راجع خطوات المثال إذا اختلفت إجابتك.' if ar else 'Review the worked steps if your answer differs.'))
 add('10',words[9],para('اطبع ورقة العمل لتحل المسائل كتابةً.' if ar else 'Print the worksheet to work through the questions on paper.')+f'<a class="download" href="{html.escape(r["file_url"])}" target="_blank" rel="noopener">{html.escape("افتح ورقة العمل" if ar else "Open worksheet")}</a>')
 page='''<!doctype html><html lang="LANG" dir="DIR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>
:root{font-family:Arial,system-ui,sans-serif;color:#10213c;background:#091c3c}*{box-sizing:border-box}body{margin:0}.slide{display:none;min-height:100vh;padding:clamp(26px,6vw,84px) clamp(22px,8vw,110px) 120px;background:radial-gradient(circle at 90% 0,#e4f7ff,#fff 42%,#f5f8ff);position:relative}.slide.active{display:flex;flex-direction:column;justify-content:center}.eyebrow{color:#126aba;font-weight:800;letter-spacing:.1em;margin-bottom:18px}h1{font-size:clamp(2rem,4vw,3.65rem);line-height:1.2;margin:0 0 30px;max-width:1000px}.matter{font-size:clamp(1.18rem,2.35vw,1.8rem);line-height:1.75;max-width:1050px}.matter p{margin:.3em 0 1em}.sub,.tip{color:#456588}.options{list-style:none;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.options li{padding:14px 18px;background:#eaf2ff;border-radius:12px}.options span{display:inline-grid;place-items:center;background:#164cba;color:white;border-radius:50%;width:32px;height:32px;margin-inline-end:12px;font-size:1rem}.answers li{margin-bottom:18px}.download{display:inline-block;background:#164cba;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:10px}.controls{position:fixed;bottom:0;inset-inline:0;background:#0b1c3b;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:14px 4vw;gap:12px}.controls button{font:inherit;color:#fff;background:#164cba;border:1px solid #7aa5e2;border-radius:8px;padding:8px 18px;cursor:pointer}.controls button:disabled{opacity:.35;cursor:default}.controls a{color:#fff}.counter{direction:ltr}button:focus-visible,a:focus-visible{outline:3px solid #ffc65c;outline-offset:3px}@media(max-width:620px){.options{grid-template-columns:1fr}.slide{justify-content:flex-start!important;padding-top:52px}.matter{font-size:1.15rem}}@media print{.slide{display:block!important;min-height:90vh;page-break-after:always}.controls{display:none}}
</style></head><body>SLIDES<div class="controls"><a href="/">HOME</a><button id="prev">PREV</button><span class="counter" id="count"></span><button id="next">NEXT</button><button onclick="print()">PRINT</button></div><script>const slides=[...document.querySelectorAll('.slide')];let index=0;function show(i){index=Math.max(0,Math.min(i,slides.length-1));slides.forEach((s,n)=>s.classList.toggle('active',n===index));document.getElementById('count').textContent=(index+1)+' / '+slides.length;document.getElementById('prev').disabled=index===0;document.getElementById('next').disabled=index===slides.length-1}document.getElementById('prev').onclick=()=>show(index-1);document.getElementById('next').onclick=()=>show(index+1);document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(index+(document.documentElement.dir==='rtl'?-1:1));if(e.key==='ArrowLeft')show(index+(document.documentElement.dir==='rtl'?1:-1))});show(0)</script></body></html>'''
 page=page.replace('LANG',r['language']).replace('DIR','rtl' if ar else 'ltr').replace('TITLE',html.escape(title)).replace('SLIDES',''.join(slides)).replace('HOME','الرئيسية' if ar else 'Home').replace('PREV','السابق' if ar else 'Previous').replace('NEXT','التالي' if ar else 'Next').replace('PRINT','طباعة' if ar else 'Print')
 (out/(r['id']+'.html')).write_text(page)
 r['presentation_url']='/presentations/'+r['id']+'.html'
for r in resources:
 if r['kind']=='exam': r['presentation_url']='/presentations/'+r['id'].replace('-exam-','-')+'.html'
(root/'seed.json').write_text(json.dumps(resources,ensure_ascii=False,separators=(',',':')))
print(len(list(out.glob('*.html'))),'presentations')
